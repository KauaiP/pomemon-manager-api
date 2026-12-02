import { Role } from '@domain/entities/Role';
import { Trainer } from '@domain/entities/Trainer';
import { ForbiddenError } from '@domain/errors/ForbiddenError';
import { NotFoundError } from '@domain/errors/NotFoundError';
import { ITrainerRepository } from '@domain/repositories/ITrainerRepository';

export interface ChangeTrainerRoleInput {
  actorId: string; // quem está fazendo a alteração (vem do token)
  trainerId: string;
  role: Role;
}

export class ChangeTrainerRoleUseCase {
  constructor(private trainerRepository: ITrainerRepository) {}

  async execute({ actorId, trainerId, role }: ChangeTrainerRoleInput): Promise<Trainer> {
    // Evita que o GYM_LEADER se rebaixe sem querer e o sistema fique sem administrador
    if (actorId === trainerId) {
      throw new ForbiddenError('Você não pode alterar o seu próprio papel');
    }

    const updated = await this.trainerRepository.updateRole(trainerId, role);
    if (!updated) throw new NotFoundError('Treinador não encontrado');
    return updated;
  }
}
