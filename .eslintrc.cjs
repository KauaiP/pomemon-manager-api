/* Linter: procura erros e más práticas no código TypeScript.
   O eslint-config-prettier desliga as regras de formatação (quem cuida disso é o Prettier). */
module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  parserOptions: { ecmaVersion: 2022, sourceType: 'module' },
  plugins: ['@typescript-eslint'],
  extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended', 'prettier'],
  env: { node: true, es2022: true },
  rules: {
    // Parâmetros começados com _ são de propósito não usados (ex.: _req, _next)
    '@typescript-eslint/no-unused-vars': [
      'error',
      { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
    ],
    // O express.d.ts precisa de "namespace" para estender o Request do Express
    '@typescript-eslint/no-namespace': ['error', { allowDeclarations: true }],
  },
  overrides: [
    {
      files: ['tests/**/*.ts'],
      rules: { '@typescript-eslint/no-explicit-any': 'off' },
    },
  ],
};
