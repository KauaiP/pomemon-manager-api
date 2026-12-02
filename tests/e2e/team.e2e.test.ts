import { beforeEach, describe, expect, it } from 'vitest';
import jwt from 'jsonwebtoken';
import {
  ash,
  bearer,
  loginAsGymLeader,
  makeTestApp,
  registerAndLogin,
  TestApp,
} from '../helpers/testApp';

const misty = {
  name: 'Misty',
  email: 'misty@cerulean.com',
  city: 'Cerulean',
  password: 'staryu123',
};
const SIX = ['bulbasaur', 'charmander', 'squirtle', 'pikachu', 'eevee', 'snorlax'];

describe('E2E: time do treinador (/api/v1/me)', () => {
  let t: TestApp;
  let token: string;
  let ashId: string;

  beforeEach(async () => {
    t = makeTestApp();
    const session = await registerAndLogin(t, ash);
    token = session.accessToken;
    ashId = session.trainer.id;
  });

  const catchPokemon = (name: string, accessToken = token) =>
    t.http
      .post('/api/v1/me/team/catch')
      .set(bearer(accessToken))
      .send({ pokemonName: name });

  describe('Middleware JWT', () => {
    it('401 sem token', async () => {
      const res = await t.http
        .post('/api/v1/me/team/catch')
        .send({ pokemonName: 'pikachu' });
      expect(res.status).toBe(401);
      expect(res.body.message).toBe('Token não informado');
    });

    it('401 com esquema diferente de Bearer', async () => {
      const res = await t.http.get('/api/v1/me').set('Authorization', `Token ${token}`);
      expect(res.status).toBe(401);
    });

    it('401 com token assinado por outro segredo (forjado)', async () => {
      const forged = jwt.sign(
        { role: 'GYM_LEADER' },
        'outro-segredo-qualquer-com-32-caracteres!!',
        {
          subject: ashId,
          issuer: 'pokemon-manager-api',
        },
      );
      const res = await t.http.get('/api/v1/me').set(bearer(forged));
      expect(res.status).toBe(401);
    });

    it('401 com token expirado', async () => {
      const expired = jwt.sign({ role: 'TRAINER' }, process.env.JWT_SECRET!, {
        subject: ashId,
        issuer: 'pokemon-manager-api',
        expiresIn: -10,
      });
      const res = await t.http.get('/api/v1/me').set(bearer(expired));
      expect(res.status).toBe(401);
      expect(res.body.message).toMatch(/expirado/);
    });
  });

  describe('POST /me/team/catch', () => {
    it('201: captura para o treinador do token', async () => {
      const res = await catchPokemon('pikachu');

      expect(res.status).toBe(201);
      expect(res.body).toMatchObject({ trainerId: ashId, isActive: true });
      expect(res.body.pokemon).toMatchObject({
        id: 25,
        name: 'pikachu',
        types: ['electric'],
      });
    });

    it('201: um trainerId no body é ignorado (vale o do token)', async () => {
      const other = await registerAndLogin(t, misty);

      const res = await t.http
        .post('/api/v1/me/team/catch')
        .set(bearer(other.accessToken))
        .send({ pokemonName: 'squirtle', trainerId: ashId });

      expect(res.body.trainerId).toBe(other.trainer.id);
    });

    it('422: o 7º Pokémon é recusado (limite de 6)', async () => {
      for (const name of SIX) await catchPokemon(name).expect(201);

      const res = await catchPokemon('mewtwo');

      expect(res.status).toBe(422);
      expect(res.body.message).toMatch(/6 Pokémon/);
    });

    it('404: Pokémon que não existe na PokéAPI', async () => {
      expect((await catchPokemon('agumon')).status).toBe(404);
    });

    it('400: nome inválido ou ausente', async () => {
      expect((await catchPokemon('pi ka')).status).toBe(400);
      const res = await t.http.post('/api/v1/me/team/catch').set(bearer(token)).send({});
      expect(res.status).toBe(400);
    });
  });

  describe('Listagens', () => {
    it('GET /me/team mostra o time do treinador logado', async () => {
      await catchPokemon('pikachu');
      await catchPokemon('charmander');

      const res = await t.http.get('/api/v1/me/team').set(bearer(token));

      expect(res.status).toBe(200);
      expect(res.body).toMatchObject({ trainerId: ashId, size: 2, maxSize: 6 });
      expect(res.body.pokemons.map((c: any) => c.pokemon.name)).toEqual([
        'pikachu',
        'charmander',
      ]);
    });

    it('GET /trainers/:id/team é público', async () => {
      await catchPokemon('eevee');
      const res = await t.http.get(`/api/v1/trainers/${ashId}/team`);
      expect(res.status).toBe(200);
      expect(res.body.size).toBe(1);
    });

    it('GET /pokemons lista o catálogo, sem duplicar Pokémon capturado por dois treinadores', async () => {
      const other = await registerAndLogin(t, misty);
      await catchPokemon('pikachu');
      await catchPokemon('pikachu', other.accessToken);
      await catchPokemon('snorlax');

      const res = await t.http.get('/api/v1/pokemons');

      expect(res.status).toBe(200);
      expect(res.body.map((p: any) => p.name)).toEqual(['pikachu', 'snorlax']);
    });

    it('GET /trainers não expõe e-mail nem hash (perfil público)', async () => {
      const res = await t.http.get('/api/v1/trainers');

      expect(res.status).toBe(200);
      expect(res.body[0]).toEqual({
        id: ashId,
        name: ash.name,
        city: ash.city,
        role: 'TRAINER',
      });
    });
  });

  describe('DELETE /me/team/:captureId (soltar)', () => {
    it('204: o dono solta e a vaga é liberada', async () => {
      const { body: capture } = await catchPokemon('pikachu');

      await t.http.delete(`/api/v1/me/team/${capture.id}`).set(bearer(token)).expect(204);
      const team = await t.http.get('/api/v1/me/team').set(bearer(token));

      expect(team.body.size).toBe(0);
    });

    it('403: outro treinador não pode soltar', async () => {
      const { body: capture } = await catchPokemon('pikachu');
      const other = await registerAndLogin(t, misty);

      const res = await t.http
        .delete(`/api/v1/me/team/${capture.id}`)
        .set(bearer(other.accessToken));

      expect(res.status).toBe(403);
    });

    it('404 para captura inexistente e 400 para id inválido', async () => {
      await t.http
        .delete('/api/v1/me/team/00000000-0000-4000-8000-000000000000')
        .set(bearer(token))
        .expect(404);
      await t.http.delete('/api/v1/me/team/abc').set(bearer(token)).expect(400);
    });
  });

  describe('PATCH /trainers/:id/role (RBAC)', () => {
    it('403 para TRAINER', async () => {
      const other = await registerAndLogin(t, misty);
      const res = await t.http
        .patch(`/api/v1/trainers/${other.trainer.id}/role`)
        .set(bearer(token))
        .send({ role: 'GYM_LEADER' });
      expect(res.status).toBe(403);
    });

    it('200 para GYM_LEADER', async () => {
      const leader = await loginAsGymLeader(t);
      const res = await t.http
        .patch(`/api/v1/trainers/${ashId}/role`)
        .set(bearer(leader.accessToken))
        .send({ role: 'GYM_LEADER' });
      expect(res.status).toBe(200);
      expect(res.body.role).toBe('GYM_LEADER');
    });

    it('400 para papel inexistente', async () => {
      const leader = await loginAsGymLeader(t);
      const res = await t.http
        .patch(`/api/v1/trainers/${ashId}/role`)
        .set(bearer(leader.accessToken))
        .send({ role: 'ADMIN' });
      expect(res.status).toBe(400);
    });
  });
});
