import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { api } from '../lib/api';
import { useCsrf } from '../lib/useCsrf';
export default function Register() {
    useCsrf();
    const [form, setForm] = useState({ fullName: '', idNumber: '', accountNumber: '', password: '' });
    const [msg, setMsg] = useState('');
    const submit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/auth/register', form);
            setMsg('Registered! Please login.');
        }
        catch (e) {
            setMsg(e?.response?.data?.error || 'Error');
        }
    };
    return (_jsxs("form", { onSubmit: submit, className: "card", children: [_jsx("h2", { children: "Customer Registration" }), _jsx("input", { placeholder: "Full Name", value: form.fullName, onChange: (e) => setForm({ ...form, fullName: e.target.value }), required: true }), _jsx("input", { placeholder: "ID Number (13 digits)", value: form.idNumber, onChange: (e) => setForm({ ...form, idNumber: e.target.value }), required: true }), _jsx("input", { placeholder: "Account Number", value: form.accountNumber, onChange: (e) => setForm({ ...form, accountNumber: e.target.value }), required: true }), _jsx("input", { type: "password", placeholder: "Password (12+ strong)", value: form.password, onChange: (e) => setForm({ ...form, password: e.target.value }), required: true }), _jsx("button", { type: "submit", children: "Register" }), _jsx("p", { children: msg })] }));
}
