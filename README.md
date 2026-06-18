# Take Home Salary Calculator (India — New Tax Regime)

A small browser-based calculator to estimate in-hand salary for salaried employees in India using the new tax regime. It supports both "Calculate Take Home" (given fixed annual salary) and "Calculate Required Salary" (given desired monthly take-home).

## Files
- [index.html](index.html) — UI and markup.
- [script.js](script.js) — Core logic and event handlers (see [`TAX_SLABS`](script.js), [`calculateTax`](script.js), [`calculateSalary`](script.js), [`reverseSalary`](script.js), [`formatINR`](script.js)).
- [style.css](style.css) — Styling.
- [.gitignore](.gitignore)

## Quick Start

1. Open [index.html](index.html) in a browser.
   - Or run a simple local server from the project folder:
     - Python 3: python -m http.server 8000
     - Then visit http://localhost:8000

2. Use the top controls to switch modes:
   - "Calculate Take Home" — enter Annual Fixed Salary and click Calculate.
   - "Calculate Required Salary" — enter Desired Monthly Take Home and click Calculate.

3. View results in the panel: monthly/yearly toggle, tax, PF, and detailed breakdown.

## Advanced Settings
The "Advanced Settings" section in the UI lets you:
- Toggle employer PF inclusion.
- Set Employee PF %.
- Set Professional Tax (yearly).
- Provide monthly and annual bonuses.

To change tax slabs or rates programmatically, edit the [`TAX_SLABS`](script.js) array in [script.js](script.js).

## How it works (brief)
- Taxable income is computed from total earnings minus employee PF.
- Tax is calculated by iterating over [`TAX_SLABS`](script.js) in [`calculateTax`](script.js).
- Reverse calculation for required salary uses [`reverseSalary`](script.js) which runs [`calculateSalary`](script.js) repeatedly to converge on the needed fixed salary.

## Contributing
Small fixes and improvements are welcome. Open a PR or make changes locally and test by opening [index.html](index.html).

## License
