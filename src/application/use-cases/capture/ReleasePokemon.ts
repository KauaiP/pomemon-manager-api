import { ForbiddenError } from '@domain/errors/ForbiddenError';
import { NotFoundError } from '@domain/errors/NotFoundError';
import { ITrainerPokemonRepository } from '@domain/repositories/ITrainerPokemonRepository';

export interface ReleasePokemonInput {
  trainerId: string; // vem do token, nunca da URL ou do body
  captureId: string;
}

// Soltar = desfazer a captura. O Pokémon continua no catálogo.
export class ReleasePokemonUseCase {
  constructor(private trainerPokemonRepository: ITrainerPokemonRepository) {}

  async execute({ trainerId, captureId }: ReleasePokemonInput): Promise<void> {
    const capture = await this.trainerPokemonRepository.findById(captureId);
    if (!capture) throw new NotFoundError('Captura não encontrada');

    if (capture.trainerId !== trainerId) {
      throw new ForbiddenError('Você só pode soltar Pokémon do seu próprio time');
    }

    await this.trainerPokemonRepository.delete(captureId);
  }
}
