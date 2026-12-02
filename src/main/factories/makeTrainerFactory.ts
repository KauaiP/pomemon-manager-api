import { ListTrainersUseCase } from '@application/use-cases/trainer/ListTrainers';
import { GetTrainerByIdUseCase } from '@application/use-cases/trainer/GetTrainerById';
import { UpdateTrainerUseCase } from '@application/use-cases/trainer/UpdateTrainer';
import { DeleteTrainerUseCase } from '@application/use-cases/trainer/DeleteTrainer';
import { ChangeTrainerRoleUseCase } from '@application/use-cases/trainer/ChangeTrainerRole';
import { GetTrainerTeamUseCase } from '@application/use-cases/capture/GetTrainerTeam';
import { TrainerController } from '@infrastructure/http/controllers/trainer.controller';
import { AppContainer } from '@main/container';

export function makeTrainerController(c: AppContainer): TrainerController {
  return new TrainerController(
    new ListTrainersUseCase(c.trainerRepository),
    new GetTrainerByIdUseCase(c.trainerRepository),
    new UpdateTrainerUseCase(c.trainerRepository),
    new DeleteTrainerUseCase(c.trainerRepository),
    new ChangeTrainerRoleUseCase(c.trainerRepository),
    new GetTrainerTeamUseCase(c.trainerRepository, c.trainerPokemonRepository),
  );
}
