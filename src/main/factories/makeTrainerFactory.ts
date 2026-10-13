import { TrainerController } from '@infrastructure/http/controllers/trainer.controller';
import { CreateTrainerUseCase } from '@application/use-cases/trainer-use-cases/CreateTrainer';
import { ListTrainersUseCase } from '@application/use-cases/trainer-use-cases/ListTrainers';
import { GetTrainerByIdUseCase } from '@application/use-cases/trainer-use-cases/GetTrainerByID';
import { UpdateTrainerUseCase } from '@application/use-cases/trainer-use-cases/UpdateTrainer';
import { DeleteTrainerUseCase } from '@application/use-cases/trainer-use-cases/DeleteTrainer';
import { PrismaTrainerRepository } from '@infrastructure/database/prismaTrainerRepository';

export function makeTrainerController(): TrainerController {
  const trainerRepository = new PrismaTrainerRepository();

  return new TrainerController(
    new CreateTrainerUseCase(trainerRepository),
    new ListTrainersUseCase(trainerRepository),
    new GetTrainerByIdUseCase(trainerRepository),
    new UpdateTrainerUseCase(trainerRepository),
    new DeleteTrainerUseCase(trainerRepository),
  );
}
