import { describe, expect, it } from 'vitest';
import spec from '../../src/main/config/swagger-output.json';

type Operation = { requestBody?: unknown; security?: unknown; responses?: object };
const operations = Object.entries(
  spec.paths as Record<string, Record<string, Operation>>,
).flatMap(([path, ops]) =>
  Object.entries(ops).map(([method, op]) => ({ method, path, op })),
);

// Protege a documentação: um Swagger errado quebra o "Try it out" (aconteceu uma vez)
describe('Documentação Swagger', () => {
  it('documenta todas as rotas da API', () => {
    expect(operations).toHaveLength(19);
  });

  it.each(operations.filter((o) => o.method === 'get' || o.method === 'delete'))(
    '$method $path não pede corpo na requisição',
    ({ op }) => {
      expect(op.requestBody).toBeUndefined();
    },
  );

  it.each([
    ['get', '/api/v1/me/'],
    ['post', '/api/v1/me/team/catch'],
    ['delete', '/api/v1/me/team/{captureId}'],
    ['patch', '/api/v1/trainers/{id}/role'],
  ])('%s %s aparece com cadeado (exige token)', (method, path) => {
    const op = operations.find((o) => o.method === method && o.path === path);
    expect(op?.op.security).toEqual([{ bearerAuth: [] }]);
  });

  it('usa URL relativa, para funcionar no localhost e em produção', () => {
    expect(spec.servers).toEqual([{ url: '/', description: 'Servidor atual' }]);
  });
});
