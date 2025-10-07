import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { useCsrf } from '../lib/useCsrf';
export default function Staff() {
    useCsrf();
    const [items, setItems] = useState([]);
    const [msg, setMsg] = useState('');
    const load = async () => {
        try {
            const { data } = await api.get('/staff/pending');
            setItems(data.payments);
        }
        catch (e) {
            setMsg(e?.response?.data?.error || 'Auth required (login as staff).');
        }
    };
    useEffect(() => { load(); }, []);
    const verify = async (id) => {
        await api.post(`/staff/${id}/verify`);
        load();
    };
    const submitToSwift = async () => {
        await api.post('/staff/submit');
        setMsg('Submitted verified payments to SWIFT.');
        load();
    };
    return (_jsxs("div", { className: "card", children: [_jsx("h2", { children: "International Payments Portal (Staff)" }), _jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Date" }), _jsx("th", { children: "Amount" }), _jsx("th", { children: "Currency" }), _jsx("th", { children: "Payee" }), _jsx("th", { children: "SWIFT" }), _jsx("th", { children: "Status" }), _jsx("th", { children: "Action" })] }) }), _jsx("tbody", { children: items.map((p) => (_jsxs("tr", { children: [_jsx("td", { children: new Date(p.createdAt).toLocaleString() }), _jsx("td", { children: p.amount }), _jsx("td", { children: p.currency }), _jsx("td", { children: p.payeeAccountNumber }), _jsx("td", { children: p.swiftCode }), _jsx("td", { children: p.status }), _jsx("td", { children: _jsx("button", { onClick: () => verify(p.id), children: "Verify" }) })] }, p.id))) })] }), _jsx("button", { onClick: submitToSwift, style: { marginTop: 12 }, children: "Submit to SWIFT" }), _jsx("p", { children: msg })] }));
}
