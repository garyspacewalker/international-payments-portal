
import React, { useState } from 'react';
import { api } from '../lib/api';
import { useCsrf } from '../lib/useCsrf';


export default function Register() {
useCsrf();
const [form, setForm] = useState({ fullName: '', idNumber: '', accountNumber: '', password: '' });
const [msg, setMsg] = useState('');


const submit = async (e: React.FormEvent) => {
e.preventDefault();
try {
await api.post('/auth/register', form);
setMsg('Registered! Please login.');
} catch (e: any) {
setMsg(e?.response?.data?.error || 'Error');
}
};


return (
<form onSubmit={submit} className="card">
<h2>Customer Registration</h2>
<input placeholder="Full Name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />
<input placeholder="ID Number (13 digits)" value={form.idNumber} onChange={(e) => setForm({ ...form, idNumber: e.target.value })} required />
<input placeholder="Account Number" value={form.accountNumber} onChange={(e) => setForm({ ...form, accountNumber: e.target.value })} required />
<input type="password" placeholder="Password (12+ strong)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
<button type="submit">Register</button>
<p>{msg}</p>
</form>
);
}