import { Request, Response } from 'express';
import ConflitError from '@domain/errors/ConflitError';
import NotFoundError from '@domain/errors/NotFoundError';
import ValidationError from '@domain/errors/ValidationError';
import { CreateTrainerUseCase } from '@application/use-cases/trainer-use-cases/CreateTrainer';
import { ListTrainersUseCase } from '@application/use-cases/trainer-use-cases/ListTrainers';
import { GetTrainerByIdUseCase } from '@application/use-cases/trainer-use-cases/GetTrainerByID';
import { UpdateTrainerUseCase } from '@application/use-cases/trainer-use-cases/UpdateTrainer';
import { DeleteTrainerUseCase } from '@application/use-cases/trainer-use-cases/DeleteTrainer';

export class TrainerController {
  constructor(
    private createTrainer: CreateTrainerUseCase,
    private listTrainers: ListTrainersUseCase,
    private getTrainerById: GetTrainerByIdUseCase,
    private updateTrainer: UpdateTrainerUseCase,
    private deleteTrainer: DeleteTrainerUseCase,
  ) {}

  private handleError(error: unknown, res: Response): Response {
    if (error instanceof ValidationError) {
      return res.status(400).json({ error: error.message });
    }
    if (error instanceof NotFoundError) {
      return res.status(404).json({ error: error.message });
    }
    if (error instanceof ConflitError) {
      return res.status(409).json({ error: error.message });
    }
    console.error(error);
    return res.status(500).json({ error: 'Erro interno do servidor' });
  }

  create = async (req: Request, res: Response): Promise<Response> => {
    try {
      const { name, email, city } = req.body ?? {};
      const trainer = await this.createTrainer.execute({ name, email, city });
      return res.status(201).json(trainer);
    } catch (error) {
      return this.handleError(error, res);
    }
  };

  list = async (req: Request, res: Response): Promise<Response> => {
    try {
      const city =
        typeof req.query.city === 'string' ? req.query.city : undefined;
      const trainers = await this.listTrainers.execute(city);
      return res.status(200).json(trainers);
    } catch (error) {
      return this.handleError(error, res);
    }
  };

  getById = async (req: Request, res: Response): Promise<Response> => {
    try {
      const trainer = await this.getTrainerById.execute(String(req.params.id));
      return res.status(200).json(trainer);
    } catch (error) {
      return this.handleError(error, res);
    }
  };

  update = async (req: Request, res: Response): Promise<Response> => {
    try {
      const { name, email, city } = req.body ?? {};
      const trainer = await this.updateTrainer.execute({
        id: String(req.params.id),
        name,
        email,
        city,
      });
      return res.status(200).json(trainer);
    } catch (error) {
      return this.handleError(error, res);
    }
  };

  delete = async (req: Request, res: Response): Promise<Response> => {
    try {
      await this.deleteTrainer.execute(String(req.params.id));
      return res.status(204).send();
    } catch (error) {
      return this.handleError(error, res);
    }
  };
}
