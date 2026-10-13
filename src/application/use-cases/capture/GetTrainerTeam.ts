import { Capture } from '@domain/entities/Capture';
import { AppError } from '@domain/errors/app-error';
import { ICaptureRepository } from '@domain/repositories/ICaptureRepository';
import { ITrainerRepository } from '@domain/repositories/ITrainerRepository';
import { MAX_ACTIVE_TEAM_SIZE } from '@domain/rules/team.rules';

export interface TrainerTeamDTO {
  trainerId: string;
  trainerName: string;
  size: number;
  maxSize: number;
  pokemons: Capture[];
}

export class GetTrainerTeamUseCase {
  constructor(
    private trainerRepository: ITrainerRepository,
    private captureRepository: ICaptureRepository,
  ) {}

  async execute(trainerId: string): Promise<TrainerTeamDTO> {
    const trainer = await this.trainerRepository.findById(trainerId);
    if (!trainer) throw new AppError('Treinador não encontrado', 404);

    const pokemons =
      await this.captureRepository.findActiveByTrainer(trainerId);

    return {
      trainerId,
      trainerName: trainer.name,
      size: pokemons.length,
      maxSize: MAX_ACTIVE_TEAM_SIZE,
      pokemons,
    };
  }
}
