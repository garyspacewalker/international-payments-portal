import { useState } from 'react';
import { api } from '../lib/api';
import { useNavigate } from 'react-router-dom';
import { useCsrf } from '../lib/useCsrf';


export default function Login() {
useCsrf();
const [form, setForm] = useState({ idNumber: '', accountNumber: '', password: '' });
const [msg, setMsg] = useState('');
const navigate = useNavigate();


const submit = async (e: React.FormEvent) => {
e.preventDefault();
try {
const { data } = await api.post('/auth/login', form);
setMsg('Logged in!');
navigate(data.role === 'STAFF' ? '/staff' : '/');
} catch (e: any) {
setMsg(e?.response?.data?.error || 'Error');
}
};


return (
<form onSubmit={submit} className="card">
<h2>Login</h2>
<input placeholder="ID Number" value={form.idNumber} onChange={(e) => setForm({ ...form, idNumber: e.target.value })} required />
<input placeholder="Account Number" value={form.accountNumber} onChange={(e) => setForm({ ...form, accountNumber: e.target.value })} required />
<input type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
<button type="submit">Login</button>
<p>{msg}</p>
</form>
);
}