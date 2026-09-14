# Demo frontend

React + TypeScript on Vite. List tasks, add a task, and mark it complete or reopen it. The header displays the backend environment and frontend address so parallel environments are easy to distinguish.

Requires Node.js 22.12+ and npm:

```bash
bash setup.sh
npm run dev
```

Standalone frontend: `http://127.0.0.1:5173`, with the backend expected at `http://127.0.0.1:3001`. Start that backend separately or use the parent repository's `dev.sh`.

The parent sets `DEMO_WEB_PORT` and `DEMO_API_PORT`. Vite binds to loopback, rejects occupied ports, and proxies `/api` requests to the selected backend. No credentials or CORS configuration are needed. This is a local development demo, not a production deployment setup; the build command alone does not provide an API proxy for static hosting.

```bash
npm run typecheck
npm run build
```

In a prepared environment, the API contract is at `../backend/docs/API.md`. Types are intentionally small local declarations, not a fourth shared repository. For cross-repo changes, update the contract and both consumers together.
