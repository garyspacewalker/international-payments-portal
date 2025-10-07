import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { api } from '../lib/api';
import { useNavigate } from 'react-router-dom';
import { useCsrf } from '../lib/useCsrf';
export default function Login() {
    useCsrf();
    const [form, setForm] = useState({ idNumber: '', accountNumber: '', password: '' });
    const [msg, setMsg] = useState('');
    const navigate = useNavigate();
    const submit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await api.post('/auth/login', form);
            setMsg('Logged in!');
            navigate(data.role === 'STAFF' ? '/staff' : '/');
        }
        catch (e) {
            setMsg(e?.response?.data?.error || 'Error');
        }
    };
    return (_jsxs("form", { onSubmit: submit, className: "card", children: [_jsx("h2", { children: "Login" }), _jsx("input", { placeholder: "ID Number", value: form.idNumber, onChange: (e) => setForm({ ...form, idNumber: e.target.value }), required: true }), _jsx("input", { placeholder: "Account Number", value: form.accountNumber, onChange: (e) => setForm({ ...form, accountNumber: e.target.value }), required: true }), _jsx("input", { type: "password", placeholder: "Password", value: form.password, onChange: (e) => setForm({ ...form, password: e.target.value }), required: true }), _jsx("button", { type: "submit", children: "Login" }), _jsx("p", { children: msg })] }));
}
