# ==========================================
# Estágio 1: Build (compila o TypeScript)
# ==========================================
FROM node:24-alpine AS builder

WORKDIR /usr/src/app

# O Prisma precisa do openssl para escolher o engine certo
RUN apk add --no-cache openssl

# Dependências primeiro (camada cacheada enquanto o package.json não mudar)
COPY package*.json ./
RUN npm ci

# Código-fonte, schema do Prisma e configurações
COPY . .

# Gera o cliente do Prisma, o swagger-output.json e compila para /dist
RUN npx prisma generate \
    && npm run swagger \
    && npm run build \
    && cp src/main/config/swagger-output.json dist/main/config/

# ==========================================
# Estágio 2: Runner (ambiente de execução)
# ==========================================
FROM node:24-alpine AS runner

WORKDIR /usr/src/app

ENV NODE_ENV=production

RUN apk add --no-cache openssl

# Só as dependências de produção (inclui o CLI do Prisma para rodar as migrations)
COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Cliente do Prisma gerado, migrations e código compilado
COPY --from=builder /usr/src/app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /usr/src/app/prisma ./prisma
COPY --from=builder /usr/src/app/dist ./dist

# Roda como usuário sem privilégios (já existe na imagem do Node)
USER node

EXPOSE 3333

# Aplica as migrations pendentes (cria as tabelas num banco novo) e sobe o servidor
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main/server.js"]
