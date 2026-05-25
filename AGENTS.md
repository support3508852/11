# AGENTS.md

## Scope
This file applies to the entire repository.

## Working rules
- Prefer small, dependency-light static web assets unless the task explicitly requires a framework.
- Keep runnable demos self-contained and avoid paid/external media dependencies.
- Document every environment check and command outcome in README.
- If network access is blocked, continue with offline fallback and clearly mark unverified online steps.

## Verification
- For UI tasks, ensure `index.html` can be opened directly in a browser without build tooling.
- Keep command examples copy-pastable and grouped by safe/read-only vs write/render actions.
