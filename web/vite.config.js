import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
export default defineConfig({
    plugins: [react()],
    server: {
        https: {
            key: fs.readFileSync('../certificates/server.key'),
            cert: fs.readFileSync('../certificates/server.crt'),
        },
        port: 5173,
        proxy: {
            '/api': {
                target: 'https://localhost:8443',
                changeOrigin: true,
                secure: false,
            },
        },
    },
});
