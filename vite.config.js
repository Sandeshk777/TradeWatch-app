import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import { defineConfig } from 'vite';
// https://vite.dev/config/
export default defineConfig({
    devtools: {
        // Remove this `apply` property to enable devtools for build as well
        apply: 'serve',
    },
    plugins: [
        react(),
        babel({ presets: [reactCompilerPreset()] })
    ],
    preview: {
        host: '0.0.0.0',
        port: Number(process.env.PORT) || 4173,
        allowedHosts: ['tradewatch-app-cd84.onrender.com'],
      },
    server: {
        // proxy: {
        //     '/api': 'http://localhost:4000',
        //     '/ws': { target: 'ws://localhost:4000', ws: true },
        // },
        proxy: {
            '/api': 'https://tradewatch-backend-qjcg.onrender.com',
            '/ws': { target: 'ws://localhost:4000', ws: true },
        },
    },
});
