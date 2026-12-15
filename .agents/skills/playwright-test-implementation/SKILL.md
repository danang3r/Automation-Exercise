---
name: playwright-test-implementation
description: Implement approved manual test cases as maintainable Playwright Test automation in this TypeScript repository. Use when adding or updating UI/API automated tests from a QA handoff.
---

# Playwright Test Implementation

1. Read root `AGENTS.md` and the approved QA handoff.
2. Inspect nearby tests, Page Objects, fixtures, utilities, `package.json`, and `playwright.config.ts`.
3. Map each test to its Test Case ID and expected result.
4. Select API, UI, or combined coverage based on the behavior being verified.
5. Reuse existing project patterns; do not introduce parallel architecture.
6. Prefer semantic Playwright locators and web-first assertions.
7. Avoid fixed sleeps, brittle selectors, arbitrary retries, and force actions.
8. Keep tests independent and test data isolated.
9. Implement only approved scenarios. Flag unclear expected results rather than inventing them.
10. Run focused tests and `npm run typecheck`; run broader tests when practical.
11. Report implemented IDs, changed files, commands/results, and limitations.
