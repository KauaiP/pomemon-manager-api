// Perfis de acesso. GYM_LEADER é o papel de administrador.
export const ROLES = ['TRAINER', 'GYM_LEADER'] as const;
export type Role = (typeof ROLES)[number];
