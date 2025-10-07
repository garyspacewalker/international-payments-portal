import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import hpp from 'hpp';
import csrf from 'csurf';
import { CONFIG } from '../config';


export const helmetMw = helmet({
contentSecurityPolicy: {
useDefaults: true,
directives: {
"default-src": ["'self'"],
"script-src": ["'self'"],
"style-src": ["'self'", "'unsafe-inline'"],
"font-src": ["'self'"],
"img-src": ["'self'"],
"connect-src": ["'self'", CONFIG.frontendOrigin],
},
},
crossOriginEmbedderPolicy: false,
});


export const corsMw = cors({
origin: CONFIG.frontendOrigin,
credentials: true,
});


export const cookieMw = cookieParser();
export const hppMw = hpp();


// CSRF: double-submit cookie pattern with secure, host-only cookie
export const csrfMw = csrf({
cookie: {
key: CONFIG.csrfCookieName,
httpOnly: true,
sameSite: 'strict',
secure: CONFIG.cookieSecure,
domain: CONFIG.cookieDomain,
},
});