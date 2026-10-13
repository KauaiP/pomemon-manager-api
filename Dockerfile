# ==========================================
# Estágio 1: Build (Compilação do TypeScript)
# ==========================================
FROM node:24-alpine AS builder

WORKDIR /usr/src/app

# Copia os arquivos de dependências (camada cacheada enquanto o package.json não mudar)
COPY package*.json ./

# Instala todas as dependências (inclui devDependencies: typescript, tsc-alias, tsx, swagger-autogen)
RUN npm ci

# Copia o código-fonte e configurações
COPY . .

# Gera o swagger-output.json e compila o TypeScript para /dist (tsc + tsc-alias)
RUN apk add --no-cache openssl
RUN npx prisma generate \
    && npm run swagger && npm run build \
    && cp src/main/config/swagger-output.json "$(dirname "$(find dist -name swagger.js | head -n 1)")/swagger-output.json"
# ==========================================
# Estágio 2: Runner (Ambiente de Execução)
# ==========================================
FROM node:24-alpine AS runner

WORKDIR /usr/src/app

ENV NODE_ENV=production

# Copia apenas os arquivos de manifesto de pacotes
COPY package*.json ./

# Instala APENAS as dependências de produção
RUN npm ci --omit=dev && npm cache clean --force
RUN apk add --no-cache openssl
COPY --from=builder /usr/src/app/node_modules/.prisma ./node_modules/.prisma

# Copia a pasta /dist gerada no estágio de build
COPY --from=builder /usr/src/app/dist ./dist

# Roda como usuário sem privilégios (já existe na imagem do Node)
USER node

# Porta onde o Express escuta
EXPOSE 3333

# Sobe o servidor compilado
CMD ["node", "dist/main/server.js"]