import { beforeEach, describe, expect, it } from 'vitest';
import { CapturePokemonUseCase } from '@application/use-cases/capture/CapturePokemon';
import { ReleasePokemonUseCase } from '@application/use-cases/capture/ReleasePokemon';
import { ForbiddenError } from '@domain/errors/ForbiddenError';
import { NotFoundError } from '@domain/errors/NotFoundError';
import {
  InMemoryContainer,
  makeInMemoryContainer,
} from '@main/containers/inMemoryContainer';
import { createTrainer } from '../helpers/factories';

describe('ReleasePokemon (caso de uso)', () => {
  let c: InMemoryContainer;
  let capture: CapturePokemonUseCase;
  let sut: ReleasePokemonUseCase;

  beforeEach(() => {
    c = makeInMemoryContainer();
    capture = new CapturePokemonUseCase(
      c.trainerRepository,
      c.pokemonRepository,
      c.trainerPokemonRepository,
      c.pokeApiGateway,
    );
    sut = new ReleasePokemonUseCase(c.trainerPokemonRepository);
  });

  it('o dono solta o Pokémon e a vaga no time é liberada', async () => {
    const ash = await createTrainer(c);
    const pikachu = await capture.execute({ trainerId: ash.id, pokemonName: 'pikachu' });

    await sut.execute({ trainerId: ash.id, captureId: pikachu.id });

    expect(await c.trainerPokemonRepository.findActiveByTrainer(ash.id)).toHaveLength(0);
    // O Pokémon continua no catálogo
    expect(await c.pokemonRepository.findById(25)).not.toBeNull();
  });

  it('depois de soltar, um time cheio volta a aceitar captura', async () => {
    const ash = await createTrainer(c);
    const captures = [];
    for (let i = 0; i < 6; i++)
      captures.push(await capture.execute({ trainerId: ash.id, pokemonName: 'eevee' }));

    await sut.execute({ trainerId: ash.id, captureId: captures[0].id });
    const again = await capture.execute({ trainerId: ash.id, pokemonName: 'mewtwo' });

    expect(again.pokemon.name).toBe('mewtwo');
  });

  it('outro treinador não pode soltar (403) e o Pokémon continua no time do dono', async () => {
    const ash = await createTrainer(c);
    const misty = await createTrainer(c, { name: 'Misty' });
    const pikachu = await capture.execute({ trainerId: ash.id, pokemonName: 'pikachu' });

    const promise = sut.execute({ trainerId: misty.id, captureId: pikachu.id });

    await expect(promise).rejects.toBeInstanceOf(ForbiddenError);
    expect(await c.trainerPokemonRepository.findActiveByTrainer(ash.id)).toHaveLength(1);
  });

  it('captura inexistente dá 404', async () => {
    const ash = await createTrainer(c);

    await expect(
      sut.execute({
        trainerId: ash.id,
        captureId: '00000000-0000-4000-8000-000000000000',
      }),
    ).rejects.toBeInstanceOf(NotFoundError);
  });
});
