import { beforeEach, describe, expect, it } from 'vitest';
import { CapturePokemonUseCase } from '@application/use-cases/capture/CapturePokemon';
import { AppError } from '@domain/errors/app-error';
import { NotFoundError } from '@domain/errors/NotFoundError';
import { MAX_ACTIVE_TEAM_SIZE } from '@domain/rules/team.rules';
import {
  InMemoryContainer,
  makeInMemoryContainer,
} from '@main/containers/inMemoryContainer';
import { createTrainer } from '../helpers/factories';

describe('CapturePokemon (caso de uso)', () => {
  let c: InMemoryContainer;
  let sut: CapturePokemonUseCase; // sut = "system under test", o que está sendo testado

  beforeEach(() => {
    c = makeInMemoryContainer();
    sut = new CapturePokemonUseCase(
      c.trainerRepository,
      c.pokemonRepository,
      c.trainerPokemonRepository,
      c.pokeApiGateway,
    );
  });

  it('captura um Pokémon e coloca no time ativo do treinador', async () => {
    const ash = await createTrainer(c);

    const capture = await sut.execute({ trainerId: ash.id, pokemonName: 'pikachu' });

    expect(capture.trainerId).toBe(ash.id);
    expect(capture.isActive).toBe(true);
    expect(capture.pokemon.name).toBe('pikachu');
    expect(capture.pokemon.stats.speed).toBe(90);
    expect(await c.trainerPokemonRepository.findActiveByTrainer(ash.id)).toHaveLength(1);
  });

  it('busca na PokéAPI e salva no catálogo quando o Pokémon ainda não está lá', async () => {
    const ash = await createTrainer(c);

    await sut.execute({ trainerId: ash.id, pokemonName: 'charmander' });

    expect(c.pokeApiGateway.calls).toBe(1);
    expect(await c.pokemonRepository.findById(4)).not.toBeNull();
  });

  it('reaproveita o catálogo: não chama a PokéAPI de novo nem duplica o Pokémon', async () => {
    const ash = await createTrainer(c);
    const misty = await createTrainer(c, { name: 'Misty' });

    await sut.execute({ trainerId: ash.id, pokemonName: 'squirtle' });
    await sut.execute({ trainerId: misty.id, pokemonName: 'Squirtle' });

    expect(c.pokeApiGateway.calls).toBe(1);
    expect(c.pokemonRepository.items).toHaveLength(1);
    expect(c.trainerPokemonRepository.items).toHaveLength(2);
  });

  it(`aceita até ${MAX_ACTIVE_TEAM_SIZE} Pokémon e recusa o 7º com erro 422`, async () => {
    const ash = await createTrainer(c);
    const six = ['bulbasaur', 'charmander', 'squirtle', 'pikachu', 'eevee', 'snorlax'];
    for (const name of six) await sut.execute({ trainerId: ash.id, pokemonName: name });

    const seventh = sut.execute({ trainerId: ash.id, pokemonName: 'mewtwo' });

    await expect(seventh).rejects.toBeInstanceOf(AppError);
    await expect(seventh).rejects.toMatchObject({ statusCode: 422 });
    expect(await c.trainerPokemonRepository.findActiveByTrainer(ash.id)).toHaveLength(6);
  });

  it('não deixa furar o limite com várias capturas ao mesmo tempo', async () => {
    const ash = await createTrainer(c);

    const results = await Promise.allSettled(
      Array.from({ length: 10 }, () =>
        sut.execute({ trainerId: ash.id, pokemonName: 'eevee' }),
      ),
    );

    expect(results.filter((r) => r.status === 'fulfilled')).toHaveLength(6);
    expect(results.filter((r) => r.status === 'rejected')).toHaveLength(4);
  });

  it('o limite é por treinador: o time cheio de um não afeta o outro', async () => {
    const ash = await createTrainer(c);
    const misty = await createTrainer(c, { name: 'Misty' });
    for (let i = 0; i < 6; i++)
      await sut.execute({ trainerId: ash.id, pokemonName: 'pikachu' });

    const capture = await sut.execute({ trainerId: misty.id, pokemonName: 'pikachu' });

    expect(capture.trainerId).toBe(misty.id);
  });

  it('dá 404 para treinador inexistente, sem gastar chamada à PokéAPI', async () => {
    const promise = sut.execute({
      trainerId: '00000000-0000-4000-8000-000000000000',
      pokemonName: 'pikachu',
    });

    await expect(promise).rejects.toBeInstanceOf(NotFoundError);
    expect(c.pokeApiGateway.calls).toBe(0);
  });

  it('dá 404 para Pokémon que não existe na PokéAPI', async () => {
    const ash = await createTrainer(c);

    const promise = sut.execute({ trainerId: ash.id, pokemonName: 'agumon' });

    await expect(promise).rejects.toMatchObject({ statusCode: 404 });
    expect(c.trainerPokemonRepository.items).toHaveLength(0);
  });
});
