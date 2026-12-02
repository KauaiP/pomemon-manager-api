import { RefreshToken } from '@domain/entities/RefreshToken';
import { IRefreshTokenRepository } from '@domain/repositories/IRefreshTokenRepository';
import { prisma } from './prisma';

export class PrismaRefreshTokenRepository implements IRefreshTokenRepository {
  async create(data: {
    trainerId: string;
    tokenHash: string;
    expiresAt: Date;
  }): Promise<void> {
    await prisma.refreshToken.create({ data });
  }

  async findByHash(tokenHash: string): Promise<RefreshToken | null> {
    return prisma.refreshToken.findUnique({
      where: { tokenHash },
      select: { id: true, trainerId: true, expiresAt: true, revokedAt: true },
    });
  }

  async revokeIfActive(id: string): Promise<boolean> {
    // updateMany com revokedAt: null = "revoga só se ninguém revogou antes"
    const { count } = await prisma.refreshToken.updateMany({
      where: { id, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    return count > 0;
  }

  async revokeAllForTrainer(trainerId: string): Promise<void> {
    await prisma.refreshToken.updateMany({
      where: { trainerId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }
}
