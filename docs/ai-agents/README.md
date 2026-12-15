# QA Agents Portfolio

This repository contains two project-scoped Codex custom agents:

| Agent | Responsibility | Does not do |
|---|---|---|
| Senior QA | Jira/requirements analysis, risk-based test design, regression scope, automation candidate selection | Implement Playwright tests |
| Automation QA | Playwright + TypeScript implementation, debugging, review, CI-aware maintenance | Invent requirements or choose unapproved scope |

## Architecture

- `.codex/agents/*.toml` — custom agent definitions.
- `AGENTS.md` — shared repository rules and framework context.
- `.agents/skills/*/SKILL.md` — reusable workflows loaded when relevant.
- `outputs/qa-results/` — generated task artifacts; review and sanitize before committing examples to the public portfolio.

## Workflow

1. Senior QA analyzes a Jira ticket or supplied requirements.
2. Senior QA creates test cases, regression scope, and `automation-candidates.md`.
3. The human reviews and approves selected scenarios.
4. Automation QA reads the approved handoff and inspects the current framework.
5. Automation QA implements the selected tests, runs checks, and reports results.

Agents do not share conversation history automatically. Pass the handoff file or its contents explicitly.

## Enable in Codex

1. Open this repository as a trusted project in Codex.
2. Ensure `.codex/agents/senior-qa.toml` and `.codex/agents/automation-qa.toml` are present.
3. Restart/reload the Codex project if the agents do not appear immediately.
4. Select the appropriate agent from the Codex agent picker.

Project-scoped agents are defined under `.codex/agents/`. Their configuration inherits the parent session's permissions and MCP connections. Configure Atlassian MCP in the parent Codex session; do not store OAuth tokens or API credentials in this repository.

## Example prompts

### Senior QA
- `Analyze Jira WEB-245. Identify ambiguities, risks, and missing acceptance criteria.`
- `Generate risk-based test cases for the approved requirements in this file.`
- `Review these test cases for coverage gaps and redundancy.`
- `Create automation-candidates.md for the test cases in this folder.`

### Automation QA
- `Inspect the framework and implement the approved scenarios in automation-candidates.md.`
- `Review the changed Playwright tests for locator quality, isolation, and flakiness.`
- `Debug the failing test. Inspect trace evidence and identify the root cause.`

## Portfolio guidance

For public portfolio examples:
- Use synthetic Jira tickets and fictional business data.
- Remove company names, customer data, internal URLs, credentials, and screenshots containing personal information.
- Include a sanitized example handoff and a corresponding implemented test with traceability.
- Clearly label demo-project examples; do not imply they came from a commercial client.
