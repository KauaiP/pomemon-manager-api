import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const src = (dir: string) => fileURLToPath(new URL(`./src/${dir}`, import.meta.url));

export default defineConfig({
  resolve: {
    // Os mesmos atalhos do tsconfig.json
    alias: {
      '@domain': src('domain'),
      '@application': src('application'),
      '@infrastructure': src('infrastructure'),
      '@main': src('main'),
    },
  },
  test: {
    include: ['tests/**/*.test.ts'],
    // Variáveis fixas para os testes: não dependem do seu .env e não usam banco
    env: {
      NODE_ENV: 'test',
      DATABASE_URL: 'postgresql://test:test@localhost:5432/test',
      JWT_SECRET: 'segredo-so-para-testes-com-mais-de-32-caracteres',
      RATE_LIMIT_MAX: '1000',
      LOGIN_RATE_LIMIT_MAX: '5',
    },
    coverage: {
      provider: 'v8',
      include: ['src/application/**', 'src/domain/**', 'src/infrastructure/http/**'],
      reporter: ['text', 'html'],
    },
  },
});
