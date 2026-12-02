import { Request, Response } from 'express';
import { toTrainerDTO } from '@application/dtos/trainer.dto';
import { GetTrainerByIdUseCase } from '@application/use-cases/trainer/GetTrainerById';
import { GetTrainerTeamUseCase } from '@application/use-cases/capture/GetTrainerTeam';
import { CapturePokemonUseCase } from '@application/use-cases/capture/CapturePokemon';
import { ReleasePokemonUseCase } from '@application/use-cases/capture/ReleasePokemon';
import { UnauthorizedError } from '@domain/errors/UnauthorizedError';

// Todas as rotas /me usam o id que veio do token, nunca da URL ou do body.
const currentTrainerId = (req: Request): string => {
  if (!req.user) throw new UnauthorizedError('Token não informado');
  return req.user.id;
};

export class MeController {
  constructor(
    private getTrainerById: GetTrainerByIdUseCase,
    private getTrainerTeam: GetTrainerTeamUseCase,
    private capturePokemon: CapturePokemonUseCase,
    private releasePokemon: ReleasePokemonUseCase,
  ) {}

  profile = async (req: Request, res: Response): Promise<Response> => {
    const trainer = await this.getTrainerById.execute(currentTrainerId(req));
    return res.status(200).json(toTrainerDTO(trainer));
  };

  team = async (req: Request, res: Response): Promise<Response> => {
    return res.status(200).json(await this.getTrainerTeam.execute(currentTrainerId(req)));
  };

  catch = async (req: Request, res: Response): Promise<Response> => {
    const capture = await this.capturePokemon.execute({
      trainerId: currentTrainerId(req),
      pokemonName: req.body.pokemonName,
    });
    return res.status(201).json(capture);
  };

  release = async (req: Request, res: Response): Promise<Response> => {
    await this.releasePokemon.execute({
      trainerId: currentTrainerId(req),
      captureId: String(req.params.captureId),
    });
    return res.status(204).send();
  };
}
