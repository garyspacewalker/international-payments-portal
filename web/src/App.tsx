import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Staff from './pages/Staff';
import { api } from './lib/api';


export default function App() {
const navigate = useNavigate();
const logout = async () => {
await api.post('/auth/logout');
navigate('/login');
};


return (
<div className="container">
<nav>
<Link to="/">Home</Link>
<Link to="/register">Register</Link>
<Link to="/login">Login</Link>
<Link to="/staff">Staff</Link>
<button onClick={logout}>Logout</button>
</nav>
<Routes>
<Route path="/" element={<Dashboard />} />
<Route path="/register" element={<Register />} />
<Route path="/login" element={<Login />} />
<Route path="/staff" element={<Staff />} />
</Routes>
</div>
);
}