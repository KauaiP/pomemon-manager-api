import { Capture } from '@domain/entities/Capture';
import { AppError } from '@domain/errors/app-error';
import { IPokeApiGateway } from '@domain/gateways/IPokeApiGateway';
import { ICaptureRepository } from '@domain/repositories/ICaptureRepository';
import { ITrainerRepository } from '@domain/repositories/ITrainerRepository';
import { MAX_ACTIVE_TEAM_SIZE } from '@domain/rules/team.rules';

export interface CapturePokemonInput {
  trainerId: string;
  pokemonName: string;
}

export class CapturePokemonUseCase {
  constructor(
    private trainerRepository: ITrainerRepository,
    private captureRepository: ICaptureRepository,
    private pokeApiGateway: IPokeApiGateway,
  ) {}

  async execute({
    trainerId,
    pokemonName,
  }: CapturePokemonInput): Promise<Capture> {
    // 1) O treinador existe? (checa antes de gastar uma chamada externa)
    const trainer = await this.trainerRepository.findById(trainerId);
    if (!trainer) throw new AppError('Treinador não encontrado', 404);

    // 2) Busca imagem, atributos base e tipos na PokeAPI
    const external = await this.pokeApiGateway.getPokemon(pokemonName);
    if (!external) throw new AppError('Pokémon não encontrado na PokeAPI', 404);

    // 3) Regra de negócio + persistência (atômico): máximo de 6 no time ativo
    const capture = await this.captureRepository.addToTeamIfNotFull(
      trainerId,
      {
        pokeapiId: external.id,
        name: external.name,
        imageUrl: external.imageUrl,
        types: external.types,
        stats: external.stats,
      },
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
}
