---
name: playwright-code-review
description: Review Playwright TypeScript tests, Page Objects, fixtures, and utilities for correctness, reliability, maintainability, and CI readiness.
---

# Playwright Code Review

Review the change against these dimensions:

- Correctness against requirements and expected results.
- Test intent and assertion strength.
- Semantic, resilient locators.
- Auto-waiting and synchronization; flag fixed sleeps.
- Test isolation, parallel safety, and data cleanup.
- Fixture and Page Object design.
- TypeScript safety and unnecessary abstractions.
- API response and side-effect validation.
- Cross-browser and CI compatibility.
- Secret and personal-data exposure.

Prioritize findings by impact. Include file/line references where available. Separate confirmed defects from suggestions. Do not rewrite code unless asked.
