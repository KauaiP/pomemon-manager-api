import type { Pokemon as PokemonRow } from '@prisma/client';
import { Pokemon } from '@domain/entities/Pokemon';
import { ConflictError } from '@domain/errors/ConflictError';
import { IPokemonRepository } from '@domain/repositories/IPokemonRepository';
import { prisma } from './prisma';
import { PRISMA_NOT_FOUND, prismaErrorCode } from './prismaErrors';

// Banco guarda os atributos em colunas soltas; a entidade agrupa em "stats"
export const toPokemonEntity = (row: PokemonRow): Pokemon =>
  new Pokemon({
    id: row.id,
    name: row.name,
    types: row.types,
    imageUrl: row.imageUrl,
    height: row.height,
    weight: row.weight,
    stats: {
      hp: row.hp,
      attack: row.attack,
      defense: row.defense,
      specialAttack: row.specialAttack,
      specialDefense: row.specialDefense,
      speed: row.speed,
    },
  });

const toRow = (pokemon: Pokemon) => ({
  id: pokemon.id,
  name: pokemon.name,
  types: pokemon.types,
  imageUrl: pokemon.imageUrl,
  height: pokemon.height,
  weight: pokemon.weight,
  ...pokemon.stats,
});

export class PrismaPokemonRepository implements IPokemonRepository {
  async findAll(type?: string): Promise<Pokemon[]> {
    const rows = await prisma.pokemon.findMany({
      where: type ? { types: { has: type.toLowerCase() } } : undefined,
      orderBy: { id: 'asc' },
    });
    return rows.map(toPokemonEntity);
  }

  async findById(id: number): Promise<Pokemon | null> {
    const row = await prisma.pokemon.findUnique({ where: { id } });
    return row ? toPokemonEntity(row) : null;
  }

  async findByName(name: string): Promise<Pokemon | null> {
    const row = await prisma.pokemon.findUnique({ where: { name } });
    return row ? toPokemonEntity(row) : null;
  }

  async save(pokemon: Pokemon): Promise<Pokemon> {
    // upsert: se duas capturas trouxerem o mesmo Pokémon ao mesmo tempo, não duplica
    const row = await prisma.pokemon.upsert({
      where: { id: pokemon.id },
      create: toRow(pokemon),
      update: {},
    });
    return toPokemonEntity(row);
  }

  async delete(id: number): Promise<boolean> {
    // Pokémon que está com algum treinador não pode sair do catálogo
    const owners = await prisma.trainerPokemon.count({ where: { pokemonId: id } });
    if (owners > 0) {
      throw new ConflictError(
        'Esse Pokémon pertence a um treinador e não pode ser removido',
      );
    }

    try {
      await prisma.pokemon.delete({ where: { id } });
      return true;
    } catch (error) {
      if (prismaErrorCode(error) === PRISMA_NOT_FOUND) return false;
      throw error;
    }
  }
}
