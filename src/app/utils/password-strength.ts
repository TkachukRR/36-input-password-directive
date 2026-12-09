import { PasswordStrength } from '../enums/password-strength';

const LETTER = /\p{L}/u;
const DIGIT = /\p{N}/u;
const SYMBOL = /[^\p{L}\p{N}]/u;

/**
 * Rates a password by how many character groups it uses:
 * letters of any alphabet, digits, and everything else (symbols, spaces).
 */
export function getPasswordStrength(password: string): PasswordStrength {
  const groups = [LETTER, DIGIT, SYMBOL].filter((group) => group.test(password)).length;

  switch (groups) {
    case 1:
      return PasswordStrength.easy;
    case 2:
      return PasswordStrength.medium;
    case 3:
      return PasswordStrength.strong;
    default:
      return PasswordStrength.unregistered;
  }
}
