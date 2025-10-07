import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { useCsrf } from '../lib/useCsrf';
export default function Dashboard() {
    useCsrf();
    const [form, setForm] = useState({ amount: '', currency: 'ZAR', provider: 'SWIFT', payeeAccountNumber: '', swiftCode: '' });
    const [payments, setPayments] = useState([]);
    const [msg, setMsg] = useState('');
    const load = async () => {
        try {
            const { data } = await api.get('/payments');
            setPayments(data.payments);
        }
        catch { }
    };
    useEffect(() => {
        load();
    }, []);
    const submit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/payments', form);
            setMsg('Payment created.');
            setForm({ amount: '', currency: 'ZAR', provider: 'SWIFT', payeeAccountNumber: '', swiftCode: '' });
            load();
        }
        catch (e) {
            setMsg(e?.response?.data?.error || 'Error creating payment');
        }
    };
    return (_jsxs("div", { children: [_jsxs("form", { onSubmit: submit, className: "card", children: [_jsx("h2", { children: "International Payment" }), _jsx("input", { placeholder: "Amount (e.g., 100.00)", value: form.amount, onChange: (e) => setForm({ ...form, amount: e.target.value }), required: true }), _jsxs("select", { value: form.currency, onChange: (e) => setForm({ ...form, currency: e.target.value }), children: [_jsx("option", { children: "ZAR" }), _jsx("option", { children: "USD" }), _jsx("option", { children: "EUR" }), _jsx("option", { children: "GBP" })] }), _jsx("select", { value: form.provider, onChange: (e) => setForm({ ...form, provider: e.target.value }), children: _jsx("option", { children: "SWIFT" }) }), _jsx("input", { placeholder: "Payee Account Number", value: form.payeeAccountNumber, onChange: (e) => setForm({ ...form, payeeAccountNumber: e.target.value }), required: true }), _jsx("input", { placeholder: "SWIFT/BIC (e.g., ABSAZAJJ)", value: form.swiftCode, onChange: (e) => setForm({ ...form, swiftCode: e.target.value }), required: true }), _jsx("button", { type: "submit", children: "Pay Now" }), _jsx("p", { children: msg })] }), _jsxs("div", { className: "card", children: [_jsx("h3", { children: "My Payments" }), _jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Date" }), _jsx("th", { children: "Amount" }), _jsx("th", { children: "Currency" }), _jsx("th", { children: "Provider" }), _jsx("th", { children: "Status" })] }) }), _jsx("tbody", { children: payments.map((p) => (_jsxs("tr", { children: [_jsx("td", { children: new Date(p.createdAt).toLocaleString() }), _jsx("td", { children: p.amount }), _jsx("td", { children: p.currency }), _jsx("td", { children: p.provider }), _jsx("td", { children: p.status })] }, p.id))) })] })] })] }));
}
