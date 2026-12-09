# Password Strength Directive

`*appPasswordStatusbar` is a custom structural directive for Angular 17. It adds a three-segment strength bar under a password input and updates it as the user types.

**Live demo:** https://tkachukrr.github.io/password-strength-directive/

## Features

- **Drop-in structural directive.** Put `*appPasswordStatusbar` on any `<input type="password">`. The directive wraps the input and adds the status bar next to it.
- **Live strength check.** The bar updates on every `input` event.
- **Strength rules:**

  | Input | Status bar |
  |---|---|
  | Empty | All segments grey |
  | Shorter than 8 characters | All segments red |
  | Only letters, only digits or only symbols | 1 segment red (easy) |
  | Any two of letters, digits, symbols | 2 segments yellow (medium) |
  | Letters + digits + symbols | All 3 segments green (strong) |

- **Letters of any alphabet** count as letters (Latin, Ukrainian, Polish and others), and spaces count as symbols.
- **DOM work through `Renderer2`**, with dependencies injected via `inject()`, as a standalone directive.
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
| [Angular](https://angular.dev) (standalone components, Reactive Forms) | 17.0 |
| [TypeScript](https://www.typescriptlang.org) | 5.2 |
| [RxJS](https://rxjs.dev) | 7.8 |
| Karma + Jasmine (unit tests) | 6.4 / 5.1 |

## Getting started

```bash
npm install
npm start        # ng serve --open, runs on http://localhost:4200/
npm run build    # build into dist/
npm test         # unit tests (Karma)
```

## Project structure

```
src/app/
├── directives/password-statusbar.directive.ts      # the directive
├── directives/*.spec.ts                           # directive tests
├── components/input-password/                      # demo component
├── utils/password-strength.ts                      # strength rules (+ unit tests)
└── enums/                                          # InputStatus, PasswordStrength
```

## License

[MIT](LICENSE)
