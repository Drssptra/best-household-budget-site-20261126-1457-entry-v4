# HearthLedger — Household Budget Site

A dense, complete household budget website for the Alvarez family, built for the [make.fun bounty "Make the best household budget site"](https://make.fun/bounty/best-household-budget-site-20261126-1457).

## What it does

- **Dashboard** — monthly income ($5,840) vs spending ($4,434) vs savings ($1,406, 24% rate), a donut chart of spending by category, and a 6-month income-vs-spending bar chart.
- **Budget Planner** — 12 categories with budgets, progress bars and over-budget warnings. Add an expense and every total updates live; budgets are editable and categories removable.
- **Savings Goals** — 5 goals ($17,300 saved of $42,000), with add-to-goal contributions.
- **Bills & Reminders** — 10 December bills totalling $2,262, with autopay flags and mark-paid buttons.
- **Transactions** — 27 realistic November rows, filterable by category.
- **Money Tips** — six habits behind the household's 24% savings rate.

All figures are internally consistent (category spending sums to the monthly total; income sources sum to total income).

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Or open `app/index.html` directly. No build step, no network requests, no external assets — pure HTML, CSS and vanilla JS under `app/`.

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` via the vendored `vendor/makefun-frontend.ts`.

## License

MIT — see `LICENSE`.
