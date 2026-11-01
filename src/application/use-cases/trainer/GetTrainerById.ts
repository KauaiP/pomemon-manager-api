import { Trainer } from '@domain/entities/Trainer';
import { NotFoundError } from '@domain/errors/NotFoundError';
import { ITrainerRepository } from '@domain/repositories/ITrainerRepository';

export class GetTrainerByIdUseCase {
  constructor(private trainerRepository: ITrainerRepository) {}

  async execute(id: string): Promise<Trainer> {
    const trainer = await this.trainerRepository.findById(id);
    if (!trainer) throw new NotFoundError('Treinador não encontrado');
    return trainer;
  }
}
