import rateLimit from 'express-rate-limit';
import { CONFIG } from '../config';


export const generalLimiter = rateLimit({
windowMs: CONFIG.rateWindowMin * 60 * 1000,
max: CONFIG.rateMax,
standardHeaders: true,
legacyHeaders: false,
});


export const loginLimiter = rateLimit({
windowMs: 15 * 60 * 1000,
max: CONFIG.loginRateMax,
message: 'Too many login attempts. Please try again later.',
standardHeaders: true,
legacyHeaders: false,
});