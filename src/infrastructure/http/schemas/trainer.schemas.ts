import { z } from 'zod';
import { ROLES } from '@domain/entities/Role';

export const trainerIdParamSchema = z.object({
  id: z.string().uuid('id deve ser um UUID válido'),
});

export const listTrainersQuerySchema = z.object({
  city: z.string().trim().min(1).max(100).optional(),
});

export const trainerName = z.string().trim().min(1, 'name é obrigatório').max(150);
export const trainerEmail = z
  .string()
  .trim()
  .toLowerCase()
  .max(255)
  .email('e-mail inválido');
export const trainerCity = z.string().trim().min(1, 'city é obrigatório').max(100);

// Campos fora do schema (ex.: role, passwordHash) são descartados pelo Zod:
// ninguém consegue se promover a GYM_LEADER mandando "role" no body.
export const updateTrainerBodySchema = z
  .object({ name: trainerName, email: trainerEmail, city: trainerCity })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Informe ao menos um campo: name, email ou city',
  });

export const changeRoleBodySchema = z.object({
  role: z.enum(ROLES, { message: `role deve ser ${ROLES.join(' ou ')}` }),
});
