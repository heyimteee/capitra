# Capitra

**Equity Portfolio Analytics & Simulation Platform**

> **Status:** In Active Development — Pre-Release (Target Market: IDX / IDR)

Capitra is a decoupled web application focused on Indonesian equities (IDX / `.JK`, IDR, `^JKSE` IHSG benchmark) for tracking holdings, measuring historical portfolio performance, quantifying risk metrics, visualizing asset allocation, and simulating portfolio strategies. It separates a responsive React TypeScript client from a FastAPI REST API and a pure-Python financial analytics engine.

---

## Core Capabilities

| Module | Status | Key Metrics & Outputs |
| :--- | :--- | :--- |
| **Portfolio Tracking** | Planned | Holdings CRUD, market value, cost basis, unrealized P/L (amount and %), demo portfolio |
| **Return Calculation** | Planned | Daily return, cumulative return, annualized return, benchmark-normalized performance (`1M`–`ALL`) |
| **Risk Analysis** | Planned | Annualized volatility (std dev), beta vs. benchmark, Sharpe ratio, maximum drawdown, risk classification |
| **Asset Allocation** | Planned | Portfolio weights by ticker and sector, breakdown tables, concentration threshold warnings |
| **Portfolio Simulation** | Planned | Capital and weight allocation builder, historical backtest, scenario projection, beta shock test |

---

## System Architecture

```mermaid
flowchart LR
    Client["React + Vite + TypeScript SPA<br/>(Vercel)"]
    API["FastAPI REST API<br/>(Render / Koyeb)"]
    Engine["Pure Python Analytics Engine<br/>(pandas / numpy)"]
    DB[("PostgreSQL<br/>(Neon)")]
    Market["Market Data<br/>(yfinance EOD)"]
    Cron["Scheduled Sync<br/>(GitHub Actions)"]

    Client -- "HTTPS / JSON" --> API
    API --> Engine
    API -- "SQLAlchemy 2.0" --> DB
    Cron -- "Daily EOD Refresh" --> Market
    Cron -- "Upsert Close Prices" --> DB
```

---

## Technology Stack

| Layer | Technology | Role |
| :--- | :--- | :--- |
| **Frontend** | React 19, Vite, TypeScript, Tailwind CSS, Recharts, TanStack Query | Client SPA, charting, server-state caching |
| **Backend** | Python 3.12+, FastAPI, Pydantic v2, SQLAlchemy 2.0, Uvicorn | REST API, validation, persistence |
| **Analytics Engine** | `pandas`, `numpy` | Pure-Python financial calculations (`app/finance/`) |
| **Database** | PostgreSQL (Neon) | Curated ticker metadata, EOD price cache, portfolios, holdings |
| **Market Data** | `yfinance` | Historical end-of-day IDX (`.JK`) and `^JKSE` benchmark pricing |
| **Hosting & CI** | Vercel, Render / Koyeb, GitHub Actions, `uv`, Ruff, Pytest | Continuous integration, zero-cost deployment |

---

## Repository Structure

```text
capitra/
├── .github/
│   ├── ISSUE_TEMPLATE/        # Bug, feature, and repetitive task issue forms
│   ├── workflows/ci.yml       # Backend (ruff + pytest) & Frontend (tsc + vite build) CI
│   └── PULL_REQUEST_TEMPLATE.md
├── backend/
│   ├── app/
│   │   ├── api/               # FastAPI route handlers
│   │   ├── core/              # Settings and database engine/session
│   │   ├── finance/           # Pure Python/pandas/numpy calculations (no web/DB imports)
│   │   ├── models/            # SQLAlchemy ORM models
│   │   ├── schemas/           # Pydantic request/response contracts
│   │   ├── services/          # Orchestration and market data services
│   │   └── main.py            # FastAPI application factory
│   ├── data/                  # Curated ticker metadata seed files
│   ├── scripts/               # Market data synchronization scripts
│   ├── tests/                 # Pytest unit and API test suites
│   ├── .env.example
│   ├── Dockerfile
│   └── pyproject.toml
├── docs/
│   ├── architecture.md        # System architecture, ER diagram, and REST API contract
│   ├── finance-spec.md        # Canonical financial formulas, assumptions, and edge cases
│   └── git-cheatsheet.md      # Contributor Git & Pull Request workflow guide
├── frontend/
│   ├── src/
│   │   ├── lib/api.ts         # Typed REST API client
│   │   ├── App.tsx            # Application router and layout shell
│   │   ├── index.css          # Tailwind entry and design token variables
│   │   └── main.tsx           # Application bootstrap
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vercel.json
│   └── vite.config.ts
├── CONTRIBUTING.md
├── GEMINI.md
├── LICENSE
└── README.md
```

