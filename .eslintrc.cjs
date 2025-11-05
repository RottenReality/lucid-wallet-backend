module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint', 'prettier'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:prettier/recommended',
  ],
  rules: {
    // Reglas específicas para tu proyecto (ejemplo: forzar punto y coma)
    'semi': ['error', 'always'],
    'prettier/prettier': 'error',
    '@typescript-eslint/no-explicit-any': 'on',
    '@typescript-eslint/explicit-module-boundary-types': 'off',
  },
  ignorePatterns: ['node_modules/', 'dist/'],
};