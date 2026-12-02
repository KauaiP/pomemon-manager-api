import { Role } from '@domain/entities/Role';

// Adiciona req.user, preenchido pelo middleware ensureAuthenticated
declare global {
  namespace Express {
    interface Request {
      user?: { id: string; role: Role };
    }
  }
}

export {};
