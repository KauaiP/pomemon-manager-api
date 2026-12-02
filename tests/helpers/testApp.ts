import request from 'supertest';
import { createApp } from '@main/app';
import { makeInMemoryContainer } from '@main/containers/inMemoryContainer';

// Sobe a API de verdade (mesmas rotas, middlewares e validações da produção),
// só que com repositórios em memória e PokéAPI falsa. Sem banco, sem porta aberta.
export function makeTestApp() {
  const container = makeInMemoryContainer();
  const app = createApp(container);
  return { app, container, http: request(app) };
}

export type TestApp = ReturnType<typeof makeTestApp>;

export const ash = {
  name: 'Ash Ketchum',
  email: 'ash@pallet.com',
  city: 'Pallet Town',
  password: 'pikachu123',
};

/** Cadastra e faz login. Devolve o accessToken, o refreshToken e o treinador. */
export async function registerAndLogin(t: TestApp, data = ash) {
  await t.http.post('/api/v1/auth/register').send(data).expect(201);
  const res = await t.http
    .post('/api/v1/auth/login')
    .send({ email: data.email, password: data.password })
    .expect(200);
  return res.body as {
    accessToken: string;
    refreshToken: string;
    trainer: { id: string; role: string };
  };
}

/** Cria um GYM_LEADER (como o seed faz) e devolve o token dele. */
export async function loginAsGymLeader(t: TestApp) {
  const brock = {
    name: 'Brock',
    email: 'brock@pewter.com',
    city: 'Pewter',
    password: 'pedra12345',
  };
  const session = await registerAndLogin(t, brock);
  await t.container.trainerRepository.updateRole(session.trainer.id, 'GYM_LEADER');
  // Novo login: o papel vai dentro do token
  const res = await t.http
    .post('/api/v1/auth/login')
    .send({ email: brock.email, password: brock.password })
    .expect(200);
  return res.body as { accessToken: string; trainer: { id: string } };
}

export const bearer = (token: string) => ({ Authorization: `Bearer ${token}` });
