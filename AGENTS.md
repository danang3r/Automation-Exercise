# Repository Guidance for Codex

## Project purpose
This repository is a Playwright Test + TypeScript automation portfolio for the Automation Exercise demo application. It also contains two specialized Codex agents:
- `senior-qa`: requirements analysis, test design, regression scope, and automation candidate selection.
- `automation-qa`: Playwright/TypeScript implementation, debugging, review, and CI-aware maintenance.

## Working rules
1. Read the relevant existing implementation before proposing or changing code.
2. Follow the repository's existing architecture and naming conventions unless there is a concrete reason to improve them.
3. Do not rewrite working framework components just to match a preferred pattern.
4. Prefer stable user-facing locators: role, label, placeholder, and test id. Use CSS/XPath only when semantic locators are not practical.
5. Prefer web-first assertions and auto-waiting. Avoid fixed sleeps.
6. Keep tests independent, deterministic, readable, and focused on one behavior.
7. Reuse existing fixtures, Page Objects, utilities, and test-data factories. Avoid duplicate abstractions.
8. Keep test data isolated. Clean up created data when the application/API supports safe cleanup.
9. Never put credentials, tokens, cookies, personal data, or `.env` values in source code, test artifacts, screenshots, or commits.
10. Do not run destructive tests against production or an unapproved environment.
11. Do not change dependencies, Playwright configuration, CI workflows, or framework architecture without explaining the reason and impact.
12. After code changes, run the narrowest relevant checks, then `npm run typecheck` and relevant Playwright tests when feasible.
13. Report exactly what was changed, what was executed, and any tests not run. Never claim tests passed unless they were actually executed successfully.

## Current project baseline
Inspect the repository to confirm the current state. The documented architecture includes:
- TypeScript and Playwright Test.
- UI and API test suites.
- Page Object Model.
- Custom fixtures and shared utilities.
- Chromium, Firefox, WebKit, and API Playwright projects.
- HTML and Allure reporting.
- GitHub Actions CI.

Useful commands (verify package.json before using):
- `npm ci`
- `npm run typecheck`
- `npm test`
- `npx playwright test <path-or-grep>`

## Agent boundaries
- `senior-qa` designs tests; it does not implement Playwright tests.
- `automation-qa` implements only approved scenarios or explicitly requested automation work.
- The human user approves test scope and decides which candidates should be automated.
- Do not assume agents share conversation history. Pass handoff artifacts explicitly.
