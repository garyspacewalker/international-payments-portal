import express from 'express';
import { logger } from './lib/logger';
import { helmetMw, corsMw, cookieMw, hppMw, csrfMw } from './security/securityMiddleware';
import { generalLimiter } from './security/rateLimits';
import { auth } from './routes/auth';
import { payments } from './routes/payments';
import { staff } from './routes/staff';



const app = express();
app.disable('x-powered-by');
app.use(logger);
app.use(generalLimiter);
app.use(helmetMw);
app.use(corsMw);
app.use(hppMw);
app.use(cookieMw);
app.use(express.json({ limit: '10kb' }));


// Mount CSRF *after* cookies & before mutating routes
app.use(express.json({ limit: '10kb' }));


app.use('/api/auth', auth);
app.use('/api/payments', payments);
app.use('/api/staff', staff);


// Health
app.get('/api/health', (_req, res) => res.json({ ok: true }));


export default app;