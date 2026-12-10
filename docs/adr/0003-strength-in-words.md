# ADR 0003: Show the strength in words, not only in colour

- Status: accepted
- Date: 2026-12-10

## Context

The bar showed the strength only by colour and the number of filled segments: red, yellow, green. A screen reader user got no feedback, and colour alone is not enough (WCAG 1.4.1). The yellow segments had a 1.07:1 contrast ratio on white, far below the 3:1 that WCAG 1.4.11 asks for graphical UI parts. Lighthouse and pa11y did not catch this, because the segments are empty `div`s without text.

## Decision

- The directive adds a `span` after the bar with a short text: "Too short: use at least 8 characters", "Weak: add digits or symbols", "Medium: use letters, digits and symbols together", "Strong". Empty input, empty text.
- The `span` is a polite `aria-live` region with a unique id; the input gets that id in `aria-describedby`, added to any id that is already there.
- Medium segments are amber `#b7791f` (3.64:1) instead of yellow. Red, green and grey already had at least 3.9:1.

## Consequences

- Screen readers announce the strength while the user types, and the text tells what to add.
- Lighthouse accessibility 1.00, pa11y passes with an empty and a typed password.
- The texts are in English and fixed in the directive; a project that needs other languages would have to make them an input.
