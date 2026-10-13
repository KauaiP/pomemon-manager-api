import { Pokemon } from '@domain/entities/Pokemon';
import { IPokemonRepository } from '@domain/repositories/IPokemonRepository';
import { prisma } from './prisma';

interface PokemonRow {
  id: string;
  name: string;
  type: string;
  hp: number;
  level: number;
}

const toEntity = (row: PokemonRow): Pokemon =>
  new Pokemon({
    id: row.id,
    name: row.name,
    type: row.type,
    hp: row.hp,
    level: row.level,
  });

// P2025 = registro não encontrado no update/delete
const isNotFound = (e: unknown): boolean =>
  typeof e === 'object' &&
  e !== null &&
  (e as { code?: string }).code === 'P2025';

export class PrismaPokemonRepository implements IPokemonRepository {
  async findAll(): Promise<Pokemon[]> {
    const rows = await prisma.pokemon.findMany({ orderBy: { id: 'asc' } });
    return rows.map(toEntity);
  }

  async findByType(type: string): Promise<Pokemon[]> {
    const rows = await prisma.pokemon.findMany({
      where: { type: { equals: type, mode: 'insensitive' } },
    });
    return rows.map(toEntity);
  }

  async findById(id: string): Promise<Pokemon | null> {
    const row = await prisma.pokemon.findUnique({ where: { id } });
    return row ? toEntity(row) : null;
  }

  async create(pokemon: Pokemon): Promise<Pokemon> {
    const row = await prisma.pokemon.create({
      data: {
        id: pokemon.id,
        name: pokemon.name,
        type: pokemon.type,
        hp: pokemon.hp,
        level: pokemon.level,
      },
    });
    return toEntity(row);
  }

  async update(id: string, data: Partial<Pokemon>): Promise<Pokemon | null> {
    try {
      const row = await prisma.pokemon.update({
        where: { id },
        data: {
          name: data.name,
          type: data.type,
          hp: data.hp,
          level: data.level,
        },
      });
      return toEntity(row);
    } catch (error) {
      if (isNotFound(error)) return null;
      throw error;
    }
  }

  async updateLevel(id: string, level: number): Promise<void> {
    // updateMany não lança erro quando o id não existe (só não altera nada)
    await prisma.pokemon.updateMany({ where: { id }, data: { level } });
  }

  async delete(id: string): Promise<boolean> {
    try {
      await prisma.pokemon.delete({ where: { id } });
      return true;
    } catch (error) {
      if (isNotFound(error)) return false;
      throw error;
    }
  }

  async exists(id: string): Promise<boolean> {
    return (await prisma.pokemon.count({ where: { id } })) > 0;
  }
}
