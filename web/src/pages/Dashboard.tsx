import React, { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { useCsrf } from '../lib/useCsrf';

type Payment = {
  id: string;
  amount: string;
  currency: 'ZAR' | 'USD' | 'EUR' | 'GBP';
  provider: string;
  payeeAccountNumber: string;
  swiftCode: string;
  status: string;
  createdAt: string;
};



export default function Dashboard() {
useCsrf();
const [form, setForm] = useState({ amount: '', currency: 'ZAR', provider: 'SWIFT', payeeAccountNumber: '', swiftCode: '' });
const [payments, setPayments] = useState<Payment[]>([]);
const [msg, setMsg] = useState('');


const load = async () => {
try {
const { data } = await api.get('/payments');
setPayments(data.payments);
} catch {}
};


useEffect(() => {
load();
}, []);


const submit = async (e: React.FormEvent) => {
e.preventDefault();
try {
await api.post('/payments', form);
setMsg('Payment created.');
setForm({ amount: '', currency: 'ZAR', provider: 'SWIFT', payeeAccountNumber: '', swiftCode: '' });
load();
} catch (e: any) {
setMsg(e?.response?.data?.error || 'Error creating payment');
}
};


return (
<div>
<form onSubmit={submit} className="card">
<h2>International Payment</h2>
<input placeholder="Amount (e.g., 100.00)" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
<select value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}>
<option>ZAR</option>
<option>USD</option>
<option>EUR</option>
<option>GBP</option>
</select>
<select value={form.provider} onChange={(e) => setForm({ ...form, provider: e.target.value })}>
<option>SWIFT</option>
</select>
<input placeholder="Payee Account Number" value={form.payeeAccountNumber} onChange={(e) => setForm({ ...form, payeeAccountNumber: e.target.value })} required />
<input placeholder="SWIFT/BIC (e.g., ABSAZAJJ)" value={form.swiftCode} onChange={(e) => setForm({ ...form, swiftCode: e.target.value })} required />
<button type="submit">Pay Now</button>
<p>{msg}</p>
</form>


<div className="card">
<h3>My Payments</h3>
<table>
<thead>
<tr>
<th>Date</th><th>Amount</th><th>Currency</th><th>Provider</th><th>Status</th>
</tr>
</thead>
<tbody>
{payments.map((p) => (
<tr key={p.id}>
<td>{new Date(p.createdAt).toLocaleString()}</td>
<td>{p.amount}</td>
<td>{p.currency}</td>
<td>{p.provider}</td>
<td>{p.status}</td>
</tr>
))}
</tbody>
</table>
</div>
</div>
);
}