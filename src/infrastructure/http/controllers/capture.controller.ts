import { Request, Response } from 'express';
import { CapturePokemonUseCase } from '@application/use-cases/capture/CapturePokemon';
import { GetTrainerTeamUseCase } from '@application/use-cases/capture/GetTrainerTeam';

export class CaptureController {
  constructor(
    private capturePokemon: CapturePokemonUseCase,
    private getTrainerTeam: GetTrainerTeamUseCase,
  ) {}

  capture = async (req: Request, res: Response): Promise<Response> => {
    const capture = await this.capturePokemon.execute({
      trainerId: String(req.params.trainerId),
      pokemonName: req.body.pokemonName,
    });
    return res.status(201).json(capture);
  };

  team = async (req: Request, res: Response): Promise<Response> => {
    const team = await this.getTrainerTeam.execute(
      String(req.params.trainerId),
    );
    return res.status(200).json(team);
  };
}
