import { Router, Request, Response } from 'express';
import argon2 from 'argon2';
import { prisma } from '../lib/prisma';
import { CONFIG } from '../config';
import { match, requireFields } from '../middleware/validate';
import { signSession } from '../middleware/auth';
import { loginLimiter } from '../security/rateLimits';

export const auth = Router();

// CSRF token fetcher for SPA
auth.get('/csrf', (req: Request, res: Response) => {
  // csurf attaches req.csrfToken(); TS doesn't know the type
  // @ts-ignore
  res.json({ csrfToken: req.csrfToken() });
});

// Registration
auth.post(
  '/register',
  requireFields(['fullName', 'idNumber', 'accountNumber', 'password']),
  match('fullName'),
  match('idNumber'),
  match('accountNumber'),
  match('password'),
  async (req: Request, res: Response) => {
    const { fullName, idNumber, accountNumber, password } = req.body as Record<string, string>;

    const exists = await prisma.user.findUnique({ where: { idNumber } });
    if (exists) return res.status(409).json({ error: 'User already exists' });

    const passwordHash = await argon2.hash(password);
    await prisma.user.create({ data: { fullName, idNumber, accountNumber, passwordHash } });
    return res.status(201).json({ ok: true });
  }
);

// Login (username = idNumber)
auth.post(
  '/login',
  loginLimiter,
  requireFields(['idNumber', 'accountNumber', 'password']),
  match('idNumber'),
  match('accountNumber'),
  async (req: Request, res: Response) => {
    const { idNumber, accountNumber, password } = req.body as Record<string, string>;
    const user = await prisma.user.findUnique({ where: { idNumber } });
    if (!user || user.accountNumber !== accountNumber) return res.status(401).json({ error: 'Invalid credentials' });

    const ok = await argon2.verify(user.passwordHash, password);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

    const token = signSession({ sub: user.id, role: user.role });
    res.cookie(CONFIG.sessionCookieName, token, {
      httpOnly: true,
      secure: CONFIG.cookieSecure,
      sameSite: 'strict',
      domain: CONFIG.cookieDomain,
      maxAge: 30 * 60 * 1000,
    });

    return res.json({ ok: true, role: user.role });
  }
);

auth.post('/logout', (_req: Request, res: Response) => {
  res.clearCookie(CONFIG.sessionCookieName, {
    httpOnly: true,
    secure: CONFIG.cookieSecure,
    sameSite: 'strict',
    domain: CONFIG.cookieDomain,
  });
  res.json({ ok: true });
});