---

## Getting Started

### Prerequisites

* **Python** `>= 3.12` and [`uv`](https://docs.astral.sh/uv/)
* **Node.js** `>= 20` and `npm`
* **PostgreSQL** (local instance or a [Neon](https://neon.tech) database URL; optional for running the `/health` endpoint and pure unit tests)

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
uv sync --dev
uv run uvicorn app.main:app --reload --port 8000
```

Interactive API documentation is served at `http://localhost:8000/docs`.

### 2. Frontend Setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The development server runs at `http://localhost:5173`.

---

## Environment Variables

### `backend/.env`

| Variable | Default | Description |
| :--- | :--- | :--- |
| `DATABASE_URL` | `""` | PostgreSQL connection string (e.g., `postgresql+psycopg://user:pass@host/db`) |
| `CORS_ORIGINS` | `http://localhost:5173` | Comma-separated list of allowed frontend origins |
| `ENVIRONMENT` | `development` | Runtime environment (`development`, `staging`, `production`) |
| `LOG_LEVEL` | `INFO` | Application logging verbosity |
| `RISK_FREE_RATE` | `0.06` | Annualized risk-free rate used in Sharpe ratio calculations |

### `frontend/.env`

| Variable | Default | Description |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | `http://localhost:8000` | Base URL for the Capitra FastAPI backend |

---

## Testing & Quality Checks

Run all checks locally before opening a pull request:

```bash
# Backend lint, formatting, and unit/API tests
cd backend
uv run ruff check .
uv run ruff format --check .
uv run pytest

# Frontend typecheck and production bundle
cd ../frontend
npx tsc --noEmit
npm run build
```

---

## Documentation

* [System Architecture & API Contract](docs/architecture.md)
* [Financial Specification & Formulas](docs/finance-spec.md)
* [Git & PR Cheatsheet](docs/git-cheatsheet.md)
* [Contributing Guidelines](CONTRIBUTING.md)

---

## Roadmap

Execution is tracked iteratively across GitHub Milestones and the project Kanban board:

| Milestone | Scope |
| :--- | :--- |
| **Phase 0: Planning & Finance Spec** | Target market decision, naming, user stories, `finance-spec.md`, Golden Dataset |
| **Phase 1: UI/UX & System Design** | Wireframes, design tokens, high-fi mockups, database & API architecture |
| **Sprint 0: Walking Skeleton & Deploy** | Cloud deployment (Vercel + Render/Koyeb + Neon), ticker catalog, EOD sync script |
| **Sprint 1: Portfolio Tracking** | Portfolios & holdings CRUD, demo seed, tracking KPIs and math |
| **Sprint 2: Asset Allocation** | Stock & sector weightings, concentration warnings, allocation charts |
| **Sprint 3: Return Calculation** | Historical price alignment, daily/cumulative returns, benchmark chart |
| **Sprint 4: Risk Analysis** | Volatility, beta, Sharpe ratio, max drawdown, risk glossary & tooltips |
| **Sprint 5: Portfolio Simulation** | Backtest & scenario engine, interactive weight builder, stress tests |
| **Phase 4: QA & Hardening** | Live UAT regression, Golden Dataset audit, cold-start UX, CORS & security review |
| **Phase 5: Release & Portfolio Docs** | Automated daily EOD GitHub Action, finalized documentation, release verification |

---

## Contributing

Contributions follow a standard feature-branch and Pull Request workflow. Link every PR to its tracking issue using `Closes #<issue-number>` and ensure all CI checks pass before requesting review. See [CONTRIBUTING.md](CONTRIBUTING.md) for full details.

---

## Disclaimer

This software is built for educational, portfolio demonstration, and analytical simulation purposes only. Nothing presented by this application constitutes financial, investment, tax, or legal advice. Market data is sourced from end-of-day/delayed feeds and may contain gaps or inaccuracies.

---

## License

Released under the [MIT License](LICENSE).
