import { randomUUID } from 'crypto';
import { RefreshToken } from '@domain/entities/RefreshToken';
import { IRefreshTokenRepository } from '@domain/repositories/IRefreshTokenRepository';

type StoredRefreshToken = RefreshToken & { tokenHash: string };

export class InMemoryRefreshTokenRepository implements IRefreshTokenRepository {
  public items: StoredRefreshToken[] = [];

  async create(data: {
    trainerId: string;
    tokenHash: string;
    expiresAt: Date;
  }): Promise<void> {
    this.items.push({ id: randomUUID(), revokedAt: null, ...data });
  }

  async findByHash(tokenHash: string): Promise<RefreshToken | null> {
    const found = this.items.find((t) => t.tokenHash === tokenHash);
    return found ? { ...found } : null;
  }

  async revokeIfActive(id: string): Promise<boolean> {
    const found = this.items.find((t) => t.id === id && !t.revokedAt);
    if (!found) return false;
    found.revokedAt = new Date();
    return true;
  }

  async revokeAllForTrainer(trainerId: string): Promise<void> {
    for (const t of this.items) {
      if (t.trainerId === trainerId && !t.revokedAt) t.revokedAt = new Date();
    }
  }
}
