import 'dotenv/config';


export const CONFIG = {
env: process.env.NODE_ENV || 'development',
port: Number(process.env.PORT || 8443),
jwtSecret: process.env.JWT_SECRET!,
frontendOrigin: process.env.FRONTEND_ORIGIN!,
cookieDomain: process.env.COOKIE_DOMAIN || 'localhost',
rateWindowMin: Number(process.env.RATE_LIMIT_WINDOW_MIN || 15),
rateMax: Number(process.env.RATE_LIMIT_MAX || 100),
loginRateMax: Number(process.env.LOGIN_RATE_LIMIT_MAX || 10),
csrfCookieName: process.env.CSRF_COOKIE_NAME || '__Host-csrf',
sessionCookieName: process.env.SESSION_COOKIE_NAME || '__Host-session',
cookieSecure: String(process.env.COOKIE_SECURE) !== 'false',
};