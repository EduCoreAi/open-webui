# AGENTS.md

## Cursor Cloud specific instructions

### Overview

Open WebUI (v0.6.28) is a self-hosted AI chat platform with a **Python/FastAPI backend** and a **SvelteKit frontend**. Default storage is SQLite + embedded ChromaDB (zero-config). No Docker, Redis, or external DB is needed for local dev.

### Running services

| Service | Command | Port | Notes |
|---------|---------|------|-------|
| Backend | `cd backend && bash dev.sh` | 8080 | Uvicorn with hot-reload; sets `CORS_ALLOW_ORIGIN=http://localhost:5173` |
| Frontend | `npm run dev` (from repo root) | 5173 | Vite dev server; proxies API calls to `localhost:8080` |

Start the backend **before** the frontend. The first backend start runs Alembic migrations and downloads the default embedding model (`sentence-transformers/all-MiniLM-L6-v2`), which takes ~15-30 s.

The frontend `npm run dev` first runs `scripts/prepare-pyodide.js` which downloads Pyodide packages into `static/pyodide/`. This takes ~30-60 s on first run but is cached afterwards.

### Lint & Format

- **Frontend lint**: `npx eslint . --fix` — note: many pre-existing errors in generated/vendored files (pyodide). The CI only checks formatting + build, not ESLint pass.
- **Type check**: `npx svelte-check --tsconfig ./tsconfig.json` — many pre-existing type errors exist in the codebase.
- **Backend format**: `python3 -m black --check backend/ --exclude ".venv/|/venv/"` — this should pass cleanly on the source tree.
- CI workflow (`format-build-frontend.yaml`) runs: `npm install --force`, format check, i18n parse, and `npm run build`. It does **not** enforce ESLint or svelte-check zero errors.

### Tests

- **Frontend**: `npx vitest --passWithNoTests --run` — currently no test files exist; exits cleanly.
- **Backend**: Tests live in `backend/open_webui/test/` and require Docker (for PostgreSQL integration tests) and optional deps (`moto` for S3 mock). Run with `PYTHONPATH=/workspace/backend python3 -m pytest backend/open_webui/test/ -v`. Without Docker, these tests cannot run.

### First user / auth

The first user created becomes the admin. You can create it via the UI sign-up flow or via API:
```
curl -X POST http://localhost:8080/api/v1/auths/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"testpassword123"}'
```

### Key gotchas

- `npm install` must use `--force` due to peer dependency conflicts (svelte-tiptap requires Svelte 5, project uses Svelte 4).
- Backend Python deps must be installed system-wide with sudo (`sudo python3 -m uv pip install --system -r backend/requirements.txt`) since the system Python is not user-writable.
- The frontend expects the backend on `localhost:8080` in dev mode (hardcoded in `src/lib/constants.ts`).
- Without an LLM backend (Ollama or OpenAI API key), the chat interface loads but cannot complete messages. Configure `OPENAI_API_KEY` env var or run Ollama on port 11434 for full chat functionality.
- The `build/` directory warning from the backend (`Frontend build directory not found at '/workspace/build'`) is normal in dev mode — the frontend is served by Vite, not the backend.
