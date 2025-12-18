// @ts-check
import eslint from '@eslint/js';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  // 1) Ignore build + config files
  {
    ignores: ['dist/**', 'node_modules/**', 'eslint.config.mjs'],
  },

  // 2) Base JS recommended rules
  eslint.configs.recommended,

  // 3) TypeScript recommended (type-checked)
  ...tseslint.configs.recommendedTypeChecked,

  // 4) Prettier integration (plugin + rules)
  eslintPluginPrettierRecommended,

  // 5) Language / environment options
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      sourceType: 'commonjs', // Nest uses CommonJS by default
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  // 6) Your custom rules
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-floating-promises': 'warn',
      '@typescript-eslint/no-unsafe-argument': 'warn',
      'prettier/prettier': ['error', { endOfLine: 'auto' }],
    },
  },
);
