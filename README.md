# Vikas — Sustainable Funding Models for NGOs · v2.0.0

A local academic prototype for skilling programmes: employer placement-fee **simulation**, learner progress and support indicators, and cohort funding scenarios. Built on the existing Vikas React + Express concept. This version uses eight explicitly fictional learner records; there is no payment processing, live Mongo access, production authentication or real NGO/customer data. No accuracy or investment claims are made.

## Run
Requires Node.js 22.12+ or Node 24 (tested with Node 24) and npm.

```bash
npm --prefix server ci
npm --prefix client ci
npm --prefix client run build
npm --prefix server start
```

Open http://127.0.0.1:5000. The API serves the built client. Development: run `npm --prefix server start` and `npm --prefix client run dev` in separate terminals (Vite 5173 proxies API requests to 5000). Set shell `PORT` for the server; for development use matching `API_PROXY_TARGET`. No secrets required. The server listens on loopback; do not expose the demo publicly or substitute real data.

## Demo
- Explore fictional cohort directory, filter stage and support priority; expand explanation.
- Simulate a ₹6,000 fee for only Placed or Retained learners. The server rejects unconfirmed, missing or ineligible requests; repeating a fee is idempotent. This only changes memory. Restart or explicit reset restores demo records.
- Enter an illustrative cohort size, placement/collection rates, training/fixed costs, grants, sponsorship; calculate projected placements, fee revenue, funding shortfall and break-even.
- Support score = travel (0–40) + missed sessions (0–40) + requested support (0/20). Thresholds: Medium >=35, High >=65. It is a transparent design assumption, not learned data, dropout probability or eligibility ranking. Age and fee-payment are not used. Always review support needs manually.

## API
`GET /api/health`; `GET /api/candidates?status=Placed&support=Medium`; `GET /api/scenario`; `POST /api/scenario` (complete integer assumptions); `POST /api/simulate-fee/:id` with `{"confirmSimulation":true}`; `POST /api/demo-reset` with `{"confirmReset":true}`.

## Tests
```bash
npm --prefix server test
npm --prefix client run build
cd ml-engine && python -m unittest -v test_risk_rules
```
Test cases cover API contracts, numeric boundaries, support rationale, invalid/duplicate fee actions, and demo reset. The Python score is a documented equivalent, no serialization, dataset scraping or database writes.

## Status and limitations
The initial project used a live Mongo direct seed script with unconditional collection deletion, a committed environment file and dependencies, undefined Tailwind styles, and a hand-coded scoring routine advertised as ML. v2 removes those live paths and tracked dependency/secret files, includes reproducible lockfiles, uses local-only synthetic state, and improves the interface. Existing main and the original financial spreadsheet are preserved; spreadsheet formulas and any external assumptions are **not audited** (the planner uses the explicit independent assumptions shown). Real rollout would require authorized data, consent, independent validation for fairness/quality, appropriate security/authentication, persistent storage and payments compliance. No real learner decisions or financial transactions should use this demo.
