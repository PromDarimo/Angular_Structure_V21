const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());


const PORT = 3000;

const JWT_SECRET = 'demo-secret-key';


const users = require('./users.json');


app.post('/api/Authenticate/getLogin', (req, res) => {
    const { username, password } = req.body;
    const user = users.users.find(
        x =>
            x.username === username &&
            x.password === password
    );

    if (!user) {
        return res.status(401).json({
            message: 'Invalid username or password'
        });
    }

    const token = jwt.sign(
        {
            username: user.username,
            role: user.role
        },
        JWT_SECRET,
        {
            expiresIn: '1h'
        }
    );

    const issuedAt = new Date();
    const expired = new Date(issuedAt.getTime() + 60 * 60 * 1000); // +1 hour

    // return data
    res.json({
        status: '',
        message: [],
        data: {
            IssuedAt: issuedAt.toISOString(),
            Expired: expired.toISOString(),
            Token: token,
            Roles: user.role,
            Error: ''
        },
        error: ''
    });

});


app.listen(PORT, () => {
    console.log(
        `Mock API running at http://localhost:${PORT}`
    );
});