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
    version: '4.0.0',
    title: 'Pokemon Manager API',
    description:
      'API de gerenciamento de Pokémon desenvolvida para a disciplina Tópicos Especiais em Engenharia de Software (UFF)',
  },
  // URL relativa: o "Try it out" usa o mesmo endereço em que o Swagger foi aberto
  // (localhost no seu computador, o domínio do Render em produção)
  servers: [{ url: '/', description: 'Servidor atual' }],
  tags: [
    { name: 'Auth', description: 'Cadastro, login e tokens' },
    { name: 'Me', description: 'Rotas do treinador autenticado (precisam de token)' },
    { name: 'Pokedex', description: 'Consulta direta na PokéAPI' },
    { name: 'Pokemons', description: 'Catálogo local de Pokémon (dados da PokéAPI)' },
    { name: 'Trainers', description: 'Treinadores e seus times' },
  ],
  components: {
    // Botão "Authorize" do Swagger: cole só o accessToken (sem a palavra Bearer)
    securitySchemes: {
      bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
    },
    schemas: {
      Pokemon: pokemonExample,
      Trainer: {
        id: '3f2b8c1e-9a4d-4e7b-8c11-2d5f6a7b8c90',
        name: 'Ash Ketchum',
        email: 'ash@pallet.com',
        city: 'Pallet Town',
        role: 'TRAINER',
        createdAt: '2026-10-12T03:00:00.000Z',
      },
      PublicTrainer: {
        id: '3f2b8c1e-9a4d-4e7b-8c11-2d5f6a7b8c90',
        name: 'Ash Ketchum',
        city: 'Pallet Town',
        role: 'TRAINER',
      },
      RegisterInput: {
        $name: 'Ash Ketchum',
        $email: 'ash@pallet.com',
        $city: 'Pallet Town',
        $password: 'pikachu123',
      },
      LoginInput: { $email: 'ash@pallet.com', $password: 'pikachu123' },
      LoginResponse: {
        tokenType: 'Bearer',
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        expiresIn: 900,
        refreshToken: 'k1v8...base64url',
        refreshTokenExpiresAt: '2026-11-08T22:00:00.000Z',
        trainer: { $ref: '#/components/schemas/Trainer' },
      },
      RefreshInput: { $refreshToken: 'k1v8...base64url' },
      RoleInput: { $role: 'GYM_LEADER' },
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
const endpointsFiles = [path.resolve(__dirname, '../app.ts')];

swaggerAutogen({ openapi: '3.0.0' })(outputFile, endpointsFiles, doc);
