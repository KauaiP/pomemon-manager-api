import { CapturePokemonUseCase } from '@application/use-cases/capture/CapturePokemon';
import { GetTrainerTeamUseCase } from '@application/use-cases/capture/GetTrainerTeam';
import { PrismaCaptureRepository } from '@infrastructure/database/prismaCaptureRepository';
import { PrismaTrainerRepository } from '@infrastructure/database/prismaTrainerRepository';
import { CaptureController } from '@infrastructure/http/controllers/capture.controller';
import { PokeApiGateway } from '@infrastructure/providers/PokeApiGateway';

export function makeCaptureController(): CaptureController {
  const trainerRepository = new PrismaTrainerRepository();
  const captureRepository = new PrismaCaptureRepository();
  const pokeApiGateway = new PokeApiGateway();

  return new CaptureController(
    new CapturePokemonUseCase(
      trainerRepository,
      captureRepository,
      pokeApiGateway,
    ),
    new GetTrainerTeamUseCase(trainerRepository, captureRepository),
  );
}
