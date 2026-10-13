import { AppError } from '@domain/errors/app-error';
import { IPokeApiGateway } from '@domain/gateways/IPokeApiGateway';

export interface PokedexEntryDTO {
  id: number;
  name: string;
  types: string[];
  image: string | null;
  height: number;
  weight: number;
  stats: {
    hp: number;
    attack: number;
    defense: number;
    specialAttack: number;
    specialDefense: number;
    speed: number;
  };
}

export class SearchPokedexUseCase {
  constructor(private pokeApiGateway: IPokeApiGateway) {}

  async execute(name: string): Promise<PokedexEntryDTO> {
    const pokemon = await this.pokeApiGateway.getPokemon(name);

    if (!pokemon) {
      throw new AppError('Pokémon não encontrado na PokeAPI', 404);
    }

    return {
      id: pokemon.id,
      name: pokemon.name,
      types: pokemon.types,
      image: pokemon.imageUrl,
      height: pokemon.height,
      weight: pokemon.weight,
      stats: pokemon.stats,
    };
  }
}
