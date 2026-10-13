import { Trainer } from '@domain/entities/Trainer';
import ConflitError from '@domain/errors/ConflitError';
import {
  ITrainerRepository,
  NewTrainerData,
} from '@domain/repositories/ITrainerRepository';
import { prisma } from './prisma';

interface TrainerRow {
  id: string;
  name: string;
  email: string;
  city: string;
  createdAt: Date | null;
}

const toEntity = (row: TrainerRow): Trainer =>
  new Trainer({
    id: row.id,
    name: row.name,
    email: row.email,
    city: row.city,
    createdAt: row.createdAt ?? new Date(),
  });

const errorCode = (e: unknown): string | undefined =>
  typeof e === 'object' && e !== null
    ? (e as { code?: string }).code
    : undefined;

export class PrismaTrainerRepository implements ITrainerRepository {
  async create(data: NewTrainerData): Promise<Trainer> {
    try {
      return toEntity(await prisma.trainer.create({ data }));
    } catch (error) {
      // P2002 = violação de unique (e-mail duplicado)
      if (errorCode(error) === 'P2002') {
        throw new ConflitError('Já existe um treinador com esse e-mail');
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

  async update(
    id: string,
    data: Partial<NewTrainerData>,
  ): Promise<Trainer | null> {
    try {
      return toEntity(await prisma.trainer.update({ where: { id }, data }));
    } catch (error) {
      // P2025 = registro não encontrado
      if (errorCode(error) === 'P2025') return null;
      if (errorCode(error) === 'P2002') {
        throw new ConflitError('Já existe um treinador com esse e-mail');
      }
      throw error;
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      await prisma.trainer.delete({ where: { id } });
      return true;
    } catch (error) {
      if (errorCode(error) === 'P2025') return false;
      throw error;
    }
  }
}
