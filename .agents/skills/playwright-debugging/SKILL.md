---
name: playwright-debugging
description: Diagnose Playwright test failures and flaky behavior using reproducible runs, traces, screenshots, videos, logs, and test-data analysis.
---

# Playwright Debugging

1. Reproduce the failure with the narrowest relevant test command.
2. Read the complete error and identify the failing action/assertion.
3. Inspect trace, screenshot, video, browser console/network evidence when available.
4. Check locator ambiguity, navigation timing, overlays, async state, test isolation, shared data, and environment health.
5. Classify the failure: product defect, automation defect, test-data issue, environment/infrastructure issue, or inconclusive.
6. Fix the root cause. Do not hide failures with fixed waits, force clicks, weakened assertions, or arbitrary retries.
7. Re-run the focused test, then related tests and typecheck where practical.
8. Report evidence, root cause, changes, exact commands/results, and residual uncertainty.
