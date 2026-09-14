import { defineConfig } from 'vite';

const port = Number(process.env.DEMO_WEB_PORT ?? 5173);
const apiPort = Number(process.env.DEMO_API_PORT ?? 3001);
for (const value of [port, apiPort]) {
  if (!Number.isInteger(value) || value < 1024 || value > 65535) throw new Error('Invalid demo port.');
}

export default defineConfig({
  server: {
    host: '127.0.0.1', port, strictPort: true,
    proxy: { '/api': `http://127.0.0.1:${apiPort}` },
  },
});
