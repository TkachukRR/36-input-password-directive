# Password Strength Directive

`*appPasswordStatusbar` is a custom structural directive for Angular 22. It adds a three-segment strength bar under a password input and updates it as the user types.

**Live demo:** https://tkachukrr.github.io/password-strength-directive/

## Features

- **Drop-in structural directive.** Put `*appPasswordStatusbar` on any `<input type="password">`. The directive wraps the input and adds the status bar next to it.
- **Live strength check.** The bar updates on every `input` event.
- **Strength in words.** A text under the bar says what the bar shows and what to add ("Too short: use at least 8 characters", "Weak: add digits or symbols", "Medium: use letters, digits and symbols together", "Strong"). It is a polite `aria-live` region linked to the input with `aria-describedby`, so screen readers announce it and the strength does not depend on colour alone.
- **Strength rules:**

  | Input | Status bar |
  |---|---|
  | Empty | All segments grey |
  | Shorter than 8 characters | All segments red |
  | Only letters, only digits or only symbols | 1 segment red (easy) |
  | Any two of letters, digits, symbols | 2 segments amber (medium) |
  | Letters + digits + symbols | All 3 segments green (strong) |

- **Letters of any alphabet** count as letters (Latin, Ukrainian, Polish and others), and spaces count as symbols.
- **DOM work through `Renderer2`**, with dependencies injected via `inject()`, as a standalone directive.
- **Zoneless.** The app runs without zone.js, with OnPush change detection (the Angular 22 default).
- **Works with Reactive Forms.** The demo binds the input to a `FormControl`.
- **Several inputs on one page.** Each input gets its own status bar, and typing updates only that bar.

## Usage

```html
<label for="password">Password:
  <input id="password" type="password" [formControl]="inputPassword" *appPasswordStatusbar>
</label>
```

## Tech stack

| Library | Version |
|---|---|
| [Angular](https://angular.dev) (standalone, zoneless, Reactive Forms) | 22.3 |
| [TypeScript](https://www.typescriptlang.org) | 6.0 |
| [Vitest](https://vitest.dev) (unit tests through `ng test`, jsdom) | 5.1 |
| ESLint (flat config, angular-eslint) + Prettier | 10 / 3 |
| Lighthouse CI + pa11y-ci (WCAG 2.2 AA) | |

## Getting started

Node version is in `.nvmrc`.

```bash
npm ci
npm start              # ng serve --open, runs on http://localhost:4200/
npm run build          # build into dist/
npm test               # unit tests (Vitest), watch mode
npm test -- --watch=false --coverage
npm run lint           # ESLint
npm run format:check   # Prettier
npm run audit:lighthouse   # Lighthouse CI on the production build
npm run audit:a11y         # pa11y; serve the build on :8080 first
```

## Quality checks

- **CI** (`.github/workflows/ci.yml`) runs on every PR and push to `master`: gitleaks secret scan, commitlint, ESLint, Prettier, Vitest with a coverage gate over every file in `src/app` (90% statements, functions and lines, 85% branches), and the production build.
- **Quality audits** (`.github/workflows/quality.yml`) run on PRs: Lighthouse (3 runs; accessibility and best practices at least 0.9) and pa11y (WCAG 2.2 AA with axe and HTML_CodeSniffer, empty and typed password).
- **Git hooks** (husky): lint-staged formats and lints staged files on commit; commitlint checks the commit message (Conventional Commits).
- **Dependabot** opens grouped monthly updates for npm packages and GitHub Actions.
- **Independent reviews** by Kilo Code and GitHub Copilot: `scripts/agents/agent-audit.sh <kilo|copilot> <pr-number|master>`, see [scripts/agents/README.md](scripts/agents/README.md). Rules for coding agents are in [AGENTS.md](AGENTS.md).
- **Deploy** (`.github/workflows/deploy.yml`): every push to `master` publishes the demo to GitHub Pages.

## Project structure

```
src/app/
├── directives/password-statusbar.directive.ts      # the directive
├── directives/*.spec.ts                           # directive tests
├── components/input-password/                      # demo component (+ tests)
├── utils/password-strength.ts                      # strength rules (+ unit tests)
└── enums/                                          # InputStatus, PasswordStrength
```

## License

[MIT](LICENSE)
