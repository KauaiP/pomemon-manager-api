import { Trainer } from '@domain/entities/Trainer';
import { ConflictError } from '@domain/errors/ConflictError';
import {
  ITrainerRepository,
  NewTrainerData,
} from '@domain/repositories/ITrainerRepository';

// Formato dos campos (tamanho, e-mail válido, trim) já é garantido pelo Zod na rota.
export class CreateTrainerUseCase {
  constructor(private trainerRepository: ITrainerRepository) {}

  async execute(data: NewTrainerData): Promise<Trainer> {
    if (await this.trainerRepository.findByEmail(data.email)) {
      throw new ConflictError('Já existe um treinador com esse e-mail');
    }
    return this.trainerRepository.create(data);
  }
}
