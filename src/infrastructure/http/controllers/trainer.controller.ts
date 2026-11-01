import { Request, Response } from 'express';
import { CreateTrainerUseCase } from '@application/use-cases/trainer/CreateTrainer';
import { ListTrainersUseCase } from '@application/use-cases/trainer/ListTrainers';
import { GetTrainerByIdUseCase } from '@application/use-cases/trainer/GetTrainerById';
import { UpdateTrainerUseCase } from '@application/use-cases/trainer/UpdateTrainer';
import { DeleteTrainerUseCase } from '@application/use-cases/trainer/DeleteTrainer';

// O body já chega validado e normalizado pelo Zod (middleware validate).
export class TrainerController {
  constructor(
    private createTrainer: CreateTrainerUseCase,
    private listTrainers: ListTrainersUseCase,
    private getTrainerById: GetTrainerByIdUseCase,
    private updateTrainer: UpdateTrainerUseCase,
    private deleteTrainer: DeleteTrainerUseCase,
  ) {}

  create = async (req: Request, res: Response): Promise<Response> => {
    return res.status(201).json(await this.createTrainer.execute(req.body));
  };

  list = async (req: Request, res: Response): Promise<Response> => {
    const city = typeof req.query.city === 'string' ? req.query.city : undefined;
    return res.status(200).json(await this.listTrainers.execute(city));
  };

  getById = async (req: Request, res: Response): Promise<Response> => {
    const trainer = await this.getTrainerById.execute(String(req.params.id));
    return res.status(200).json(trainer);
  };

  update = async (req: Request, res: Response): Promise<Response> => {
    const trainer = await this.updateTrainer.execute(
      String(req.params.id),
      req.body,
    );
    return res.status(200).json(trainer);
  };

  delete = async (req: Request, res: Response): Promise<Response> => {
    await this.deleteTrainer.execute(String(req.params.id));
    return res.status(204).send();
  };
}
