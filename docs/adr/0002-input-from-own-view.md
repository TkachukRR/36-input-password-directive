# ADR 0002: Take the input from the directive's own view

- Status: accepted
- Date: 2026-12-09

## Context

`*appPasswordStatusbar` is a structural directive: it renders its template and adds a status bar next to the input. It found the input with `renderer.selectRootElement('input[type="password"]', …)`, which searches the whole document. With two password inputs on one page (password and "repeat password"), both directives listened to the first input, and the second bar never changed.

## Decision

After `createEmbeddedView()`, the directive looks for the password input only in the view's own `rootNodes` (the node itself or a descendant).

## Consequences

- Every input gets its own bar, and typing updates only that bar.
- `password-statusbar.multiple.spec.ts` renders two inputs; with the old lookup it fails.
- If the template has no password input, the directive renders the template and adds nothing.
