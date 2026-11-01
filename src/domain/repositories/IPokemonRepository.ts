import { Pokemon } from '@domain/entities/Pokemon';

export interface IPokemonRepository {
  findAll(type?: string): Promise<Pokemon[]>;
  findById(id: number): Promise<Pokemon | null>;
  findByName(name: string): Promise<Pokemon | null>;
  /** Salva no catálogo; se o Pokémon já existir, devolve o que está salvo. */
  save(pokemon: Pokemon): Promise<Pokemon>;
  /** false = não encontrado. Lança ConflictError se o Pokémon estiver no time de alguém. */
  delete(id: number): Promise<boolean>;
}
