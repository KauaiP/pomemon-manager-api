import { Trainer } from '@domain/entities/Trainer';
import { ConflictError } from '@domain/errors/ConflictError';
import { NotFoundError } from '@domain/errors/NotFoundError';
import {
  ITrainerRepository,
  UpdateTrainerData,
} from '@domain/repositories/ITrainerRepository';

// Só nome, e-mail e cidade. Papel tem rota própria (PATCH /role, só GYM_LEADER).
export class UpdateTrainerUseCase {
  constructor(private trainerRepository: ITrainerRepository) {}

  async execute(id: string, data: UpdateTrainerData): Promise<Trainer> {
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
