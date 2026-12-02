import type { Trainer as TrainerRow } from '@prisma/client';
import { Role } from '@domain/entities/Role';
import { Trainer } from '@domain/entities/Trainer';
import { ConflictError } from '@domain/errors/ConflictError';
import {
  ITrainerRepository,
  NewTrainerData,
  UpdateTrainerData,
} from '@domain/repositories/ITrainerRepository';
import { prisma } from './prisma';
import {
  PRISMA_NOT_FOUND,
  PRISMA_UNIQUE_VIOLATION,
  prismaErrorCode,
} from './prismaErrors';

const toEntity = (row: TrainerRow): Trainer => new Trainer(row);

const DUPLICATE_EMAIL = 'Já existe um treinador com esse e-mail';

export class PrismaTrainerRepository implements ITrainerRepository {
  async create(data: NewTrainerData): Promise<Trainer> {
    try {
      return toEntity(await prisma.trainer.create({ data }));
    } catch (error) {
      if (prismaErrorCode(error) === PRISMA_UNIQUE_VIOLATION) {
        throw new ConflictError(DUPLICATE_EMAIL);
      }
      throw error;
    }
  }

  async findAll(city?: string): Promise<Trainer[]> {
    const rows = await prisma.trainer.findMany({
      where: city ? { city: { equals: city, mode: 'insensitive' } } : undefined,
      orderBy: { createdAt: 'desc' },
    });
    return rows.map(toEntity);
  }

  async findById(id: string): Promise<Trainer | null> {
    const row = await prisma.trainer.findUnique({ where: { id } });
    return row ? toEntity(row) : null;
  }

  async findByEmail(email: string): Promise<Trainer | null> {
    const row = await prisma.trainer.findUnique({ where: { email } });
    return row ? toEntity(row) : null;
  }

  async update(id: string, data: UpdateTrainerData): Promise<Trainer | null> {
    try {
      return toEntity(await prisma.trainer.update({ where: { id }, data }));
    } catch (error) {
      const code = prismaErrorCode(error);
      if (code === PRISMA_NOT_FOUND) return null;
      if (code === PRISMA_UNIQUE_VIOLATION) {
        throw new ConflictError(DUPLICATE_EMAIL);
      }
      throw error;
    }
  }

  async updateRole(id: string, role: Role): Promise<Trainer | null> {
    try {
      return toEntity(await prisma.trainer.update({ where: { id }, data: { role } }));
    } catch (error) {
      if (prismaErrorCode(error) === PRISMA_NOT_FOUND) return null;
      throw error;
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      // Capturas e refresh tokens do treinador são apagados junto (onDelete: Cascade)
      await prisma.trainer.delete({ where: { id } });
      return true;
    } catch (error) {
      if (prismaErrorCode(error) === PRISMA_NOT_FOUND) return false;
      throw error;
    }
  }
}
