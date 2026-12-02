import { describe, expect, it } from 'vitest';
import { makeTestApp } from '../helpers/testApp';

describe('E2E: aplicação', () => {
  const t = makeTestApp();

  it('GET /health responde 200', async () => {
    const res = await t.http.get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('Helmet, CORS e rate limiter colocam os cabeçalhos de segurança', async () => {
    const res = await t.http.get('/api/v1/pokemons');

    expect(res.headers['content-security-policy']).toBeDefined();
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['strict-transport-security']).toBeDefined();
    expect(res.headers['x-powered-by']).toBeUndefined();
    expect(res.headers['access-control-allow-origin']).toBe('*');
    expect(res.headers['ratelimit']).toBeDefined();
  });

  it('GET /api/v1/pokedex/search consulta a PokéAPI sem salvar no catálogo', async () => {
    const res = await t.http.get('/api/v1/pokedex/search?name=Pikachu');
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(25);
    expect((await t.http.get('/api/v1/pokemons')).body).toEqual([]);
  });

  it('413 para body maior que 10kb', async () => {
    const res = await t.http
      .post('/api/v1/auth/register')
      .send({ name: 'x'.repeat(20_000) });
    expect(res.status).toBe(413);
  });

  it('Swagger responde em /api/docs', async () => {
    const res = await t.http.get('/api/docs/');
    expect(res.status).toBe(200);
    expect(res.text).toContain('swagger-ui');
  });
});
