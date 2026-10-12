import { IPokemonRepository } from '@domain/repositories/IPokemonRepository';
import NotFoundError from '@domain/errors/NotFoundError';

interface UpdatePokemonLevelDTO {
  id: string;
  level: number;
}

export class UpdatePokemonLevelUseCase {
  constructor(private pokemonRepository: IPokemonRepository) {}

  async execute({ id, level }: UpdatePokemonLevelDTO): Promise<void> {
    const pokemonExists = await this.pokemonRepository.findById(id);

    if (!pokemonExists) {
      throw new NotFoundError('Pokemon com esse ID não encontrado');
    }

    await this.pokemonRepository.updateLevel(id, level);
  }
}
