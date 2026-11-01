import { Request, Response } from 'express';
import { ListPokemonsUseCase } from '@application/use-cases/pokemon/ListPokemons';
import { GetPokemonByIdUseCase } from '@application/use-cases/pokemon/GetPokemonById';
import { ImportPokemonUseCase } from '@application/use-cases/pokemon/ImportPokemon';
import { DeletePokemonUseCase } from '@application/use-cases/pokemon/DeletePokemon';

export class PokemonController {
  constructor(
    private listPokemons: ListPokemonsUseCase,
    private getPokemonById: GetPokemonByIdUseCase,
    private importPokemon: ImportPokemonUseCase,
    private deletePokemon: DeletePokemonUseCase,
  ) {}

  list = async (req: Request, res: Response): Promise<Response> => {
    const type = typeof req.query.type === 'string' ? req.query.type : undefined;
    return res.status(200).json(await this.listPokemons.execute(type));
  };

  getById = async (req: Request, res: Response): Promise<Response> => {
    const pokemon = await this.getPokemonById.execute(Number(req.params.id));
    return res.status(200).json(pokemon);
  };

  import = async (req: Request, res: Response): Promise<Response> => {
    const pokemon = await this.importPokemon.execute(String(req.params.nameOrId));
    return res.status(201).json(pokemon);
  };

  delete = async (req: Request, res: Response): Promise<Response> => {
    await this.deletePokemon.execute(Number(req.params.id));
    return res.status(204).send();
  };
}
