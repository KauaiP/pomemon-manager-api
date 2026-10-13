import { Pokemon } from '@domain/entities/Pokemon';
import ConflitError from '@domain/errors/ConflitError';
import { AppError } from '@domain/errors/app-error';
import { IPokeApiGateway } from '@domain/gateways/IPokeApiGateway';
import { IPokemonRepository } from '@domain/repositories/IPokemonRepository';

const capitalize = (value: string): string =>
  value.charAt(0).toUpperCase() + value.slice(1);

export class ImportPokemonFromPokeApiUseCase {
  constructor(
    private pokemonRepository: IPokemonRepository,
    private pokeApiGateway: IPokeApiGateway,
  ) {}

  async execute(nameOrId: string): Promise<Pokemon> {
    const external = await this.pokeApiGateway.getPokemon(nameOrId);

    if (!external) {
      throw new AppError('Pokémon não encontrado na PokeAPI', 404);
    }

    const id = String(external.id);

    if (await this.pokemonRepository.findById(id)) {
      throw new ConflitError('Pokemon com este id ja existe');
    }

    const pokemon = new Pokemon({
      id,
      name: capitalize(external.name),
      type: capitalize(external.types[0] ?? 'normal'),
      hp: external.hp,
      level: 1,
    });

    return this.pokemonRepository.create(pokemon);
  }
}
