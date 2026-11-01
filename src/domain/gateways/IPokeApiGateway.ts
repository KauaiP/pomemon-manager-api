import { Pokemon } from '@domain/entities/Pokemon';

export interface IPokeApiGateway {
  /** Busca na PokéAPI por nome ou número. Retorna null se o Pokémon não existir. */
  getPokemon(nameOrId: string | number): Promise<Pokemon | null>;
}
