import { NotFoundError } from '@domain/errors/NotFoundError';
import { ITrainerRepository } from '@domain/repositories/ITrainerRepository';

export class DeleteTrainerUseCase {
  constructor(private trainerRepository: ITrainerRepository) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.trainerRepository.delete(id);
    if (!deleted) throw new NotFoundError('Treinador não encontrado');
  }
}
