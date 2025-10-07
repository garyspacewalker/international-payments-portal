import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { useCsrf } from '../lib/useCsrf';


type Payment = {
id: string;
amount: string;
currency: string;
provider: string;
payeeAccountNumber: string;
swiftCode: string;
status: string;
createdAt: string;
};


export default function Staff() {
useCsrf();
const [items, setItems] = useState<Payment[]>([]);
const [msg, setMsg] = useState('');


const load = async () => {
try {
const { data } = await api.get('/staff/pending');
setItems(data.payments);
} catch (e: any) {
setMsg(e?.response?.data?.error || 'Auth required (login as staff).');
}
};


useEffect(() => { load(); }, []);


const verify = async (id: string) => {
await api.post(`/staff/${id}/verify`);
load();
};


const submitToSwift = async () => {
await api.post('/staff/submit');
setMsg('Submitted verified payments to SWIFT.');
load();
};


return (
<div className="card">
<h2>International Payments Portal (Staff)</h2>
<table>
<thead>
<tr>
<th>Date</th><th>Amount</th><th>Currency</th><th>Payee</th><th>SWIFT</th><th>Status</th><th>Action</th>
</tr>
</thead>
<tbody>
{items.map((p) => (
<tr key={p.id}>
<td>{new Date(p.createdAt).toLocaleString()}</td>
<td>{p.amount}</td>
<td>{p.currency}</td>
<td>{p.payeeAccountNumber}</td>
<td>{p.swiftCode}</td>
<td>{p.status}</td>
<td><button onClick={() => verify(p.id)}>Verify</button></td>
</tr>
))}
</tbody>
</table>
<button onClick={submitToSwift} style={{ marginTop: 12 }}>Submit to SWIFT</button>
<p>{msg}</p>
</div>
);
}