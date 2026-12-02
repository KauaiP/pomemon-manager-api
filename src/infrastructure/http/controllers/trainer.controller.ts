import { Request, Response } from 'express';
import { toPublicTrainerDTO, toTrainerDTO } from '@application/dtos/trainer.dto';
import { ListTrainersUseCase } from '@application/use-cases/trainer/ListTrainers';
import { GetTrainerByIdUseCase } from '@application/use-cases/trainer/GetTrainerById';
import { UpdateTrainerUseCase } from '@application/use-cases/trainer/UpdateTrainer';
import { DeleteTrainerUseCase } from '@application/use-cases/trainer/DeleteTrainer';
import { ChangeTrainerRoleUseCase } from '@application/use-cases/trainer/ChangeTrainerRole';
import { GetTrainerTeamUseCase } from '@application/use-cases/capture/GetTrainerTeam';

// O body já chega validado e normalizado pelo Zod (middleware validate).
export class TrainerController {
  constructor(
    private listTrainers: ListTrainersUseCase,
    private getTrainerById: GetTrainerByIdUseCase,
    private updateTrainer: UpdateTrainerUseCase,
    private deleteTrainer: DeleteTrainerUseCase,
    private changeTrainerRole: ChangeTrainerRoleUseCase,
    private getTrainerTeam: GetTrainerTeamUseCase,
  ) {}

  // Rotas públicas devolvem o perfil público (sem e-mail)
  list = async (req: Request, res: Response): Promise<Response> => {
    const city = typeof req.query.city === 'string' ? req.query.city : undefined;
    const trainers = await this.listTrainers.execute(city);
    return res.status(200).json(trainers.map(toPublicTrainerDTO));
  };

  getById = async (req: Request, res: Response): Promise<Response> => {
    const trainer = await this.getTrainerById.execute(String(req.params.id));
    return res.status(200).json(toPublicTrainerDTO(trainer));
  };

  team = async (req: Request, res: Response): Promise<Response> => {
    return res.status(200).json(await this.getTrainerTeam.execute(String(req.params.id)));
  };

  update = async (req: Request, res: Response): Promise<Response> => {
    const trainer = await this.updateTrainer.execute(String(req.params.id), req.body);
    return res.status(200).json(toTrainerDTO(trainer));
  };

  delete = async (req: Request, res: Response): Promise<Response> => {
    await this.deleteTrainer.execute(String(req.params.id));
    return res.status(204).send();
  };

  changeRole = async (req: Request, res: Response): Promise<Response> => {
    const trainer = await this.changeTrainerRole.execute({
      actorId: String(req.user?.id),
      trainerId: String(req.params.id),
      role: req.body.role,
    });
    return res.status(200).json(toTrainerDTO(trainer));
  };
}
