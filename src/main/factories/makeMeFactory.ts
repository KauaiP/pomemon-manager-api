import { GetTrainerByIdUseCase } from '@application/use-cases/trainer/GetTrainerById';
import { GetTrainerTeamUseCase } from '@application/use-cases/capture/GetTrainerTeam';
import { CapturePokemonUseCase } from '@application/use-cases/capture/CapturePokemon';
import { ReleasePokemonUseCase } from '@application/use-cases/capture/ReleasePokemon';
import { MeController } from '@infrastructure/http/controllers/me.controller';
import { AppContainer } from '@main/container';

export function makeMeController(c: AppContainer): MeController {
  return new MeController(
    new GetTrainerByIdUseCase(c.trainerRepository),
    new GetTrainerTeamUseCase(c.trainerRepository, c.trainerPokemonRepository),
    new CapturePokemonUseCase(
      c.trainerRepository,
      c.pokemonRepository,
      c.trainerPokemonRepository,
      c.pokeApiGateway,
    ),
    new ReleasePokemonUseCase(c.trainerPokemonRepository),
  );
}
