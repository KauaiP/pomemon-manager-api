import path from 'path';
import swaggerAutogen from 'swagger-autogen';

const pokemonExample = {
  id: 25,
  name: 'pikachu',
  types: ['electric'],
  imageUrl:
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
  height: 4,
  weight: 60,
  stats: {
    hp: 35,
    attack: 55,
    defense: 40,
    specialAttack: 50,
    specialDefense: 50,
    speed: 90,
  },
};

const doc = {
  info: {
    version: '2.0.0',
    title: 'Pokemon Manager API',
    description:
      'API de gerenciamento de Pokémon desenvolvida para a disciplina Tópicos Especiais em Engenharia de Software (UFF)',
  },
  servers: [{ url: 'http://localhost:3333' }],
  tags: [
    { name: 'Pokedex', description: 'Consulta direta na PokéAPI' },
    { name: 'Pokemons', description: 'Catálogo local de Pokémon (dados da PokéAPI)' },
    { name: 'Trainers', description: 'Treinadores e seus times' },
  ],
  components: {
    schemas: {
      Pokemon: pokemonExample,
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
      CaptureInput: { $pokemonName: 'pikachu' },
      ErrorResponse: { statusCode: 404, message: 'Treinador não encontrado' },
    },
  },
};

const outputFile = path.resolve(__dirname, 'swagger-output.json');
const endpointsFiles = [path.resolve(__dirname, '../server.ts')];

swaggerAutogen({ openapi: '3.0.0' })(outputFile, endpointsFiles, doc);
