import { ITokenProvider } from '@domain/providers/ITokenProvider';
import { IRefreshTokenRepository } from '@domain/repositories/IRefreshTokenRepository';

// Revoga o refresh token. Responde igual mesmo se o token não existir
// (não confirma nada para quem está testando tokens).
export class LogoutUseCase {
  constructor(
    private refreshTokenRepository: IRefreshTokenRepository,
    private tokenProvider: ITokenProvider,
  ) {}

  async execute(refreshToken: string): Promise<void> {
    const tokenHash = this.tokenProvider.hashRefreshToken(refreshToken);
    const stored = await this.refreshTokenRepository.findByHash(tokenHash);
    if (stored) await this.refreshTokenRepository.revokeIfActive(stored.id);
  }
}
