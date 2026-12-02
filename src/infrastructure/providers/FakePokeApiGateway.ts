import { Pokemon } from '@domain/entities/Pokemon';
import { IPokeApiGateway } from '@domain/gateways/IPokeApiGateway';

type Entry = [id: number, types: string[], stats: number[]];

// Alguns Pokémon com os dados reais da PokéAPI (hp, atk, def, spAtk, spDef, speed)
const POKEDEX: Record<string, Entry> = {
  bulbasaur: [1, ['grass', 'poison'], [45, 49, 49, 65, 65, 45]],
  charmander: [4, ['fire'], [39, 52, 43, 60, 50, 65]],
  squirtle: [7, ['water'], [44, 48, 65, 50, 64, 43]],
  pikachu: [25, ['electric'], [35, 55, 40, 50, 50, 90]],
  eevee: [133, ['normal'], [55, 55, 50, 45, 65, 55]],
  snorlax: [143, ['normal'], [160, 110, 65, 65, 110, 30]],
  mewtwo: [150, ['psychic'], [106, 110, 90, 154, 90, 130]],
};

// PokéAPI de mentira para os testes: responde na hora, sem internet.
export class FakePokeApiGateway implements IPokeApiGateway {
  public calls = 0; // quantas vezes "foi à PokéAPI" (os testes conferem isso)

  async getPokemon(nameOrId: string | number): Promise<Pokemon | null> {
    this.calls++;
    const key = String(nameOrId).toLowerCase();
    const found = Object.entries(POKEDEX).find(
      ([name, [id]]) => name === key || String(id) === key,
    );
    if (!found) return null;

    const [
      name,
      [id, types, [hp, attack, defense, specialAttack, specialDefense, speed]],
    ] = found;
    return new Pokemon({
      id,
      name,
      types,
      imageUrl: `https://img.example/${id}.png`,
      height: 4,
      weight: 60,
      stats: { hp, attack, defense, specialAttack, specialDefense, speed },
    });
  }
}
