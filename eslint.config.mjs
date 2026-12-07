// Flat ESLint config for the whole monorepo: TypeScript-aware recommended rules plus the
// React hooks rules, which catch the bugs type-checking can't (stale closures, conditional hooks).
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

export default tseslint.config(
  { ignores: ['**/dist/**', '**/node_modules/**', '**/coverage/**', 'apps/docs/src/generated/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    plugins: { 'react-hooks': reactHooks },
    languageOptions: { globals: { ...globals.browser } },
    rules: {
      ...reactHooks.configs.recommended.rules,
      // Non-breaking spaces inside regexes are deliberate (text cleanup in Folio).
      'no-irregular-whitespace': ['error', { skipRegExps: true }],
      // `any` is allowed, but flagged, for third-party JSON read defensively.
      '@typescript-eslint/no-explicit-any': 'warn'
    }
  },
  {
    // Build scripts run in Node.
    files: ['**/*.{js,mjs,cjs}'],
    languageOptions: { globals: { ...globals.node } }
  }
);
