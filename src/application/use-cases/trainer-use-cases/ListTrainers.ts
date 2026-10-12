import { Trainer } from '@domain/entities/Trainer';
import { ITrainerRepository } from '@domain/repositories/ITrainerRepository';

export class ListTrainersUseCase {
  constructor(private trainerRepository: ITrainerRepository) {}

  async execute(city?: string): Promise<Trainer[]> {
    return this.trainerRepository.findAll(city?.trim() || undefined);
  }
}
