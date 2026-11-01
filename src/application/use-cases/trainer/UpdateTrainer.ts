import { Trainer } from '@domain/entities/Trainer';
import { ConflictError } from '@domain/errors/ConflictError';
import { NotFoundError } from '@domain/errors/NotFoundError';
import {
  ITrainerRepository,
  NewTrainerData,
} from '@domain/repositories/ITrainerRepository';

export class UpdateTrainerUseCase {
  constructor(private trainerRepository: ITrainerRepository) {}

  async execute(id: string, data: Partial<NewTrainerData>): Promise<Trainer> {
    if (data.email) {
      const other = await this.trainerRepository.findByEmail(data.email);
      if (other && other.id !== id) {
        throw new ConflictError('Já existe um treinador com esse e-mail');
      }
    }

    const updated = await this.trainerRepository.update(id, data);
    if (!updated) throw new NotFoundError('Treinador não encontrado');
    return updated;
  }
}
