import { CreateTrainerUseCase } from '@application/use-cases/trainer/CreateTrainer';
import { ListTrainersUseCase } from '@application/use-cases/trainer/ListTrainers';
import { GetTrainerByIdUseCase } from '@application/use-cases/trainer/GetTrainerById';
import { UpdateTrainerUseCase } from '@application/use-cases/trainer/UpdateTrainer';
import { DeleteTrainerUseCase } from '@application/use-cases/trainer/DeleteTrainer';
import { PrismaTrainerRepository } from '@infrastructure/database/prismaTrainerRepository';
import { TrainerController } from '@infrastructure/http/controllers/trainer.controller';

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
