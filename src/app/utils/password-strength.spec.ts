import { PasswordStrength } from '../enums/password-strength';
import { getPasswordStrength } from './password-strength';

describe('getPasswordStrength', () => {
  const cases: [string, PasswordStrength][] = [
    ['abcdefgh', PasswordStrength.easy],
    ['абвгдеєж', PasswordStrength.easy],
    ['zażółćgęśl', PasswordStrength.easy],
    ['12345678', PasswordStrength.easy],
    ['!@#$%^&*', PasswordStrength.easy],
    ['abcd1234', PasswordStrength.medium],
    ['Їжак2024', PasswordStrength.medium],
    ['hello world', PasswordStrength.medium],
    ['1234!@#$', PasswordStrength.medium],
    ['abc123!@', PasswordStrength.strong],
    ['Zażółć123!', PasswordStrength.strong],
    ['Їжак2024!!', PasswordStrength.strong],
    ['my "pass" 42', PasswordStrength.strong],
  ];

  cases.forEach(([password, expected]) => {
    it(`rates "${password}" as ${expected}`, () => {
      expect(getPasswordStrength(password)).toBe(expected);
    });
  });

  it('returns unregistered for an empty string', () => {
    expect(getPasswordStrength('')).toBe(PasswordStrength.unregistered);
  });
});
