# Financial Specification & Formula Reference

> **Status:** Market & Currency Locked (IDX / IDR) — Finalize risk thresholds and Golden Dataset in Phase 0.

This document is the canonical source of truth for all calculations in `backend/app/finance/`. Every formula, assumption, and edge case implemented in code and verified in tests must match this specification.

---

## 1. General Assumptions

* **Target Market:** `Indonesia Stock Exchange (IDX / .JK tickers)`
* **Base Currency:** `Indonesian Rupiah (IDR / Rp)`
* **Market Benchmark Ticker:** `^JKSE (IHSG — IDX Composite)`
* **Trading Days per Year:** `252`
* **Risk-Free Rate (Annualized):** `6.0% (0.06 — BI Rate default)`
* **Sample Statistics:** Use sample standard deviation and sample covariance (`ddof = 1`).
* **Date Alignment:**
  * Historical portfolio series forward-fill missing individual stock prices on valid market trading days.
  * Benchmark beta calculations inner-join dates where both portfolio and benchmark returns exist.
* **Current-Holdings Back-Cast Assumption:** Because holdings store `shares` and `avg_buy_price` without full historical buy/sell ledger timestamps, historical performance and risk curves reflect the historical behavior of the portfolio's current share quantities.

---

## 2. Portfolio Tracking (Feature 1)

| Metric | Formula | Notes |
| :--- | :--- | :--- |
| **Holding Market Value** | `shares * current_price` | Latest cached EOD close price |
| **Holding Cost Basis** | `shares * avg_buy_price` | Total capital invested in position |
| **Unrealized P/L (Amount)** | `market_value - cost_basis` | Positive = gain, negative = loss |
| **Unrealized P/L (%)** | `(market_value - cost_basis) / cost_basis` | Return `None` if `cost_basis == 0` |
| **Total Portfolio Value** | `sum(holding.market_value)` | `0` when portfolio is empty |

---

## 3. Return Calculation (Feature 2)

| Metric | Formula | Notes |
| :--- | :--- | :--- |
| **Daily Return ($r_t$)** | `(V_t - V_{t-1}) / V_{t-1}` | First day has no prior return (`NaN` dropped) |
| **Cumulative Return Series** | `(V_t / V_0) - 1` | Equivalent to `cumprod(1 + r_t) - 1` |
| **Total Period Return** | `(V_end / V_start) - 1` | Over selected range (`1M`, `3M`, `6M`, `1Y`, `YTD`, `ALL`) |
| **Annualized Return (CAGR)** | `(1 + total_return) ** (252 / n_days) - 1` | Guard `n_days <= 0` |

---

## 4. Risk Analysis (Feature 3)

| Metric | Formula | Notes |
| :--- | :--- | :--- |
| **Annualized Volatility** | `std(daily_returns, ddof=1) * sqrt(252)` | Measures annualized dispersion of returns |
| **Beta ($eta$)** | `cov(r_p, r_m) / var(r_m)` | Aligned on common trading dates (`ddof=1`); return `None` if `var(r_m) == 0` |
| **Sharpe Ratio** | `(annualized_return - risk_free_rate) / annualized_volatility` | Return `None` if `volatility == 0` |
| **Maximum Drawdown** | `min((V_t - peak_t) / peak_t)` | Reported as negative fraction/%, plus peak date and trough date |

### Interpretation Thresholds

* **Beta:** `< 0.8` Defensive | `0.8 – 1.2` Market-like | `> 1.2` Aggressive
* **Sharpe Ratio:** `< 0` Sub-risk-free | `0 – 1.0` Adequate | `> 1.0` Strong
* **Overall Risk Level:** `[TBD — define exact volatility / drawdown rules in Phase 0]`

---

## 5. Asset Allocation (Feature 4)

* **Stock Weight:** `holding.market_value / total_portfolio_value`
* **Sector Weight:** `sum(holding.market_value in sector) / total_portfolio_value`
* **Concentration Warnings (v1 Defaults):**
  * Single-stock warning if weight `> 40%`
  * Single-sector warning if weight `> 60%`

---

## 6. Portfolio Simulation (Feature 5)

* **Weight Validation:** Sum of weights must equal `100%` (within `±0.01%` floating-point tolerance); each weight `>= 0`.
* **Mode A — Historical Backtest:** Invest `initial_capital` across chosen tickers at start of selected range using target weights (buy-and-hold in v1) and compute resulting value curve, return, and risk metrics.
* **Mode B — Scenario Projection & Stress Test:**
  * Compound growth projection: `capital * (1 + assumed_annual_rate) ** years` across Conservative / Moderate / Aggressive presets.
  * Market shock estimate: `portfolio_beta * market_shock_pct`.

---

## 7. Edge Cases Matrix

| Case | Expected Behavior |
| :--- | :--- |
| Empty portfolio (`0` holdings) | Return zero summary values, empty allocation `[]`, and `None` analytics |
| Single-stock portfolio | Stock weight = `100%`, triggers single-stock concentration warning |
| Flat price series (`std == 0`) | Volatility = `0.0`, Sharpe = `None` (no ZeroDivisionError) |
| Newly listed stock (`<` selected range) | Restrict effective backtest/comparison window to common start date and surface notice |
| Simulation weights != `100%` | Reject with HTTP `422` validation error |

---

## 8. Golden Dataset Verification Log

Link or summarize the manual spreadsheet oracle (3 stocks + 1 benchmark over 10+ trading days) here once completed in Phase 0.
