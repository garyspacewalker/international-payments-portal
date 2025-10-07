import { Router, Request, Response } from 'express';
import { requireAuth } from '../middleware/auth';
import { prisma } from '../lib/prisma';

export const staff = Router();

// List all pending payments
staff.get('/pending', requireAuth('STAFF'), async (_req: Request, res: Response) => {
  const data = await prisma.payment.findMany({ where: { status: 'PENDING' }, orderBy: { createdAt: 'desc' } });
  res.json({ payments: data });
});

// Verify a payment (check SWIFT etc.)
staff.post('/:id/verify', requireAuth('STAFF'), async (req: Request, res: Response) => {
  const { id } = req.params;
  await prisma.payment.update({ where: { id }, data: { status: 'VERIFIED' } });
  res.json({ ok: true });
});

// Submit to SWIFT (end of your job)
staff.post('/submit', requireAuth('STAFF'), async (_req: Request, res: Response) => {
  await prisma.payment.updateMany({ where: { status: 'VERIFIED' }, data: { status: 'SUBMITTED' } });
  res.json({ ok: true });
});
