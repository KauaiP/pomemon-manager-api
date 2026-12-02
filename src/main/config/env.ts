import { z } from 'zod';

// Fora do Docker, carrega o arquivo .env. No Docker não existe .env dentro da
// imagem: as variáveis chegam pelo docker-compose.yml.
try {
  process.loadEnvFile();
} catch {
  // sem arquivo .env: usa só as variáveis do ambiente
}

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce
    .number({ message: 'PORT deve ser um número' })
    .int()
    .positive()
    .default(3333),
  DATABASE_URL: z
    .string({ message: 'DATABASE_URL é obrigatória' })
    .regex(/^postgres(ql)?:\/\//, 'DATABASE_URL deve começar com postgresql://'),

  JWT_SECRET: z
    .string({ message: 'JWT_SECRET é obrigatório' })
    .min(32, 'JWT_SECRET precisa ter pelo menos 32 caracteres'),
  ACCESS_TOKEN_TTL_MINUTES: z.coerce.number().int().positive().default(15),
  REFRESH_TOKEN_TTL_DAYS: z.coerce.number().int().positive().default(7),

  // Lista separada por vírgula (ex.: http://localhost:5173,https://meusite.com) ou *
  CORS_ORIGIN: z.string().min(1).default('*'),
  RATE_LIMIT_MAX: z.coerce.number().int().positive().default(100),
  LOGIN_RATE_LIMIT_MAX: z.coerce.number().int().positive().default(5),

  // Quantos proxies existem na frente da API (Render/Fly/Railway = 1; local = 0)
  TRUST_PROXY: z.coerce.number().int().min(0).default(0),

  POKEAPI_BASE_URL: z.string().url().default('https://pokeapi.co/api/v2'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  // Para o servidor logo na inicialização, com uma mensagem clara
  console.error('❌ Variáveis de ambiente inválidas. Confira o seu .env:');
  for (const issue of parsed.error.issues) {
    console.error(`   - ${issue.path.join('.')}: ${issue.message}`);
  }
  process.exit(1);
}

export const env = parsed.data;
export type Env = typeof env;
