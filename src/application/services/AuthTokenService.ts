import { AuthTokensDTO } from '@application/dtos/auth.dto';
import { Trainer } from '@domain/entities/Trainer';
import { ITokenProvider } from '@domain/providers/ITokenProvider';
import { IRefreshTokenRepository } from '@domain/repositories/IRefreshTokenRepository';

// Emite o par de tokens. Usado no login e no refresh.
export class AuthTokenService {
  constructor(
    private tokenProvider: ITokenProvider,
    private refreshTokenRepository: IRefreshTokenRepository,
  ) {}

  async issue(trainer: Trainer): Promise<AuthTokensDTO> {
    const accessToken = this.tokenProvider.signAccessToken({
      sub: trainer.id,
      role: trainer.role,
    });

    const refresh = this.tokenProvider.generateRefreshToken();
    await this.refreshTokenRepository.create({
      trainerId: trainer.id,
      tokenHash: refresh.tokenHash,
      expiresAt: refresh.expiresAt,
    });

    return {
      tokenType: 'Bearer',
      accessToken,
      expiresIn: this.tokenProvider.accessTokenTtlSeconds,
      refreshToken: refresh.token,
      refreshTokenExpiresAt: refresh.expiresAt,
    };
  }
}
