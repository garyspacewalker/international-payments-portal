import { Request, Response, NextFunction } from 'express';
import { patterns } from '../security/regex';

export function requireFields(fields: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    for (const f of fields) {
      if (!(f in req.body)) return res.status(400).json({ error: `Missing field: ${f}` });
    }
    next();
  };
}

export function match(field: keyof typeof patterns) {
  return (req: Request, res: Response, next: NextFunction) => {
    const val = String((req.body as any)[field] ?? '').trim();
    if (!patterns[field].test(val)) return res.status(422).json({ error: `Invalid ${field}` });
    (req.body as any)[field] = val; // normalized
    next();
  };
}
