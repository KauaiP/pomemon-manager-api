# APIkachu

API RESTful para gerenciamento de um catálogo de Pokémon, treinadores e capturas, desenvolvida em **TypeScript** com **Express**, seguindo os princípios de **Clean Architecture**. Os dados ficam em **PostgreSQL** (via **Prisma**) e a API consulta a **PokéAPI** oficial por meio de um Gateway.

Projeto desenvolvido para a disciplina de Tópicos Especiais em Engenharia de Software (UFF).

## Entregas

| Entrega      | O que foi adicionado                                                                                                                                                                              |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| MVP anterior | Catálogo de Pokémon (CRUD, filtro por tipo, estatísticas), repositório em memória, documentação Swagger                                                                                           |
| MVP atual    | PostgreSQL com Prisma, Docker Compose, **Pokédex (PokéAPI)**, **Treinadores**, **Capturas com limite de 6 no time ativo** e **time do treinador**, validação com Zod e tratamento global de erros |

## Funcionalidades

**Catálogo de Pokémon**

- Listagem de Pokémon, com filtro opcional por tipo
- Busca de um Pokémon específico por ID
- Cadastro, atualização parcial e remoção
- Atualização do level (`PATCH`)
- Importação de um Pokémon direto da PokéAPI para o catálogo
- Estatísticas gerais do catálogo (total de registros e contagem por tipo)

**Pokédex (PokéAPI)**

- Consulta de um Pokémon por nome direto na PokéAPI, retornando um DTO formatado (id, nome, tipos, imagem e atributos base)

**Treinadores e capturas**

- Cadastro de treinadores (e-mail único)
- Captura de Pokémon para um treinador: o nome do Pokémon é consultado na PokéAPI e a captura (imagem, tipos e atributos base) é salva no banco
- **Regra de negócio:** um treinador não pode ter mais de **6 Pokémon no time ativo**
- Listagem do time atual do treinador

**Qualidade e robustez**

- Validação de payload (body, params e query) com **Zod**
- Tratamento global de erros com `AppError` e respostas padronizadas
- Documentação interativa via Swagger / OpenAPI 3.0

## Tecnologias

