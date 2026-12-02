import type {
  Pokemon as PokemonRow,
  TrainerPokemon as TrainerPokemonRow,
} from '@prisma/client';
import { TrainerPokemon } from '@domain/entities/TrainerPokemon';
import { ITrainerPokemonRepository } from '@domain/repositories/ITrainerPokemonRepository';
import { prisma } from './prisma';
import { toPokemonEntity } from './prismaPokemonRepository';

const toEntity = (row: TrainerPokemonRow & { pokemon: PokemonRow }): TrainerPokemon => ({
  id: row.id,
  trainerId: row.trainerId,
  isActive: row.isActive,
  capturedAt: row.capturedAt,
  pokemon: toPokemonEntity(row.pokemon),
});

export class PrismaTrainerPokemonRepository implements ITrainerPokemonRepository {
  async addToTeamIfNotFull(
    trainerId: string,
    pokemonId: number,
    maxTeamSize: number,
  ): Promise<TrainerPokemon | null> {
    return prisma.$transaction(async (tx) => {
      // Trava a linha do treinador até o fim da transação: duas capturas
      // simultâneas do mesmo treinador passam uma de cada vez, então o
      // limite de 6 não pode ser furado por concorrência.
      await tx.$queryRaw`SELECT id FROM trainers WHERE id = ${trainerId}::uuid FOR UPDATE`;

      const activeCount = await tx.trainerPokemon.count({
        where: { trainerId, isActive: true },
      });
      if (activeCount >= maxTeamSize) return null;

      const row = await tx.trainerPokemon.create({
        data: { trainerId, pokemonId },
        include: { pokemon: true },
      });
      return toEntity(row);
    });
  }

  async findActiveByTrainer(trainerId: string): Promise<TrainerPokemon[]> {
    const rows = await prisma.trainerPokemon.findMany({
      where: { trainerId, isActive: true },
      include: { pokemon: true },
      orderBy: { capturedAt: 'asc' },
    });
    return rows.map(toEntity);
  }

  async findById(captureId: string): Promise<TrainerPokemon | null> {
    const row = await prisma.trainerPokemon.findUnique({
      where: { id: captureId },
      include: { pokemon: true },
    });
    return row ? toEntity(row) : null;
  }

  async delete(captureId: string): Promise<boolean> {
    const { count } = await prisma.trainerPokemon.deleteMany({
      where: { id: captureId },
    });
    return count > 0;
  }
}
