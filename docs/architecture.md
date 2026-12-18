# System Architecture & API Contract

## Overview

Meridian uses a decoupled client-server architecture designed for zero-cost hosting, fast analytical computation, and clean separation of concerns between UI presentation, HTTP/DB orchestration, and financial math.

```mermaid
flowchart LR
    User(["Browser"]) --> FE["React + Vite + TypeScript<br/>(Vercel)"]
    FE -- "HTTPS REST / JSON" --> BE["FastAPI<br/>(Render / Koyeb)"]
    BE --> Finance["app/finance/<br/>Pure Python + pandas + numpy"]
    BE -- "SQLAlchemy 2.0" --> PG[("PostgreSQL<br/>(Neon)")]
    GHA["GitHub Actions<br/>Daily EOD Cron"] -- "yfinance" --> Market["Yahoo Finance"]
    GHA -- "Upsert close_price" --> PG
```

---

## Database Schema

```mermaid
erDiagram
    STOCKS {
        string ticker PK
        string name
        string sector
        string currency
        boolean is_benchmark
    }
    DAILY_PRICES {
        int id PK
        string ticker FK
        date price_date
        numeric close_price
    }
    PORTFOLIOS {
        uuid id PK
        string name
        boolean is_demo
        timestamp created_at
    }
    HOLDINGS {
        uuid id PK
        uuid portfolio_id FK
        string ticker FK
        numeric shares
        numeric avg_buy_price
        timestamp updated_at
    }

    STOCKS ||--o{ DAILY_PRICES : "has"
    PORTFOLIOS ||--o{ HOLDINGS : "contains"
    STOCKS ||--o{ HOLDINGS : "referenced by"
```

* `daily_prices` enforces a unique constraint on `(ticker, price_date)`.
* Serving historical prices from PostgreSQL eliminates live Yahoo Finance latency on user page loads.

---

## Planned REST API Contract

| Method & Path | Description | Milestone |
| :--- | :--- | :--- |
| `GET /health` | Service status, environment, and version | Sprint 0 |
| `GET /api/stocks` | List curated stocks, sectors, and benchmark ticker | Sprint 0 |
| `GET /api/portfolios` | List portfolios (includes pre-seeded demo portfolio) | Sprint 1 |
| `POST /api/portfolios` | Create a new portfolio | Sprint 1 |
| `DELETE /api/portfolios/{id}` | Delete a user-created portfolio | Sprint 1 |
| `POST /api/portfolios/{id}/reset-demo` | Restore the demo portfolio to initial state | Sprint 1 |
| `POST /api/portfolios/{id}/holdings` | Add a stock holding (`ticker`, `shares`, `avg_buy_price`) | Sprint 1 |
| `PATCH /api/portfolios/{id}/holdings/{holding_id}` | Update shares or average buy price | Sprint 1 |
| `DELETE /api/portfolios/{id}/holdings/{holding_id}` | Remove a holding | Sprint 1 |
| `GET /api/portfolios/{id}/summary` | Market value, cost basis, unrealized P/L, holding rows | Sprint 1 |
| `GET /api/portfolios/{id}/allocation` | Stock weights, sector weights, concentration flags | Sprint 2 |
| `GET /api/portfolios/{id}/performance?range=1Y` | Daily/cumulative return series vs. benchmark (`1M`, `3M`, `6M`, `1Y`, `YTD`, `ALL`) | Sprint 3 |
| `GET /api/portfolios/{id}/risk?range=1Y` | Volatility, beta, Sharpe ratio, max drawdown, classification | Sprint 4 |
| `POST /api/simulate` | Historical backtest and scenario/stress simulation | Sprint 5 |

---

## Free-Tier Hosting & Operational Notes

* **Cold starts:** Free backend instances (Render/Koyeb) sleep after idle periods (~15 min). The first request may take 30–50 seconds; the frontend displays an informative loading banner during wake-up.
* **CORS:** Restricted in production via `CORS_ORIGINS` to the deployed Vercel origin.
* **Pure Finance Boundary:** `backend/app/finance/` accepts primitive types, `pandas.Series`, and `pandas.DataFrame` objects and contains zero SQLAlchemy or FastAPI imports.
