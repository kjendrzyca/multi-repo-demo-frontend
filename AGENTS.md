# Frontend

- This independent repository owns the React UI and its API client. Start with `README.md`, `src/api.ts`, and `src/main.tsx`.
- In a prepared multi-repo environment, read `../../AGENTS.md` for cross-repo work and `../backend/docs/API.md` for the canonical HTTP contract. Read backend instructions before changing its code.
- Keep relative `/api` requests in `src/api.ts`. Vite proxies them to the backend selected by the parent environment. Never hard-code a different worktree's port.
- Keep UI small, accessible, and explicit about loading and failed requests. No UI framework, authentication, or shared types package.
- Run `npm run typecheck` and `npm run build`; verify visible behavior in the browser against the matching backend.
- Update `README.md` in the same commit when documented UI or setup behavior changes. API changes require updating the backend contract and checking both repos.
- Run Git commands from this repo. A parent-repo commit does not include frontend changes. Do not push without approval.
