import { RefreshToken } from '@domain/entities/RefreshToken';

export interface IRefreshTokenRepository {
  create(data: { trainerId: string; tokenHash: string; expiresAt: Date }): Promise<void>;
  findByHash(tokenHash: string): Promise<RefreshToken | null>;
  /** Revoga só se ainda estiver ativo. false = já tinha sido usado/revogado. */
  revokeIfActive(id: string): Promise<boolean>;
  revokeAllForTrainer(trainerId: string): Promise<void>;
}
