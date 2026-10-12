import { Pokemon } from '@domain/entities/Pokemon';

export interface IPokemonRepository {
  findAll(): Promise<Pokemon[]>;
  findByType(type: string): Promise<Pokemon[] | null>;
  findById(id: string): Promise<Pokemon | null>;
  create(pokemon: Pokemon): Promise<Pokemon>;
  update(id: string, data: Partial<Pokemon>): Promise<Pokemon | null>;
  delete(id: string): Promise<boolean>;
  updateLevel(id: string, level: number): Promise<void>;
}
