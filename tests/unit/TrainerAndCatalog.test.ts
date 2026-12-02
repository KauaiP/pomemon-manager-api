import { beforeEach, describe, expect, it } from 'vitest';
import { GetTrainerTeamUseCase } from '@application/use-cases/capture/GetTrainerTeam';
import { CapturePokemonUseCase } from '@application/use-cases/capture/CapturePokemon';
import { ImportPokemonUseCase } from '@application/use-cases/pokemon/ImportPokemon';
import { DeletePokemonUseCase } from '@application/use-cases/pokemon/DeletePokemon';
import { ChangeTrainerRoleUseCase } from '@application/use-cases/trainer/ChangeTrainerRole';
import { ConflictError } from '@domain/errors/ConflictError';
import { ForbiddenError } from '@domain/errors/ForbiddenError';
import { NotFoundError } from '@domain/errors/NotFoundError';
import {
  InMemoryContainer,
  makeInMemoryContainer,
} from '@main/containers/inMemoryContainer';
import { createTrainer } from '../helpers/factories';

describe('Treinador e catálogo (casos de uso)', () => {
  let c: InMemoryContainer;

  beforeEach(() => {
    c = makeInMemoryContainer();
  });

  describe('ChangeTrainerRole', () => {
    it('promove outro treinador a GYM_LEADER', async () => {
      const brock = await createTrainer(c, { name: 'Brock' });
      const misty = await createTrainer(c, { name: 'Misty' });
      const sut = new ChangeTrainerRoleUseCase(c.trainerRepository);

      const updated = await sut.execute({
        actorId: brock.id,
        trainerId: misty.id,
        role: 'GYM_LEADER',
      });

      expect(updated.role).toBe('GYM_LEADER');
    });

    it('ninguém altera o próprio papel (403)', async () => {
      const brock = await createTrainer(c, { name: 'Brock' });
      const sut = new ChangeTrainerRoleUseCase(c.trainerRepository);

      await expect(
        sut.execute({ actorId: brock.id, trainerId: brock.id, role: 'TRAINER' }),
      ).rejects.toBeInstanceOf(ForbiddenError);
    });

    it('treinador inexistente dá 404', async () => {
      const brock = await createTrainer(c, { name: 'Brock' });
      const sut = new ChangeTrainerRoleUseCase(c.trainerRepository);

      await expect(
        sut.execute({
          actorId: brock.id,
          trainerId: '00000000-0000-4000-8000-000000000000',
          role: 'GYM_LEADER',
        }),
      ).rejects.toBeInstanceOf(NotFoundError);
    });
  });

  describe('GetTrainerTeam', () => {
    it('mostra o tamanho do time e o limite', async () => {
      const ash = await createTrainer(c);
      const capture = new CapturePokemonUseCase(
        c.trainerRepository,
        c.pokemonRepository,
        c.trainerPokemonRepository,
        c.pokeApiGateway,
      );
      await capture.execute({ trainerId: ash.id, pokemonName: 'pikachu' });
      await capture.execute({ trainerId: ash.id, pokemonName: 'eevee' });

      const team = await new GetTrainerTeamUseCase(
        c.trainerRepository,
        c.trainerPokemonRepository,
      ).execute(ash.id);

      expect(team).toMatchObject({ trainerName: 'Ash', size: 2, maxSize: 6 });
      expect(team.pokemons.map((p) => p.pokemon.name)).toEqual(['pikachu', 'eevee']);
    });
  });

  describe('Catálogo', () => {
    it('importa da PokéAPI e recusa importar o mesmo Pokémon duas vezes (409)', async () => {
      const sut = new ImportPokemonUseCase(c.pokemonRepository, c.pokeApiGateway);

      const pikachu = await sut.execute('pikachu');

      expect(pikachu.id).toBe(25);
      await expect(sut.execute('25')).rejects.toBeInstanceOf(ConflictError);
    });

    it('não apaga do catálogo um Pokémon que está no time de alguém (409)', async () => {
      const ash = await createTrainer(c);
      await new CapturePokemonUseCase(
        c.trainerRepository,
        c.pokemonRepository,
        c.trainerPokemonRepository,
        c.pokeApiGateway,
      ).execute({ trainerId: ash.id, pokemonName: 'pikachu' });

      await expect(
        new DeletePokemonUseCase(c.pokemonRepository).execute(25),
      ).rejects.toBeInstanceOf(ConflictError);
    });
  });
});
