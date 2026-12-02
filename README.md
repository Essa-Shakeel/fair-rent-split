# Fair Rent Split

Split rent fairly between roommates by income, room size, or a blend. Sums to the cent.

**Live demo: [essa-shakeel.github.io/fair-rent-split/](https://essa-shakeel.github.io/fair-rent-split/)**

[![Fair Rent Split screenshot](assets/preview.png)](https://essa-shakeel.github.io/fair-rent-split/)

[![tests](https://github.com/Essa-Shakeel/fair-rent-split/actions/workflows/test.yml/badge.svg)](https://github.com/Essa-Shakeel/fair-rent-split/actions/workflows/test.yml) ![license: MIT](https://img.shields.io/badge/license-MIT-blue) ![dependencies: 0](https://img.shields.io/badge/dependencies-0-brightgreen)

Tool #30 of **[Finance 100](https://github.com/Essa-Shakeel/finance-100)**: 100 free, open-source money tools by [Essa Shakeel](https://www.essashakeel.com). Category: Housing & Real Estate.

## Features

- Splits rent and utilities equally, by income, by room size, or by a blend of the two
- Common area share of the bill, split equally among housemates
- Private bath bonus that raises that room's weight
- Largest-remainder rounding so every share is in cents and the shares add up to the bill
- Donut chart and table of each person's monthly share

## How it works

Each person gets a fraction of the bill: equal `1 / people`, by income `income / total income`, or by room `(1 - common) x room weight / total weight + common / people`. A blend averages the income and room fractions. Shares are rounded to cents with the largest-remainder method, so they sum to the bill exactly.

The full method, assumptions and limits are on the page under **How it works**.

## Run it locally

No build step and no dependencies. It is plain HTML, CSS and JavaScript modules.

```bash
git clone https://github.com/Essa-Shakeel/fair-rent-split.git
cd fair-rent-split
npx serve .            # or: python -m http.server 8000
```

Then open the URL it prints. Browsers block JavaScript modules on `file://`, so you need a local server rather than double-clicking `index.html`.

## Tests

```bash
node --test "test/*.test.mjs"
```

All the math lives in `js/calc.js` as pure functions with unit tests in `test/`. `js/app.js` connects them to the page, and GitHub Actions runs the tests on every push.

```
index.html        page and inputs
js/calc.js        the finance math (pure, tested)
js/app.js         UI wiring
js/fin.js         shared finance helpers (PMT, NPV, IRR, ...)
js/ui.js          formatting, forms, CSV, local storage
js/chart.js       tiny canvas charts, no libraries
test/             node:test unit tests
```

## Privacy

Everything runs in your browser. No accounts, no tracking, no server: nothing you type leaves your device.

## Disclaimer

This is an educational tool, not financial, tax, legal or investment advice. Check the results against official sources or a qualified professional before you make decisions. Government rates and limits change. They are editable in the tool, so verify them for the current year.

## Contributing

Issues and pull requests are welcome. Keep the zero-dependency approach and add a test for any change to `js/calc.js`.

## License

[MIT](LICENSE) © 2026 [Essa Shakeel](https://www.essashakeel.com)
