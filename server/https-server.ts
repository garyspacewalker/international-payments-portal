import https from 'https';
import fs from 'fs';
import path from 'path';
import app from './src/index';
import { CONFIG } from './src/config';


const certDir = path.resolve(process.cwd(), '../certificates');
const key = fs.readFileSync(path.join(certDir, 'server.key'));
const cert = fs.readFileSync(path.join(certDir, 'server.crt'));


https.createServer({ key, cert }, app).listen(CONFIG.port, () => {
console.log(`HTTPS API listening on https://localhost:${CONFIG.port}`);
});