# GitHub Copilot instructions

`AGENTS.md` is the source of truth; read it before any work.

## Your role

- Claude Code is the primary agent. You are a secondary tool: inline completions and chat for the owner, and read-only review of a branch, a PR or the whole code base when asked.
- Do not implement your own review suggestions unless asked.
- Free plan only. If a limit is reached, stop and say so.

## Project

- A demo of one Angular structural directive, `*appPasswordStatusbar`, that adds a three-segment strength bar under a password input.
- Angular 22, TypeScript strict, standalone components, zoneless change detection, OnPush (the Angular 22 default), `inject()`, Reactive Forms, Vitest.
- Strength rules live in `src/app/utils/password-strength.ts`: letters of any alphabet (`\p{L}`), digits (`\p{N}`) and everything else count as three groups.

## Review checklist

Report each miss as a finding with file, line, severity (high, medium, low) and a one-line fix:

- Bugs and edge cases in the directive and the strength rules (empty input, short input, Unicode letters, several inputs on one page).
- Tests added or updated for changed behavior.
- No zone.js, no `NgModule`, no constructor injection, no inline templates or styles in components.
- Accessibility: the input keeps its `<label>`, keyboard use works.
- README matches the code (rules table, commands, versions).
- No new dependency without the owner's approval; no secrets.

## Checks

Run what applies and report the exact results; never claim a command passed if you did not run it:

`npm run lint` · `npm run format:check` · `npm test -- --watch=false` · `npm run build`