- [Node.js](https://nodejs.org/) e [TypeScript](https://www.typescriptlang.org/)
- [Express 5](https://expressjs.com/)
- [PostgreSQL](https://www.postgresql.org/) + [Prisma](https://www.prisma.io/) — persistência
- [Zod](https://zod.dev/) — validação de entrada
- [PokéAPI](https://pokeapi.co/) — fonte externa de dados, acessada com `fetch` nativo
- [Docker](https://www.docker.com/) e Docker Compose — API, PostgreSQL e pgAdmin
- [tsx](https://github.com/privatenumber/tsx) — execução de TypeScript sem etapa de build manual
- [swagger-autogen](https://github.com/swagger-autogen/swagger-autogen) + [swagger-ui-express](https://github.com/scottie1984/swagger-ui-express) — documentação da API
- [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/) — padronização e qualidade de código

## Arquitetura

O projeto segue os princípios de **Clean Architecture**, organizando o código em camadas com responsabilidades bem definidas:

```
src/
├── domain/              # Entidades, regras e contratos (interfaces)
│   ├── entities/
│   ├── repositories/    # IPokemonRepository, ITrainerRepository, ICaptureRepository
│   ├── gateways/        # IPokeApiGateway (contrato da API externa)
│   ├── errors/          # AppError e exceções customizadas
│   └── rules/           # Regras de negócio (ex.: tamanho máximo do time)
├── application/         # Casos de uso (regras de negócio da aplicação)
│   └── use-cases/
├── infrastructure/      # Implementações concretas
│   ├── database/        # Repositórios com Prisma
│   ├── providers/       # PokeApiGateway (fetch)
│   └── http/
│       ├── controllers/
│       ├── middlewares/ # validate (Zod) e errorHandler
│       └── schemas/     # Schemas Zod
└── main/                # Ponto de entrada, rotas e injeção de dependências
    ├── config/
    ├── factories/
    ├── routes/
    └── server.ts
```

**Fluxo de dependências:** `main` → `infrastructure` → `application` → `domain`

A camada de `domain` não depende de nenhuma outra camada. Por isso a troca do repositório em memória pelo Prisma exigiu apenas alterar a factory, sem mexer nos casos de uso. O mesmo vale para a PokéAPI: os casos de uso dependem da interface `IPokeApiGateway`, e não do `fetch`.

### Fluxo de uma captura

```
POST /trainers/:trainerId/captures
  → validate (Zod: UUID do treinador e nome do Pokémon)
  → CapturePokemonUseCase
      1. busca o treinador (404 se não existir)
      2. consulta a PokéAPI pelo gateway (404 se o Pokémon não existir)
      3. salva no time se houver vaga (422 se já tiver 6)
  → 201 com a captura
```

A checagem do limite e a gravação acontecem **na mesma transação**, com lock na linha do treinador, então duas capturas simultâneas não conseguem ultrapassar o limite de 6.

## Pré-requisitos

- [Node.js](https://nodejs.org/) 24 (mesma versão usada na imagem Docker)
- npm
- [Docker](https://www.docker.com/) e Docker Compose

## Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/pokemon-manager-api.git

# Acesse a pasta do projeto
cd pokemon-manager-api

# Instale as dependências
npm install

# Crie o arquivo de variáveis de ambiente
cp .env.example .env
```

### Variáveis de ambiente (`.env`)

| Variável                                                             | Descrição                                                                                                                                                     |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                                                               | Porta da API (padrão `3333`)                                                                                                                                  |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `POSTGRES_PORT` | Credenciais e porta do PostgreSQL                                                                                                                             |
| `PGADMIN_DEFAULT_EMAIL`, `PGADMIN_DEFAULT_PASSWORD`, `PGADMIN_PORT`  | Acesso ao pgAdmin                                                                                                                                             |
| `DATABASE_URL`                                                       | URL do banco usada pelo Prisma. Fora do Docker o host é `localhost`; dentro do Compose o host é `postgres` (o `docker-compose.yml` já define isso para a API) |
| `POKEAPI_BASE_URL`                                                   | (opcional) URL base da PokéAPI. Padrão: `https://pokeapi.co/api/v2`                                                                                           |

> O arquivo `.env` contém credenciais e **não deve ser versionado**.

## Executando o projeto

### Com Docker (API + PostgreSQL + pgAdmin)

```bash
docker compose up --build -d
```

| Serviço | Endereço                         |
| ------- | -------------------------------- |
| API     | `http://localhost:3333`          |
| Swagger | `http://localhost:3333/api/docs` |
| pgAdmin | `http://localhost:5050`          |

Os dados do banco ficam no volume `postgres_data` e sobrevivem a `docker compose down`. O comando `docker compose down -v` apaga o volume **e os dados**.

### Em modo desenvolvimento (API local, banco no Docker)

```bash
# Sobe apenas o banco
docker compose up -d postgres

# Gera o Prisma Client
npx prisma generate

# Gera a documentação do Swagger (rode sempre que adicionar ou alterar uma rota)
npm run swagger

# Inicia a API
npm run dev
```

O servidor estará disponível em `http://localhost:3333`.

## Banco de dados

As tabelas são criadas por SQL (por exemplo, no Query Tool do pgAdmin) e mapeadas no `prisma/schema.prisma`.

<details>
<summary>SQL das tabelas</summary>

```sql
CREATE TABLE pokemon (
  id    VARCHAR(20)  PRIMARY KEY,
  name  VARCHAR(100) NOT NULL,
  type  VARCHAR(30)  NOT NULL,
  hp    INTEGER      NOT NULL CHECK (hp > 0),
  level INTEGER      NOT NULL DEFAULT 1 CHECK (level > 0)
);

CREATE TABLE IF NOT EXISTS trainers (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name       VARCHAR(150) NOT NULL,
  email      VARCHAR(255) NOT NULL UNIQUE,
  city       VARCHAR(100) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS captures (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trainer_id      UUID NOT NULL REFERENCES trainers(id) ON DELETE CASCADE,
  pokeapi_id      INTEGER NOT NULL,
  name            VARCHAR(100) NOT NULL,
  image_url       TEXT,
  types           TEXT[] NOT NULL,
  hp              INTEGER NOT NULL,
  attack          INTEGER NOT NULL,
  defense         INTEGER NOT NULL,
  special_attack  INTEGER NOT NULL,
  special_defense INTEGER NOT NULL,
  speed           INTEGER NOT NULL,
  is_active       BOOLEAN NOT NULL DEFAULT TRUE,
  captured_at     TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS captures_trainer_id_idx ON captures(trainer_id);
```

</details>

## Documentação da API

Com o servidor em execução, acesse a documentação interativa (Swagger UI) em:

```
http://localhost:3333/api/docs
```

Nela é possível visualizar todos os endpoints disponíveis e testá-los diretamente pelo navegador.

## Endpoints

### Pokédex

| Método | Rota                                  | Descrição                                                       |
| ------ | ------------------------------------- | --------------------------------------------------------------- |
| GET    | `/api/v1/pokedex/search?name=pikachu` | Consulta um Pokémon direto na PokéAPI e retorna o DTO formatado |

### Treinadores e capturas

| Método | Rota                                   | Descrição                                      |
| ------ | -------------------------------------- | ---------------------------------------------- |
| POST   | `/api/v1/trainers`                     | Cadastra um treinador                          |
| GET    | `/api/v1/trainers`                     | Lista treinadores (filtro opcional `?city=`)   |
| GET    | `/api/v1/trainers/:id`                 | Busca um treinador pelo ID (UUID)              |
| PUT    | `/api/v1/trainers/:id`                 | Atualiza um treinador (parcial)                |
| DELETE | `/api/v1/trainers/:id`                 | Remove um treinador                            |
| POST   | `/api/v1/trainers/:trainerId/captures` | Captura um Pokémon para o time (máx. 6 ativos) |
| GET    | `/api/v1/trainers/:trainerId/team`     | Lista o time atual do treinador                |

### Catálogo de Pokémon

| Método | Rota                                | Descrição                                         |
| ------ | ----------------------------------- | ------------------------------------------------- |
| GET    | `/api/v1/pokemons`                  | Lista todos os Pokémon (filtro opcional `?type=`) |
| GET    | `/api/v1/pokemons/stats`            | Retorna estatísticas gerais do catálogo           |
| GET    | `/api/v1/pokemons/:id`              | Busca um Pokémon pelo ID                          |
| POST   | `/api/v1/pokemons`                  | Cadastra um novo Pokémon                          |
| POST   | `/api/v1/pokemons/import/:nameOrId` | Importa um Pokémon da PokéAPI para o catálogo     |
| PUT    | `/api/v1/pokemons/:id`              | Atualiza um Pokémon existente                     |
| PATCH  | `/api/v1/pokemons/:id/level`        | Atualiza o level de um Pokémon                    |
| DELETE | `/api/v1/pokemons/:id`              | Remove um Pokémon do catálogo                     |

### Exemplos

**`GET /api/v1/pokedex/search?name=pikachu`**

```json
{
  "id": 25,
  "name": "pikachu",
  "types": ["electric"],
  "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
  "height": 4,
  "weight": 60,
  "stats": {
    "hp": 35,
    "attack": 55,
    "defense": 40,
    "specialAttack": 50,
    "specialDefense": 50,
    "speed": 90
  }
}
```

**`POST /api/v1/trainers`**

```json
{ "name": "Ash Ketchum", "email": "ash@pallet.com", "city": "Pallet Town" }
```

**`POST /api/v1/trainers/:trainerId/captures`**

```json
{ "pokemonName": "pikachu" }
```

**`GET /api/v1/trainers/:trainerId/team`**

```json
{
  "trainerId": "3f2b8c1e-9a4d-4e7b-8c11-2d5f6a7b8c90",
  "trainerName": "Ash Ketchum",
  "size": 1,
  "maxSize": 6,
  "pokemons": [{ "name": "pikachu", "types": ["electric"], "stats": { "hp": 35 } }]
}
```

**`POST /api/v1/pokemons` (catálogo)**

```json
{ "id": "25", "name": "Pikachu", "type": "Electric", "hp": 35, "level": 1 }
```

### Códigos de erro

| Código | Quando acontece                                                            |
| ------ | -------------------------------------------------------------------------- |
| 400    | Payload inválido (Zod): corpo, parâmetro ou query fora do formato esperado |
| 404    | Treinador, Pokémon ou registro não encontrado (inclusive na PokéAPI)       |
| 409    | Conflito: e-mail de treinador ou ID de Pokémon já cadastrado               |
| 422    | Regra de negócio violada: o time ativo já tem 6 Pokémon                    |
| 502    | PokéAPI indisponível, com timeout ou com resposta inesperada               |

## Qualidade de código

O projeto conta com ESLint e Prettier configurados e integrados, garantindo padronização e detecção de problemas comuns.

```bash
# Verifica problemas de lint
npm run lint

# Formata o código automaticamente
npm run format
```

## Persistência de dados

Os dados são persistidos em **PostgreSQL** por meio do **Prisma** (`PrismaPokemonRepository`, `PrismaTrainerRepository` e `PrismaCaptureRepository`), todos seguindo os contratos definidos no `domain`. O repositório em memória da primeira entrega (`InMemoryPokemonRepository`) deixou de ser usado: a substituição foi feita apenas na factory, sem alterar os casos de uso.

## Limitações conhecidas

- As tabelas são criadas por SQL; as **migrations versionadas do Prisma** ainda não estão em uso.
- Não há testes automatizados; a validação foi feita manualmente pelo Swagger.
- A gestão do time cobre captura e listagem. Não há endpoint para liberar um Pokémon nem para movê-lo para uma "caixa", por isso a 7ª captura é recusada.
- O tratamento de erros do módulo de treinadores usa classes próprias, ainda não unificadas ao `AppError` global.
