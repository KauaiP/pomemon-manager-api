import { CapturePokemonUseCase } from '@application/use-cases/capture/CapturePokemon';
import { GetTrainerTeamUseCase } from '@application/use-cases/capture/GetTrainerTeam';
import { PrismaPokemonRepository } from '@infrastructure/database/prismaPokemonRepository';
import { PrismaTrainerPokemonRepository } from '@infrastructure/database/prismaTrainerPokemonRepository';
import { PrismaTrainerRepository } from '@infrastructure/database/prismaTrainerRepository';
import { CaptureController } from '@infrastructure/http/controllers/capture.controller';
import { PokeApiGateway } from '@infrastructure/providers/PokeApiGateway';

export function makeCaptureController(): CaptureController {
  const trainerRepository = new PrismaTrainerRepository();
  const trainerPokemonRepository = new PrismaTrainerPokemonRepository();

  return new CaptureController(
    new CapturePokemonUseCase(
      trainerRepository,
      new PrismaPokemonRepository(),
      trainerPokemonRepository,
      new PokeApiGateway(),
    ),
    new GetTrainerTeamUseCase(trainerRepository, trainerPokemonRepository),
  );
}
