import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { CONFIG } from '../config';

export type JwtPayload = { sub: string; role: 'CUSTOMER' | 'STAFF' };

export function signSession(payload: JwtPayload) {
  return jwt.sign(payload, CONFIG.jwtSecret, { expiresIn: '30m' });
}

export function requireAuth(role?: 'CUSTOMER' | 'STAFF') {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = (req as any).cookies?.[CONFIG.sessionCookieName];
      if (!token) return res.status(401).json({ error: 'Not authenticated' });
      const decoded = jwt.verify(token, CONFIG.jwtSecret) as JwtPayload;
      (req as any).user = decoded;
      if (role && decoded.role !== role) return res.status(403).json({ error: 'Forbidden' });
      next();
    } catch {
      return res.status(401).json({ error: 'Invalid session' });
    }
  };
}
