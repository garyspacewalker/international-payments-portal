import { useEffect, useState } from 'react';
import { api } from './api';
export function useCsrf() {
    const [token, setToken] = useState(null);
    useEffect(() => {
        api.get('/auth/csrf').then((res) => {
            setToken(res.data.csrfToken);
            api.defaults.headers.common['x-csrf-token'] = res.data.csrfToken;
        });
    }, []);
    return token;
}
