# Repository Guidelines

## Project Structure & Module Organization

ShopLedger is a CommonJS Node.js and Express application. `server.js` starts the app; `routes/` handles product, order, customer, and report endpoints. Reusable business logic belongs in `lib/` (pricing, tax, coupons, inventory, invoices, ledger, and storage). The browser interface is in `public/`, shop settings are in `config.js`, and `docs/architecture.svg` shows the system layout. Automated tests live in `test/`. `data/db.json` is the local operational datastore.

## Build, Test, and Development Commands

- `npm install` installs the dependencies listed in `package-lock.json`.
- `npm start` runs the app on port 3000. Set `PORT` to use another port, for example `PORT=3100 npm start` in macOS/Linux or `$env:PORT=3100; npm start` in PowerShell.
- `node --test` runs the test files using Node’s built-in test runner.

There is no build or lint command. `npm test` is a placeholder and currently exits with an error; use `node --test` instead.

## Coding Style & Naming Conventions

Follow the existing JavaScript style: two-space indentation, semicolons, single-quoted strings, and CommonJS `require`/`module.exports`. Use lowercase descriptive filenames such as `pricing.js` and `invoice.test.js`. Keep HTTP handling in `routes/` and shared calculations in focused `lib/` modules. No formatter or linter is configured.

## Testing Guidelines

Write tests with `node:test` and `node:assert`; name files `*.test.js` under `test/`. Keep fixtures self-contained and in memory. For pricing or invoice changes, cover applicable tax slabs, coupon limits, line amounts, and order totals. Run `node --test` before submitting.

## Data, Configuration & Reviews

Treat `data/db.json` as operational data: do not reset, replace, or modify it during routine development. Do not commit secrets; `config.js` contains shop settings and an admin key. No commit history is available in this checkout, so use short imperative commit subjects (for example, `Fix invoice GST calculation`). Pull requests should explain the behavior change, list checks run, note data-format impacts, and include screenshots for UI changes.
