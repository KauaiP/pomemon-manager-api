/* eslint-disable prettier/prettier */
import { Request, Response } from 'express';
import { ListPokemonsUseCase } from '@application/use-cases/pokemon-use-cases/ListPokemons';
import { CreatePokemonUseCase } from '@application/use-cases/pokemon-use-cases/CreatePokemons';
import { getByIdUseCase } from '@application/use-cases/pokemon-use-cases/GetByIdPokemon';
import { DeletePokemonUseCase } from '@application/use-cases/pokemon-use-cases/DeletePokemon';
import { UpdatePokemonUseCase } from '@application/use-cases/pokemon-use-cases/UpdatePokemon';
import { UpdatePokemonLevelUseCase } from '@application/use-cases/pokemon-use-cases/UpdatePokemonLevel';
import { ImportPokemonFromPokeApiUseCase } from '@application/use-cases/pokemon-use-cases/ImportPokemonFromPokeApi';

export class PokemonController {
  constructor(
    private listPokemonsUseCase: ListPokemonsUseCase,
    private createPokemonUseCase: CreatePokemonUseCase,
    private getByIdPokemon: getByIdUseCase,
    private deletePokemon: DeletePokemonUseCase,
    private updatePokemon: UpdatePokemonUseCase,
    private updatePokemonLevel: UpdatePokemonLevelUseCase,
    private importPokemonFromPokeApi: ImportPokemonFromPokeApiUseCase
  ) {}

  async create(req: Request, res: Response): Promise<Response> {
      const { id, name, type, hp, level } = req.body;
      // eslint-disable-next-line prettier/prettier
      const pokemon = await this.createPokemonUseCase.execute({ id, name, type, hp, level });

      return res.status(201).json({
        message: 'Pokemon criado com sucesso!',
        data: { id: pokemon.id, name: pokemon.name, type: pokemon.type, hp: pokemon.hp, level: pokemon.level },
      });
  }

  async list(req: Request, res: Response): Promise<Response> {
    const pokemons = await this.listPokemonsUseCase.execute();

    const formattedPokemons = pokemons.map((p) => ({
      id: p.id,
      name: p.name,
      type: p.type,
      hp: p.hp,
      level: p.level
    }));

    return res.status(200).json({ data: formattedPokemons });
  }

  async getById(req: Request, res: Response): Promise<Response> {
      const { id } = req.params;
      const pokemon = await this.getByIdPokemon.execute(String(id));

      return res.status(200).json({
        message: "Pokemon encontrado com sucesso",
        data: pokemon
      });
  }

  async delete(req: Request, res: Response): Promise<Response> {
      const { id } = req.params;
      await this.deletePokemon.execute(String(id));

      return res.status(200).json({message: 'Pokemon deletado com sucesso'})
  }

  async update(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    const { name, type, hp, level } = req.body;

    if (typeof id !== 'string') {
      return res.status(400).json({ error: 'ID inválido.' });
    }

    const pokemonUpdated = await this.updatePokemon.execute({
      id,
      data: { name, type, hp, level },
    });

    return res.status(200).json({
      message: 'Pokemon atualizado com sucesso',
      data: pokemonUpdated,
    });
  }

  async updateLevel(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    const { level } = req.body;

    if (typeof id !== 'string') {
      return res.status(400).json({ error: 'ID inválido.' });
    }

    await this.updatePokemonLevel.execute({
      id,
      level: Number(level),
    });

    return res.status(200).json({
      message: 'Level atualizado com sucesso',
    });
  }

  async importFromPokeApi(req: Request, res: Response) {
    const pokemon = await this.importPokemonFromPokeApi.execute(String(req.params.nameOrId));
    return res.status(201).json({
      id: pokemon.id, name: pokemon.name, type: pokemon.type, hp: pokemon.hp, level: pokemon.level,
    });
  }

}