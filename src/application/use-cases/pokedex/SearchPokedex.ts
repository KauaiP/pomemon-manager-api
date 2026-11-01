import { Pokemon } from '@domain/entities/Pokemon';
import { NotFoundError } from '@domain/errors/NotFoundError';
import { IPokeApiGateway } from '@domain/gateways/IPokeApiGateway';

// Consulta direta na PokéAPI: não grava nada no banco.
export class SearchPokedexUseCase {
  constructor(private pokeApiGateway: IPokeApiGateway) {}

  async execute(name: string): Promise<Pokemon> {
    const pokemon = await this.pokeApiGateway.getPokemon(name);
    if (!pokemon) throw new NotFoundError('Pokémon não encontrado na PokeAPI');
    return pokemon;
  }
}
