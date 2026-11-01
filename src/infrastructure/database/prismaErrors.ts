// Códigos de erro do Prisma usados nos repositórios
export const PRISMA_UNIQUE_VIOLATION = 'P2002'; // valor duplicado em campo @unique
export const PRISMA_NOT_FOUND = 'P2025'; // update/delete sem registro

export const prismaErrorCode = (error: unknown): string | undefined =>
  typeof error === 'object' && error !== null
    ? (error as { code?: string }).code
    : undefined;
