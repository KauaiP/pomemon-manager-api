import { z } from 'zod';

export const trainerIdParamSchema = z.object({
  id: z.string().uuid('id deve ser um UUID válido'),
});

export const listTrainersQuerySchema = z.object({
  city: z.string().trim().min(1).max(100).optional(),
});

const name = z.string().trim().min(1, 'name é obrigatório').max(150);
const email = z.string().trim().toLowerCase().max(255).email('e-mail inválido');
const city = z.string().trim().min(1, 'city é obrigatório').max(100);

export const createTrainerBodySchema = z.object({ name, email, city });

export const updateTrainerBodySchema = z
  .object({ name, email, city })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Informe ao menos um campo: name, email ou city',
  });
