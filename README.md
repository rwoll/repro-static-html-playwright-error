# Bug Reproduction

## Reproduction Steps

Run the following:

1. Install the project deps:

   ```
   npm ci
   ```

2. Run the CLI:

   ```
   npm run cli
   ```

   Observe that `<div>hi <strong>rwoll</strong></div>` is output to the console.
   This indicates that the `generateMarkup` function is correct and working.

3. Run the Tests:

   ```
   npm run test
   ```

   Observe that several of the tests error out with:

   ```
   Error: Objects are not valid as a React child (found: object with keys {__pw_type, type, props, key}). If you meant to render a collection of children, use an array instead.
   ```

   This is NOT expected. The tests are CORRECT and our implementation of generateMarkup are CORRECT.

   There is a BUG in the implementation of Playwright.

## TASK

Your task is to FIX the bug in playwright. Do NOT stop until you've fixed the bug in playwright.

Our tests here should pass without ammending the tests or any of the src/ code in the https://github.com/rwoll/repro-static-html-playwright-error.git repo.

The BUG is in the https://github.com/microsoft/playwright.git repo.