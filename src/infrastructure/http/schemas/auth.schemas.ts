import { z } from 'zod';
import { trainerCity, trainerEmail, trainerName } from './trainer.schemas';

// O bcrypt só considera os primeiros 72 bytes da senha
const password = z
  .string()
  .min(8, 'a senha precisa ter pelo menos 8 caracteres')
  .refine(
    (value) => Buffer.byteLength(value) <= 72,
    'a senha pode ter no máximo 72 bytes',
  )
  .regex(/[A-Za-z]/, 'a senha precisa ter pelo menos uma letra')
  .regex(/[0-9]/, 'a senha precisa ter pelo menos um número');

export const registerBodySchema = z.object({
  name: trainerName,
  email: trainerEmail,
  city: trainerCity,
  password,
});

// No login não repetimos as regras de senha: só dizemos "inválido"
export const loginBodySchema = z.object({
  email: trainerEmail,
  password: z.string().min(1, 'informe a senha').max(200),
});

export const refreshTokenBodySchema = z.object({
  refreshToken: z.string().min(1, 'informe o refreshToken').max(200),
});
