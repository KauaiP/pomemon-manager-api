import { TrainerPokemon } from '@domain/entities/TrainerPokemon';
import { NotFoundError } from '@domain/errors/NotFoundError';
import { ITrainerPokemonRepository } from '@domain/repositories/ITrainerPokemonRepository';
import { ITrainerRepository } from '@domain/repositories/ITrainerRepository';
import { MAX_ACTIVE_TEAM_SIZE } from '@domain/rules/team.rules';

export interface TrainerTeamDTO {
  trainerId: string;
  trainerName: string;
  size: number;
  maxSize: number;
  pokemons: TrainerPokemon[];
}

export class GetTrainerTeamUseCase {
  constructor(
    private trainerRepository: ITrainerRepository,
    private trainerPokemonRepository: ITrainerPokemonRepository,
  ) {}

  async execute(trainerId: string): Promise<TrainerTeamDTO> {
    const trainer = await this.trainerRepository.findById(trainerId);
    if (!trainer) throw new NotFoundError('Treinador não encontrado');

    const pokemons =
      await this.trainerPokemonRepository.findActiveByTrainer(trainerId);

    return {
      trainerId,
      trainerName: trainer.name,
      size: pokemons.length,
      maxSize: MAX_ACTIVE_TEAM_SIZE,
      pokemons,
    };
  }
}
