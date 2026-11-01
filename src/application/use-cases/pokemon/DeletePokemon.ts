import { NotFoundError } from '@domain/errors/NotFoundError';
import { IPokemonRepository } from '@domain/repositories/IPokemonRepository';

export class DeletePokemonUseCase {
  constructor(private pokemonRepository: IPokemonRepository) {}

  async execute(id: number): Promise<void> {
    const deleted = await this.pokemonRepository.delete(id);
    if (!deleted) throw new NotFoundError('Pokémon não encontrado no catálogo');
  }
}
