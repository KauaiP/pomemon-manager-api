import { makeInMemoryContainer } from '@main/containers/inMemoryContainer';

// Cria um treinador direto no repositório (sem passar pela API)
export async function createTrainer(
  container: ReturnType<typeof makeInMemoryContainer>,
  overrides: Partial<{
    name: string;
    email: string;
    city: string;
    password: string;
  }> = {},
) {
  const password = overrides.password ?? 'pikachu123';
  return container.trainerRepository.create({
    name: overrides.name ?? 'Ash',
    email: overrides.email ?? `ash${Math.random().toString(36).slice(2)}@pallet.com`,
    city: overrides.city ?? 'Pallet',
    passwordHash: await container.passwordHasher.hash(password),
  });
}
