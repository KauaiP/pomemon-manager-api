import { Role } from '@domain/entities/Role';
import { Trainer } from '@domain/entities/Trainer';

// O que sai no JSON. Campos são copiados um a um: nada entra por acidente
// (o hash da senha nunca está aqui).

/** Dados completos: para o próprio treinador e para o GYM_LEADER. */
export interface TrainerDTO {
  id: string;
  name: string;
  email: string;
  city: string;
  role: Role;
  createdAt: Date;
}

/** Perfil público: rotas abertas não expõem o e-mail. */
export interface PublicTrainerDTO {
  id: string;
  name: string;
  city: string;
  role: Role;
}

export const toTrainerDTO = (trainer: Trainer): TrainerDTO => ({
  id: trainer.id,
  name: trainer.name,
  email: trainer.email,
  city: trainer.city,
  role: trainer.role,
  createdAt: trainer.createdAt,
});

export const toPublicTrainerDTO = (trainer: Trainer): PublicTrainerDTO => ({
  id: trainer.id,
  name: trainer.name,
  city: trainer.city,
  role: trainer.role,
});
