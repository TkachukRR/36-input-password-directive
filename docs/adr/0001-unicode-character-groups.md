# ADR 0001: Count Unicode character groups

- Status: accepted
- Date: 2026-12-09

## Context

The strength was decided by seven regular expressions that listed the allowed characters: `a-zA-Z`, `а-яА-Я`, digits and a set of symbols. Any character outside these lists made the password `unregistered`, and the bar stayed grey. Polish letters (ą, ż, ł…), the Ukrainian і, ї, є, ґ, spaces and quotes all fell outside, so `Zażółć123!` and `Їжак2024!!` got no rating at all.

## Decision

One pure function, `getPasswordStrength()` in `utils/password-strength.ts`, counts how many of three groups a password uses:

- letters of any alphabet: `\p{L}`;
- digits: `\p{N}`;
- everything else (symbols, spaces): `[^\p{L}\p{N}]`.

1 group is easy, 2 is medium, 3 is strong. The length check (empty, shorter than 8) stays in the directive.

## Consequences

- Any alphabet works without listing it; 14 unit tests cover Latin, Ukrainian and Polish passwords.
- The rules fit in one short function that can be tested without the DOM.
- A password made of 8 identical letters is still "easy", not rejected: the function measures variety, not entropy.
