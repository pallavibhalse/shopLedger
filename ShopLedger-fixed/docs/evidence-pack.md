# ShopLedger Evidence Pack

**Prepared:** 2026-12-05  
**Scope:** Invoice GST, coupon, and total reconciliation fix.  
**Runtime:** Node.js v24.21.0

## Summary

Invoice calculations now use checkout pricing figures and line breakdowns. This aligns invoice subtotal, capped coupon discount, taxable amounts, GST split, line GST, and total with the values used at checkout.

## Evidence Index

| Evidence | Location or result | Supports |
| --- | --- | --- |
| Invoice calculation change | `lib/invoice.js` | Invoice uses checkout totals and per-line tax values |
| In-memory regression fixtures | `test/invoice.test.js` | Orders modeled on #1001, #1002, #1004, and #1008; mixed GST slabs, SAVE10, ₹150 cap, and checkout parity |
| Test run | `node --test` | 5 tests passed, 0 failed on Node.js v24.21.0 |
| Isolated app check | Temporary copy, port 3191, `GET /orders/1004/invoice` | Invoice HTML showed GST ₹104.50, discount ₹150.00, total ₹2,194.50, and no reconciliation banner |
| Data integrity | SHA-256 checks before and after verification | Original `data/db.json`: `5EB8A81A552CA87E4D0A1A5C78AE0312AF93E45CB70F490470A761460C141B09`; `package-lock.json`: `23672FAB87C48F3B17F8668321CCECADF1DF91B74D2C7E68C702F9DE97BA18E8` |

## Checks Performed

- Ran `node --test` in the project and in a fresh copy after installing its dependencies; both runs passed all five tests.
- Started the copied app on port 3191 and requested the #1004 invoice. The displayed values matched the billed total; the reconciliation notice was absent.
- Stopped the temporary server, confirmed port 3191 had no listener, and removed the temporary copy.
- Compared the original database and lockfile SHA-256 values before and after verification; both were unchanged.

## Evidence Limits and Handling

The tests use in-memory fixtures. The app check was a single invoice GET in an isolated copy; it does not cover the full checkout, payment, inventory, or settlement workflows. This pack excludes customer records and credential values. `data/db.json` is operational data and should not be attached to shared reports.
