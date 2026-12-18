# Meridian Project Guidelines

Project-specific rules for AI assistants working inside the `meridian` repository.

## Architecture Boundaries

* **Monorepo layout:** `frontend/` (React + Vite + TypeScript + Tailwind + Recharts + TanStack Query) and `backend/` (Python 3.12 + FastAPI + SQLAlchemy 2.0 + `uv`).
* **Pure Finance Engine:** Everything inside `backend/app/finance/` **must remain pure Python, `pandas`, and `numpy`**. Never import FastAPI, Pydantic, SQLAlchemy, or database sessions inside `backend/app/finance/`.
* **Single Source of Truth:** All financial formulas, annualization constants (`252` trading days), risk-free rate conventions, and edge-case behaviors must match `docs/finance-spec.md`.

## Coding & Quality Standards

* **No hardcoded secrets:** Read database URLs, CORS origins, and environment settings exclusively from environment variables via `app.core.config.Settings` or `import.meta.env`.
* **Docstrings:** Every Python function, class, and module must include a concise, purpose-driven docstring.
* **KISS & YAGNI:** Keep functions small and single-purpose. Do not add speculative features outside the active milestone scope.
* **Verification:** Always verify changes before finishing using:
  * Backend: `uv run ruff check .`, `uv run ruff format --check .`, `uv run pytest`
  * Frontend: `npx tsc --noEmit`, `npm run build`
