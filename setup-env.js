/* eslint-disable max-len */
/* eslint-disable no-console */
require('dotenv').config({ path: process.env.BUILD_ENV?.trim() ? `.env.${process.env.BUILD_ENV?.trim()}` : '.env.dev' });

const fs = require('fs');
const path = require('path');
const { env } = require('process');

const ENVIRONMENT = {
  production: false,
  API_URL: '',
  ENV: ''
};

const SRC_PATH = path.join(__dirname, 'src');

const getENVContent = () => {
  let content = 'export const environment = {\n';
  let _count = 0;
  const _keyLength = Object.keys(ENVIRONMENT).length;
  const _env = { ...env };

  for (const key in ENVIRONMENT) {
    _count++;

    const _key = `  ${key}: `;
    content += key === 'production' ? `${_key}${ENVIRONMENT[key]}` : `${_key}'${_env[key]}'`;

    if (_count !== _keyLength) {
      content += ',';
    }

    content += '\n';
  }

  content += '};\n';

  return content;
};

const generateEnvironmentFile = () => {
  ENVIRONMENT.production = !!env.BUILD_ENV?.trim();

  const _envPath = path.join(SRC_PATH, 'environments');
  fs.mkdirSync(_envPath, { recursive: true });

  const _outputPath = path.join(_envPath, 'environment.ts');
  fs.writeFileSync(_outputPath, getENVContent());
};

generateEnvironmentFile();
