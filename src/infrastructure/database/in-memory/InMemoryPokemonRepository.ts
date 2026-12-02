import { Pokemon } from '@domain/entities/Pokemon';
import { ConflictError } from '@domain/errors/ConflictError';
import { IPokemonRepository } from '@domain/repositories/IPokemonRepository';

// Mesmo contrato do PrismaPokemonRepository, mas guardando num array.
export class InMemoryPokemonRepository implements IPokemonRepository {
  public items: Pokemon[] = [];

  // Ligado pelo container: diz se algum treinador tem esse Pokémon
  public isInUse: (pokemonId: number) => boolean = () => false;

  async findAll(type?: string): Promise<Pokemon[]> {
    const list = type
      ? this.items.filter((p) => p.types.includes(type.toLowerCase()))
      : this.items;
    return [...list].sort((a, b) => a.id - b.id);
  }

  async findById(id: number): Promise<Pokemon | null> {
    return this.items.find((p) => p.id === id) ?? null;
  }

  async findByName(name: string): Promise<Pokemon | null> {
    return this.items.find((p) => p.name === name) ?? null;
  }

  async save(pokemon: Pokemon): Promise<Pokemon> {
    const existing = await this.findById(pokemon.id);
    if (existing) return existing;
    this.items.push(pokemon);
    return pokemon;
  }

  async delete(id: number): Promise<boolean> {
    if (this.isInUse(id)) {
      throw new ConflictError(
        'Esse Pokémon pertence a um treinador e não pode ser removido',
      );
    }
    const before = this.items.length;
    this.items = this.items.filter((p) => p.id !== id);
    return this.items.length < before;
  }
}
