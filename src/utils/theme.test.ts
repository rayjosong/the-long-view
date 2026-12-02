import test from 'node:test';
import assert from 'node:assert/strict';
import {
  THEME_STORAGE_KEY,
  parseStoredTheme,
  resolveInitialTheme,
} from './theme.ts';

test('parseStoredTheme accepts only explicit light or dark values', () => {
  assert.equal(THEME_STORAGE_KEY, 'theme');
  assert.equal(parseStoredTheme('light'), 'light');
  assert.equal(parseStoredTheme('dark'), 'dark');
  assert.equal(parseStoredTheme(null), null);
  assert.equal(parseStoredTheme(''), null);
  assert.equal(parseStoredTheme('system'), null);
  assert.equal(parseStoredTheme('DARK'), null);
});

test('resolveInitialTheme follows prefers-color-scheme on first visit and honors manual override', () => {
  // First visit (nothing stored): follows device setting
  assert.equal(resolveInitialTheme(null, false), 'light');
  assert.equal(resolveInitialTheme(null, true), 'dark');

  // Invalid stored value: safely falls back to device setting
  assert.equal(resolveInitialTheme('invalid', true), 'dark');
  assert.equal(resolveInitialTheme('invalid', false), 'light');

  // Manual choice always wins over device preference
  assert.equal(resolveInitialTheme('light', true), 'light');
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme('dark', true), 'dark');
  assert.equal(resolveInitialTheme('light', false), 'light');
});
