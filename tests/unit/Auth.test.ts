import { beforeEach, describe, expect, it } from 'vitest';
import { AuthTokenService } from '@application/services/AuthTokenService';
import { LoginUseCase } from '@application/use-cases/auth/Login';
import { RefreshSessionUseCase } from '@application/use-cases/auth/RefreshSession';
import { RegisterTrainerUseCase } from '@application/use-cases/auth/RegisterTrainer';
import { ConflictError } from '@domain/errors/ConflictError';
import { UnauthorizedError } from '@domain/errors/UnauthorizedError';
import {
  InMemoryContainer,
  makeInMemoryContainer,
} from '@main/containers/inMemoryContainer';

describe('Autenticação (casos de uso)', () => {
  let c: InMemoryContainer;
  let register: RegisterTrainerUseCase;
  let login: LoginUseCase;
  let refresh: RefreshSessionUseCase;

  const ash = {
    name: 'Ash',
    email: 'ash@pallet.com',
    city: 'Pallet',
    password: 'pikachu123',
  };

  beforeEach(() => {
    c = makeInMemoryContainer();
    const tokens = new AuthTokenService(c.tokenProvider, c.refreshTokenRepository);
    register = new RegisterTrainerUseCase(c.trainerRepository, c.passwordHasher);
    login = new LoginUseCase(c.trainerRepository, c.passwordHasher, tokens);
    refresh = new RefreshSessionUseCase(
      c.refreshTokenRepository,
      c.trainerRepository,
      c.tokenProvider,
      tokens,
    );
  });

  describe('RegisterTrainer', () => {
    it('guarda a senha como hash bcrypt, nunca em texto puro', async () => {
      const trainer = await register.execute(ash);

      expect(trainer.passwordHash).not.toBe(ash.password);
      expect(trainer.passwordHash).toMatch(/^\$2[aby]\$10\$/);
      expect(await c.passwordHasher.compare(ash.password, trainer.passwordHash)).toBe(
        true,
      );
    });

    it('todo cadastro nasce com o papel TRAINER', async () => {
      const trainer = await register.execute(ash);
      expect(trainer.role).toBe('TRAINER');
    });

    it('o JSON da entidade não expõe o hash da senha', async () => {
      const trainer = await register.execute(ash);
      expect(JSON.stringify(trainer)).not.toContain('passwordHash');
      expect(JSON.stringify(trainer)).not.toContain('$2');
    });

    it('recusa e-mail repetido (409)', async () => {
      await register.execute(ash);
      await expect(register.execute(ash)).rejects.toBeInstanceOf(ConflictError);
    });
  });

  describe('Login', () => {
    beforeEach(async () => {
      await register.execute(ash);
    });

    it('com a senha certa devolve access token, refresh token e o treinador sem hash', async () => {
      const result = await login.execute(ash.email, ash.password);

      expect(result.tokenType).toBe('Bearer');
      expect(c.tokenProvider.verifyAccessToken(result.accessToken)).toMatchObject({
        role: 'TRAINER',
      });
      expect(result.refreshToken.length).toBeGreaterThan(40);
      expect(result.trainer).not.toHaveProperty('passwordHash');
      // O banco guarda só o hash do refresh token
      expect(c.refreshTokenRepository.items[0].tokenHash).not.toBe(result.refreshToken);
    });

    it('senha errada e e-mail inexistente dão o mesmo 401 (não revela quem está cadastrado)', async () => {
      const wrongPassword = login.execute(ash.email, 'errada123');
      const unknownEmail = login.execute('ninguem@x.com', 'qualquer123');

      await expect(wrongPassword).rejects.toBeInstanceOf(UnauthorizedError);
      await expect(unknownEmail).rejects.toBeInstanceOf(UnauthorizedError);
      const [a, b] = await Promise.allSettled([wrongPassword, unknownEmail]);
      expect((a as PromiseRejectedResult).reason.message).toBe(
        (b as PromiseRejectedResult).reason.message,
      );
    });
  });

  describe('RefreshSession (rotação)', () => {
    it('troca o refresh token por um par novo', async () => {
      await register.execute(ash);
      const first = await login.execute(ash.email, ash.password);

      const renewed = await refresh.execute(first.refreshToken);

      expect(renewed.refreshToken).not.toBe(first.refreshToken);
      expect(c.tokenProvider.verifyAccessToken(renewed.accessToken).role).toBe('TRAINER');
    });

    it('reusar um refresh token já usado derruba todas as sessões do treinador', async () => {
      await register.execute(ash);
      const first = await login.execute(ash.email, ash.password);
      const renewed = await refresh.execute(first.refreshToken);

      await expect(refresh.execute(first.refreshToken)).rejects.toBeInstanceOf(
        UnauthorizedError,
      );
      // Até o token novo (legítimo) foi revogado
      await expect(refresh.execute(renewed.refreshToken)).rejects.toBeInstanceOf(
        UnauthorizedError,
      );
    });

    it('refresh token expirado dá 401', async () => {
      await register.execute(ash);
      const { refreshToken } = await login.execute(ash.email, ash.password);
      c.refreshTokenRepository.items[0].expiresAt = new Date(Date.now() - 1000);

      await expect(refresh.execute(refreshToken)).rejects.toThrow(/expirado/);
    });
  });
});
