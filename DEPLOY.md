# Deploy em produção: Neon (banco) + Render (API)

## 1. Banco no Neon

1. Crie uma conta em https://neon.tech e um projeto (região mais próxima: São Paulo, se houver; senão, US East).
2. Em **Connection Details**, desligue a opção **Connection pooling** e copie a connection string.
   Ela termina com `?sslmode=require` e **não** tem `-pooler` no endereço.
   (As migrations do Prisma precisam da conexão direta.)

## 2. API no Render

1. Suba o projeto para o GitHub (com `prisma/migrations` e `package-lock.json` commitados).
2. Em https://render.com: **New > Blueprint**, escolha o repositório. O Render lê o `render.yaml`.
3. Ele vai pedir o valor de `DATABASE_URL`: cole a connection string do Neon.
4. Clique em **Apply**. O Render faz o build do `Dockerfile`; ao subir, o container roda
   `prisma migrate deploy` (cria as tabelas no Neon) e inicia a API.
5. Quando o deploy terminar, a API fica em `https://<nome>.onrender.com`:
   - Swagger: `https://<nome>.onrender.com/api/docs`
   - Health check: `https://<nome>.onrender.com/health`

## 3. Criar o GYM_LEADER em produção

No seu computador, apontando o seed para o Neon (uma vez só):

```
DATABASE_URL="<connection string do Neon>" SEED_ADMIN_EMAIL=brock@pewter.com SEED_ADMIN_PASSWORD=<senha forte> npx prisma db seed
```

No Windows (PowerShell), defina as variáveis com `$env:DATABASE_URL="..."` antes do comando.

## Observações

- No plano gratuito o Render "dorme" depois de 15 min sem acesso: a primeira requisição depois disso demora ~1 min.
- Cada push no branch principal dispara um novo deploy (`autoDeploy: true`).
- O `JWT_SECRET` é gerado pelo Render. Não use o mesmo segredo do seu `.env` local.
