import { AuthTokenService } from '@application/services/AuthTokenService';
import { RegisterTrainerUseCase } from '@application/use-cases/auth/RegisterTrainer';
import { LoginUseCase } from '@application/use-cases/auth/Login';
import { RefreshSessionUseCase } from '@application/use-cases/auth/RefreshSession';
import { LogoutUseCase } from '@application/use-cases/auth/Logout';
import { AuthController } from '@infrastructure/http/controllers/auth.controller';
import { AppContainer } from '@main/container';

export function makeAuthController(c: AppContainer): AuthController {
  const authTokenService = new AuthTokenService(
    c.tokenProvider,
    c.refreshTokenRepository,
  );

  return new AuthController(
    new RegisterTrainerUseCase(c.trainerRepository, c.passwordHasher),
    new LoginUseCase(c.trainerRepository, c.passwordHasher, authTokenService),
    new RefreshSessionUseCase(
      c.refreshTokenRepository,
      c.trainerRepository,
      c.tokenProvider,
      authTokenService,
    ),
    new LogoutUseCase(c.refreshTokenRepository, c.tokenProvider),
  );
}
