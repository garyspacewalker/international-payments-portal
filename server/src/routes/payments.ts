import { Router, Request, Response } from 'express';
import { match, requireFields } from '../middleware/validate';
import { requireAuth } from '../middleware/auth';
import { prisma } from '../lib/prisma';
import { Prisma } from '@prisma/client';

export const payments = Router();

// Create new international payment (customer)
payments.post(
  '/',
  requireAuth('CUSTOMER'),
  requireFields(['amount', 'currency', 'provider', 'payeeAccountNumber', 'swiftCode']),
  match('amount'),
  match('currency'),
  match('provider'),
  match('payeeAccountNumber'),
  match('swiftCode'),
  async (req: Request, res: Response) => {
    const user = (req as any).user as { sub: string };
    const { amount, currency, provider, payeeAccountNumber, swiftCode } = req.body as Record<string, string>;

    const payment = await prisma.payment.create({
      data: {
        customerId: user.sub,
        amount: new Prisma.Decimal(amount),
        currency: currency as any,
        provider,
        payeeAccountNumber,
        swiftCode,
      },
    });

    res.status(201).json({ ok: true, payment });
  }
);

// List my payments (customer)
payments.get('/', requireAuth('CUSTOMER'), async (req: Request, res: Response) => {
  const user = (req as any).user as { sub: string };
  const data = await prisma.payment.findMany({ where: { customerId: user.sub }, orderBy: { createdAt: 'desc' } });
  res.json({ payments: data });
});
