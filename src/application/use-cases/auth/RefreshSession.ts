import { AuthTokensDTO } from '@application/dtos/auth.dto';
import { AuthTokenService } from '@application/services/AuthTokenService';
import { UnauthorizedError } from '@domain/errors/UnauthorizedError';
import { ITokenProvider } from '@domain/providers/ITokenProvider';
import { IRefreshTokenRepository } from '@domain/repositories/IRefreshTokenRepository';
import { ITrainerRepository } from '@domain/repositories/ITrainerRepository';

const REUSED = 'Refresh token já utilizado. Por segurança, faça login novamente';

// Rotação: cada refresh token vale uma única vez e é trocado por um novo par.
export class RefreshSessionUseCase {
  constructor(
    private refreshTokenRepository: IRefreshTokenRepository,
    private trainerRepository: ITrainerRepository,
    private tokenProvider: ITokenProvider,
    private authTokenService: AuthTokenService,
  ) {}

  async execute(refreshToken: string): Promise<AuthTokensDTO> {
    const tokenHash = this.tokenProvider.hashRefreshToken(refreshToken);
    const stored = await this.refreshTokenRepository.findByHash(tokenHash);
    if (!stored) throw new UnauthorizedError('Refresh token inválido');

    // Token já usado sendo apresentado de novo = provável roubo.
    // Derruba todas as sessões do treinador.
    if (stored.revokedAt) {
      await this.refreshTokenRepository.revokeAllForTrainer(stored.trainerId);
      throw new UnauthorizedError(REUSED);
    }

    if (stored.expiresAt.getTime() <= Date.now()) {
      throw new UnauthorizedError('Refresh token expirado. Faça login novamente');
    }

    // Atômico: se dois pedidos usarem o mesmo token ao mesmo tempo, só um passa
    if (!(await this.refreshTokenRepository.revokeIfActive(stored.id))) {
      await this.refreshTokenRepository.revokeAllForTrainer(stored.trainerId);
      throw new UnauthorizedError(REUSED);
    }

    const trainer = await this.trainerRepository.findById(stored.trainerId);
    if (!trainer) throw new UnauthorizedError('Refresh token inválido');

    return this.authTokenService.issue(trainer);
  }
}
