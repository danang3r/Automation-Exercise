---
name: automation-candidate-analysis
description: Evaluate manual test scenarios and recommend which should be automated, at which layer, and with what prerequisites.
---

# Automation Candidate Analysis

Classify each scenario as Recommended, Potential, or Not recommended.

Evaluate business criticality, execution frequency, regression value, repeatability, deterministic expected results, data availability, environment dependencies, UI/API suitability, maintenance cost, and framework fit.

For each candidate include Test Case ID, scenario, recommendation, rationale, suggested layer (API/UI/combined), preconditions, test data, dependencies, and blockers.

Do not implement tests. Identify manual-only scenarios and explain why. Require human approval before automation work.
