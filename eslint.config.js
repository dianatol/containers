import js from '@eslint/js';
import pluginJest from 'eslint-plugin-jest';

const jestRecommendedRules = pluginJest.configs.recommended.rules;

export default [
  js.configs.recommended,
  {
    plugins: {
      jest: pluginJest
    },
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'module',
      globals: {
        describe: 'readonly',
        it: 'readonly',
        beforeEach: 'readonly',
        afterEach: 'readonly',
        beforeAll: 'readonly',
        afterAll: 'readonly',
        expect: 'readonly',
        jest: 'readonly',
        test: 'readonly'
      }
    },
    rules: {
      ...jestRecommendedRules,
      'no-console': 'off',
      'no-unused-vars': 'error',
      'no-undef': 'error',
      semi: ['error', 'always'],
      quotes: ['error', 'single'],
      'comma-dangle': ['error', 'never'],
      indent: ['error', 2],
      'space-before-function-paren': ['error', 'never'],
      'prefer-const': 'error',
      'no-var': 'error'
    }
  }
];
