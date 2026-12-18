import { NavLink, Route, Routes } from "react-router-dom";

interface PageMeta {
  title: string;
  sprint: string;
  description: string;
}

const ROUTES: Array<{ path: string; label: string; meta: PageMeta }> = [
  {
    path: "/",
    label: "Overview",
    meta: {
      title: "Portfolio Overview",
      sprint: "Sprint 1–3",
      description:
        "KPI summary cards, portfolio performance vs. benchmark, allocation preview, and top holdings.",
    },
  },
  {
    path: "/portfolio",
    label: "Portfolio",
    meta: {
      title: "Portfolio Tracking",
      sprint: "Sprint 1",
      description:
        "Manage equity holdings, average buy prices, unrealized profit/loss, and demo portfolio resets.",
    },
  },
  {
    path: "/analytics",
    label: "Returns & Risk",
    meta: {
      title: "Returns & Risk Analysis",
      sprint: "Sprint 3–4",
      description:
        "Daily and cumulative returns alongside volatility, beta, Sharpe ratio, and maximum drawdown.",
    },
  },
  {
    path: "/allocation",
    label: "Allocation",
    meta: {
      title: "Asset Allocation",
      sprint: "Sprint 2",
      description:
        "Portfolio breakdown by ticker and sector with concentration risk threshold warnings.",
    },
  },
  {
    path: "/simulator",
    label: "Simulator",
    meta: {
      title: "Portfolio Simulation",
      sprint: "Sprint 5",
      description:
        "Construct target allocations with custom capital and inspect historical backtests and scenarios.",
    },
  },
];

function ModulePlaceholder({ meta }: { meta: PageMeta }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-xs">
      <div className="mb-2 flex items-center justify-between gap-4">
        <h1 className="text-lg font-semibold text-slate-900">{meta.title}</h1>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
          {meta.sprint}
        </span>
      </div>
      <p className="text-sm leading-relaxed text-slate-600">{meta.description}</p>
    </section>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-baseline gap-2.5">
            <span className="text-base font-semibold tracking-tight text-slate-900">
              Meridian
            </span>
            <span className="text-xs text-slate-500">Portfolio Analytics</span>
          </div>

          <nav aria-label="Primary" className="flex flex-wrap items-center gap-1">
            {ROUTES.map((route) => (
              <NavLink
                key={route.path}
                to={route.path}
                end={route.path === "/"}
                className={({ isActive }) =>
                  [
                    "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                  ].join(" ")
                }
              >
                {route.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
        <Routes>
          {ROUTES.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={<ModulePlaceholder meta={route.meta} />}
            />
          ))}
        </Routes>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-4 text-xs text-slate-500">
          Educational &amp; analytical simulation purposes only. Not financial or investment advice.
        </div>
      </footer>
    </div>
  );
}
