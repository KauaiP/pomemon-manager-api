import { Pokemon } from '@domain/entities/Pokemon';
import { ConflictError } from '@domain/errors/ConflictError';
import { NotFoundError } from '@domain/errors/NotFoundError';
import { IPokeApiGateway } from '@domain/gateways/IPokeApiGateway';
import { IPokemonRepository } from '@domain/repositories/IPokemonRepository';

// Busca na PokéAPI e salva no catálogo local.
export class ImportPokemonUseCase {
  constructor(
    private pokemonRepository: IPokemonRepository,
    private pokeApiGateway: IPokeApiGateway,
  ) {}

  async execute(nameOrId: string): Promise<Pokemon> {
    const external = await this.pokeApiGateway.getPokemon(nameOrId);
    if (!external) throw new NotFoundError('Pokémon não encontrado na PokeAPI');

    if (await this.pokemonRepository.findById(external.id)) {
      throw new ConflictError('Esse Pokémon já está no catálogo');
    }

    return this.pokemonRepository.save(external);
  }
}
