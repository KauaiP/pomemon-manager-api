import { Pokemon } from '@domain/entities/Pokemon';
import { NotFoundError } from '@domain/errors/NotFoundError';
import { IPokemonRepository } from '@domain/repositories/IPokemonRepository';

export class GetPokemonByIdUseCase {
  constructor(private pokemonRepository: IPokemonRepository) {}

  async execute(id: number): Promise<Pokemon> {
    const pokemon = await this.pokemonRepository.findById(id);
    if (!pokemon) throw new NotFoundError('Pokémon não encontrado no catálogo');
    return pokemon;
  }
}
