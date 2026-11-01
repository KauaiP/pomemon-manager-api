import { Pokemon } from '@domain/entities/Pokemon';
import { TrainerPokemon } from '@domain/entities/TrainerPokemon';
import { AppError } from '@domain/errors/app-error';
import { NotFoundError } from '@domain/errors/NotFoundError';
import { IPokeApiGateway } from '@domain/gateways/IPokeApiGateway';
import { IPokemonRepository } from '@domain/repositories/IPokemonRepository';
import { ITrainerPokemonRepository } from '@domain/repositories/ITrainerPokemonRepository';
import { ITrainerRepository } from '@domain/repositories/ITrainerRepository';
import { MAX_ACTIVE_TEAM_SIZE } from '@domain/rules/team.rules';

export interface CapturePokemonInput {
  trainerId: string;
  pokemonName: string;
}

export class CapturePokemonUseCase {
  constructor(
    private trainerRepository: ITrainerRepository,
    private pokemonRepository: IPokemonRepository,
    private trainerPokemonRepository: ITrainerPokemonRepository,
    private pokeApiGateway: IPokeApiGateway,
  ) {}

  async execute({
    trainerId,
    pokemonName,
  }: CapturePokemonInput): Promise<TrainerPokemon> {
    // 1) O treinador existe? (checa antes de gastar uma chamada externa)
    const trainer = await this.trainerRepository.findById(trainerId);
    if (!trainer) throw new NotFoundError('Treinador não encontrado');

    // 2) Pega o Pokémon do catálogo; se ainda não estiver lá, traz da PokéAPI
    const pokemon = await this.findOrImport(pokemonName);

    // 3) Regra de negócio + persistência (atômico): máximo de 6 no time ativo
    const capture = await this.trainerPokemonRepository.addToTeamIfNotFull(
      trainerId,
      pokemon.id,
      MAX_ACTIVE_TEAM_SIZE,
    );

    if (!capture) {
      throw new AppError(
        `O time ativo já tem ${MAX_ACTIVE_TEAM_SIZE} Pokémon (limite máximo)`,
        422,
      );
    }

    return capture;
  }

  private async findOrImport(name: string): Promise<Pokemon> {
    const local = await this.pokemonRepository.findByName(name.toLowerCase());
    if (local) return local;

    const external = await this.pokeApiGateway.getPokemon(name);
    if (!external) throw new NotFoundError('Pokémon não encontrado na PokeAPI');

    return this.pokemonRepository.save(external);
  }
}
