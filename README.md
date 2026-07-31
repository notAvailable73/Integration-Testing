# Integration Testing Calculator

A 4-page calculator web app (Home, Basic, Advanced, Custom) built for the Software Verification
and Validation Lab 06 (Integration Testing and Continuous Integration).

## Pages

- `index.html` — Home page with navigation to the other three calculators.
- `basic.html` — Add / Subtract / Multiply / Divide.
- `advanced.html` — Power and Modulo.
- `custom.html` — Shopping Bill Calculator: computes a cart subtotal, a percentage discount,
  a bulk-purchase bonus discount (every 5th item), a membership loyalty discount, and tax,
  by combining functions from both `Scripts/basic.js` and `Scripts/advanced.js`.

## Running locally

```bash
npm install
npm test              # all tests
npm run test:unit      # unit tests only
npm run test:integration  # integration + driver tests only
```

Open `index.html` directly in a browser (or serve the folder with any static file server) to use
the app.

## Testing approach

- `Tests/basic.test.js`, `Tests/advanced.test.js` — unit tests for the reused calculator modules.
- `Tests/custom.test.js` — unit tests for every function in the Shopping Bill Calculator, including
  boundary and invalid-input cases.
- `Tests/integration.test.js` — spy-based tests verifying the Custom Calculator actually invokes
  `basic.js` and `advanced.js` functions rather than reimplementing their logic.
- `Tests/driver.test.js` — a Driver that exercises `Scripts/custom.js` directly (no DOM/browser),
  standing in for the web UI to validate the module in isolation.

## CI

`.github/workflows/node.yml` runs on every push/PR: checkout, install Node, `npm ci`, then unit
tests and integration tests as separate steps. The build fails if any test fails.
