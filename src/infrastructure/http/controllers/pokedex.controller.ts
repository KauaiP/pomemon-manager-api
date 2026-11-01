import { Request, Response } from 'express';
import { SearchPokedexUseCase } from '@application/use-cases/pokedex/SearchPokedex';

// Sem try/catch: no Express 5 erros de funções async vão para o errorHandler global.
export class PokedexController {
  constructor(private searchPokedex: SearchPokedexUseCase) {}

  search = async (req: Request, res: Response): Promise<Response> => {
    const pokemon = await this.searchPokedex.execute(String(req.query.name));
    return res.status(200).json(pokemon);
  };
}
