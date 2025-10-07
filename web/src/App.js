import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
    return (_jsxs("div", { className: "container", children: [_jsxs("nav", { children: [_jsx(Link, { to: "/", children: "Home" }), _jsx(Link, { to: "/register", children: "Register" }), _jsx(Link, { to: "/login", children: "Login" }), _jsx(Link, { to: "/staff", children: "Staff" }), _jsx("button", { onClick: logout, children: "Logout" })] }), _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(Dashboard, {}) }), _jsx(Route, { path: "/register", element: _jsx(Register, {}) }), _jsx(Route, { path: "/login", element: _jsx(Login, {}) }), _jsx(Route, { path: "/staff", element: _jsx(Staff, {}) })] })] }));
}
