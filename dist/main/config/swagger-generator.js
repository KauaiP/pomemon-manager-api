"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const path_1 = __importDefault(require("path"));
const swagger_autogen_1 = __importDefault(require("swagger-autogen"));
const doc = {
    info: {
        version: '1.0.0',
        title: 'Pokemon Manager API',
        description: 'API de gerenciamento de Pokémon desenvolvida para a disciplina Tópicos Especiais em Engenharia de Software (UFF)',
    },
    host: 'localhost:3333',
    basePath: '/',
    schemes: ['http'],
    consumes: ['application/json'],
    produces: ['application/json'],
    tags: [
        {
            name: 'Pokemons',
            description: 'Endpoints de gerenciamento de pokemons',
        },
        {
            name: 'Trainers',
            description: 'Endpoints de gerenciamento de treinadores',
        },
    ],
    definitions: {
        Pokemon: {
            id: '1',
            name: 'Bulbasaur',
            type: 'Grass',
            hp: 45,
        },
        PokemonInput: {
            $id: '25',
            $name: 'Pikachu',
            $type: 'Electric',
            $hp: 35,
        },
        PokemonUpdateInput: {
            name: 'Pikachu',
            type: 'Electric',
            hp: 35,
        },
        ErrorResponse: {
            error: 'Pokémon não encontrado no catálogo.',
        },
        Trainer: {
            id: '3f2b8c1e-9a4d-4e7b-8c11-2d5f6a7b8c90',
            name: 'Ash Ketchum',
            email: 'ash@pallet.com',
            city: 'Pallet Town',
            createdAt: '2026-10-12T03:00:00.000Z',
        },
        TrainerInput: {
            $name: 'Ash Ketchum',
            $email: 'ash@pallet.com',
            $city: 'Pallet Town',
        },
        TrainerUpdate: {
            name: 'Ash Ketchum',
            email: 'ash@pallet.com',
            city: 'Pallet Town',
        },
    },
};
const outputFile = path_1.default.resolve(__dirname, 'swagger-output.json');
const endpointsFiles = [path_1.default.resolve(__dirname, '../server.ts')];
(0, swagger_autogen_1.default)({ openapi: '3.0.0' })(outputFile, endpointsFiles, doc);
