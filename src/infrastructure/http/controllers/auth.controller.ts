import { Request, Response } from 'express';
import { toTrainerDTO } from '@application/dtos/trainer.dto';
import { RegisterTrainerUseCase } from '@application/use-cases/auth/RegisterTrainer';
import { LoginUseCase } from '@application/use-cases/auth/Login';
import { RefreshSessionUseCase } from '@application/use-cases/auth/RefreshSession';
import { LogoutUseCase } from '@application/use-cases/auth/Logout';

export class AuthController {
  constructor(
    private registerTrainer: RegisterTrainerUseCase,
    private login: LoginUseCase,
    private refreshSession: RefreshSessionUseCase,
    private logout: LogoutUseCase,
  ) {}

  register = async (req: Request, res: Response): Promise<Response> => {
    const trainer = await this.registerTrainer.execute(req.body);
    return res.status(201).json(toTrainerDTO(trainer));
  };

  signIn = async (req: Request, res: Response): Promise<Response> => {
    const { email, password } = req.body;
    return res.status(200).json(await this.login.execute(email, password));
  };

  refresh = async (req: Request, res: Response): Promise<Response> => {
    return res.status(200).json(await this.refreshSession.execute(req.body.refreshToken));
  };

  signOut = async (req: Request, res: Response): Promise<Response> => {
    await this.logout.execute(req.body.refreshToken);
    return res.status(204).send();
  };
}
