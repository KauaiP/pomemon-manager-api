"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PokemonController = void 0;
class PokemonController {
    listPokemonsUseCase;
    createPokemonUseCase;
    getByIdPokemon;
    deletePokemon;
    updatePokemon;
    updatePokemonLevel;
    importPokemonFromPokeApi;
    constructor(listPokemonsUseCase, createPokemonUseCase, getByIdPokemon, deletePokemon, updatePokemon, updatePokemonLevel, importPokemonFromPokeApi) {
        this.listPokemonsUseCase = listPokemonsUseCase;
        this.createPokemonUseCase = createPokemonUseCase;
        this.getByIdPokemon = getByIdPokemon;
        this.deletePokemon = deletePokemon;
        this.updatePokemon = updatePokemon;
        this.updatePokemonLevel = updatePokemonLevel;
        this.importPokemonFromPokeApi = importPokemonFromPokeApi;
    }
    async create(req, res) {
        const { id, name, type, hp, level } = req.body;
        // eslint-disable-next-line prettier/prettier
        const pokemon = await this.createPokemonUseCase.execute({ id, name, type, hp, level });
        return res.status(201).json({
            message: 'Pokemon criado com sucesso!',
            data: { id: pokemon.id, name: pokemon.name, type: pokemon.type, hp: pokemon.hp, level: pokemon.level },
        });
    }
    async list(req, res) {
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
    async getById(req, res) {
        const { id } = req.params;
        const pokemon = await this.getByIdPokemon.execute(String(id));
        return res.status(200).json({
            message: "Pokemon encontrado com sucesso",
            data: pokemon
        });
    }
    async delete(req, res) {
        const { id } = req.params;
        await this.deletePokemon.execute(String(id));
        return res.status(200).json({ message: 'Pokemon deletado com sucesso' });
    }
    async update(req, res) {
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
    async updateLevel(req, res) {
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
    async importFromPokeApi(req, res) {
        const pokemon = await this.importPokemonFromPokeApi.execute(String(req.params.nameOrId));
        return res.status(201).json({
            id: pokemon.id, name: pokemon.name, type: pokemon.type, hp: pokemon.hp, level: pokemon.level,
        });
    }
}
exports.PokemonController = PokemonController;
