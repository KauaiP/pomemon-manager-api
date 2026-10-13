export interface PokeApiStats {
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
}

export interface PokeApiPokemon {
  id: number;
  name: string;
  types: string[];
  hp: number;
  height: number;
  weight: number;
  sprite: string | null;
  imageUrl: string | null;
  stats: PokeApiStats;
}

export interface IPokeApiGateway {
  getPokemon(nameOrId: string | number): Promise<PokeApiPokemon | null>;
}
