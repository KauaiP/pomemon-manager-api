"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryPokemonRepository = void 0;
const Pokemon_1 = require("@domain/entities/Pokemon");
class InMemoryPokemonRepository {
    pokemons = [];
    async findAll() {
        return this.pokemons;
    }
    async findByType(type) {
        return this.pokemons.filter((p) => p.type.toLowerCase() === type.toLowerCase());
    }
    async findById(id) {
        const pokemon = this.pokemons.find((p) => p.id === id);
        return pokemon ?? null;
    }
    async create(pokemon) {
        this.pokemons.push(pokemon);
        return pokemon;
    }
    // eslint-disable-next-line prettier/prettier
    async update(id, data) {
        const index = this.pokemons.findIndex((p) => p.id === id);
        if (index === -1) {
            return null;
        }
        const existente = this.pokemons[index];
        const atualizado = new Pokemon_1.Pokemon({
            id: existente.id,
            name: data.name ?? existente.name,
            type: data.type ?? existente.type,
            hp: data.hp ?? existente.hp,
            level: data.level ?? existente.level,
        });
        this.pokemons[index] = atualizado;
        return atualizado;
    }
    async delete(id) {
        const index = this.pokemons.findIndex((p) => p.id === id);
        if (index === -1) {
            return false;
        }
        this.pokemons.splice(index, 1);
        return true;
    }
    async updateLevel(id, level) {
        const index = this.pokemons.findIndex((p) => p.id === id);
        if (index === -1) {
            throw new Error('erro');
        }
        const existente = this.pokemons[index];
        const atualizado = new Pokemon_1.Pokemon({
            id: existente.id,
            name: existente.name,
            type: existente.type,
            hp: existente.hp,
            level,
        });
        this.pokemons[index] = atualizado;
    }
}
exports.InMemoryPokemonRepository = InMemoryPokemonRepository;
