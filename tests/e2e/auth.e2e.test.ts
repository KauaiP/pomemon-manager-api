import { beforeEach, describe, expect, it } from 'vitest';
import { ash, makeTestApp, registerAndLogin, TestApp, bearer } from '../helpers/testApp';

describe('E2E: /api/v1/auth', () => {
  let t: TestApp;

  beforeEach(() => {
    t = makeTestApp();
  });

  describe('POST /auth/register', () => {
    it('201: cadastra e devolve o treinador sem senha nem hash', async () => {
      const res = await t.http.post('/api/v1/auth/register').send(ash);

      expect(res.status).toBe(201);
      expect(res.body).toMatchObject({
        name: ash.name,
        email: ash.email,
        role: 'TRAINER',
      });
      expect(res.body).not.toHaveProperty('password');
      expect(res.body).not.toHaveProperty('passwordHash');
      expect(res.text).not.toContain('$2');
    });

    it('201: mandar "role" no body não promove ninguém', async () => {
      const res = await t.http
        .post('/api/v1/auth/register')
        .send({ ...ash, role: 'GYM_LEADER' });

      expect(res.status).toBe(201);
      expect(res.body.role).toBe('TRAINER');
    });

    it('409: e-mail já cadastrado', async () => {
      await t.http.post('/api/v1/auth/register').send(ash).expect(201);
      const res = await t.http.post('/api/v1/auth/register').send(ash);

      expect(res.status).toBe(409);
    });

    it.each([
      ['senha sem número', { ...ash, password: 'senhafraca' }],
      ['senha curta', { ...ash, password: 'a1' }],
      ['e-mail inválido', { ...ash, email: 'nao-eh-email' }],
      ['sem nome', { ...ash, name: '' }],
    ])('400: %s', async (_case, body) => {
      const res = await t.http.post('/api/v1/auth/register').send(body);

      expect(res.status).toBe(400);
      expect(res.body.message).toMatch(/Dados inválidos/);
    });

    it('400: JSON mal formatado', async () => {
      const res = await t.http
        .post('/api/v1/auth/register')
        .set('Content-Type', 'application/json')
        .send('{"name":');

      expect(res.status).toBe(400);
    });
  });

  describe('POST /auth/login', () => {
    beforeEach(async () => {
      await t.http.post('/api/v1/auth/register').send(ash).expect(201);
    });

    it('200: devolve access token (JWT Bearer) e refresh token', async () => {
      const res = await t.http
        .post('/api/v1/auth/login')
        .send({ email: ash.email, password: ash.password });

      expect(res.status).toBe(200);
      expect(res.body).toMatchObject({ tokenType: 'Bearer', expiresIn: 900 });
      expect(res.body.accessToken.split('.')).toHaveLength(3); // formato JWT
      expect(res.body.refreshToken).toEqual(expect.any(String));
      expect(res.body.trainer).not.toHaveProperty('passwordHash');
    });

    it('200: e-mail com maiúsculas e espaços também entra', async () => {
      const res = await t.http
        .post('/api/v1/auth/login')
        .send({ email: '  ASH@Pallet.com ', password: ash.password });

      expect(res.status).toBe(200);
    });

    it('401: senha errada e e-mail inexistente dão a mesma mensagem', async () => {
      const wrong = await t.http
        .post('/api/v1/auth/login')
        .send({ email: ash.email, password: 'errada123' });
      const unknown = await t.http
        .post('/api/v1/auth/login')
        .send({ email: 'ninguem@x.com', password: 'errada123' });

      expect(wrong.status).toBe(401);
      expect(unknown.status).toBe(401);
      expect(wrong.body.message).toBe(unknown.body.message);
    });

    it('429: depois de 5 senhas erradas bloqueia, mesmo com a senha certa (brute force)', async () => {
      const statuses = [];
      for (let i = 0; i < 6; i++) {
        const res = await t.http
          .post('/api/v1/auth/login')
          .send({ email: ash.email, password: `chute${i}` });
        statuses.push(res.status);
      }
      const correct = await t.http
        .post('/api/v1/auth/login')
        .send({ email: ash.email, password: ash.password });

      expect(statuses).toEqual([401, 401, 401, 401, 401, 429]);
      expect(correct.status).toBe(429);
    });

    it('logins certos não gastam o limite de tentativas', async () => {
      for (let i = 0; i < 8; i++) {
        await t.http
          .post('/api/v1/auth/login')
          .send({ email: ash.email, password: ash.password })
          .expect(200);
      }
    });
  });

  describe('POST /auth/refresh e /auth/logout', () => {
    it('refresh devolve um par novo; o token antigo não vale mais', async () => {
      const session = await registerAndLogin(t);

      const renewed = await t.http
        .post('/api/v1/auth/refresh')
        .send({ refreshToken: session.refreshToken });
      const reused = await t.http
        .post('/api/v1/auth/refresh')
        .send({ refreshToken: session.refreshToken });

      expect(renewed.status).toBe(200);
      await t.http.get('/api/v1/me').set(bearer(renewed.body.accessToken)).expect(200);
      expect(reused.status).toBe(401);
    });

    it('depois do logout o refresh token deixa de funcionar', async () => {
      const session = await registerAndLogin(t);

      await t.http
        .post('/api/v1/auth/logout')
        .send({ refreshToken: session.refreshToken })
        .expect(204);
      const res = await t.http
        .post('/api/v1/auth/refresh')
        .send({ refreshToken: session.refreshToken });

      expect(res.status).toBe(401);
    });
  });
});
