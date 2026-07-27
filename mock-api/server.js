import cors from 'cors';
import express from 'express';
import { compactDecrypt, CompactEncrypt, generateKeyPair } from 'jose';
import linuxJob from './data/linux_job.json' with { type: 'json' };
import restApi from './data/rest_api.json' with { type: 'json' };
import users from './data/users.json' with { type: 'json' };

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

let publicKey;
let privateKey;

async function initKeys() {
    const keys = await generateKeyPair('RSA-OAEP-256');
    publicKey = keys.publicKey;
    privateKey = keys.privateKey;

    console.log('RSA key pair generated');
}

app.post('/api/v1/init', async (req, res) => {
    const exported = await crypto.subtle.exportKey('spki', publicKey);

    // Convert to base64 so it's JSON-safe
    const publicKeyBase64 = Buffer.from(exported).toString('base64');
    res.json({
        status: '',
        message: [],
        data: {
            publicKey: publicKeyBase64
        },
        error: ''
    });

    console.log(publicKey)
});


app.post('/api/Authenticate/getLogin', async (req, res) => {
    const { username, password } = req.body;

    const user = users.users.find(x => x.username === username && x.password === password);

    if (!user) {
        return res.status(401).json({
            message: 'Invalid username or password'
        });
    }

    const issuedAt = new Date();
    const expired = new Date(issuedAt.getTime() + 60 * 60 * 1000);

    const payload = {
        username: user.username,
        role: user.role,
        iat: Math.floor(issuedAt.getTime() / 1000),
        exp: Math.floor(expired.getTime() / 1000)
    };

    const jwe = await new CompactEncrypt(
        new TextEncoder().encode(JSON.stringify(payload))
    )
    .setProtectedHeader({
        alg: 'RSA-OAEP-256',
        enc: 'A256GCM'
    })
    .encrypt(publicKey);

    console.log('Generated JWE:', jwe);

    res.json({
        status: '',
        message: [],
        data: {
            IssuedAt: issuedAt.toISOString(),
            Expired: expired.toISOString(),
            Token: jwe,
            Roles: user.role,
            Error: ''
        },
        error: ''
    });
});

app.post('/api/v1/joblists', async (req, res) => {
    try {
        const token = req.headers.authorization.replace('Bearer ', '');
        const { plaintext } = await compactDecrypt(token, privateKey);

        const payload = JSON.parse(
            new TextDecoder().decode(plaintext)
        );
        console.log(payload);

        if (!payload.username || !payload.role) {
            return res.status(401).json({
                message: 'Invalid payload'
            });
        }

        res.json({
            status: '',
            message: [],
            data: linuxJob.linuxJob,
            error: ''
        });
       
    } catch (err) {
        console.error(err);

        res.status(401).json({
            message: err.message
        });
    }
});

app.post('/api/v1/restApiLists', async (req, res) => {
    try {
        const token = req.headers.authorization.replace('Bearer ', '');
        const { plaintext } = await compactDecrypt(token, privateKey);

        const payload = JSON.parse(
            new TextDecoder().decode(plaintext)
        ); 
        console.log(payload);

        if (!payload.username || !payload.role) {
            return res.status(401).json({
                message: 'Invalid payload'
            });
        }

        res.json({
            status: '',
            message: [],
            data: restApi.restApi,
            error: ''
        });
       
    } catch (err) {
        console.error(err);

        res.status(401).json({
            message: err.message
        });
    }
});

initKeys().then(() => {
    app.listen(PORT, () => {
        console.log(`Mock API running at http://localhost:${PORT}`);
    });
});