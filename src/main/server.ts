import { env } from '@main/config/env';
import { createApp } from '@main/app';
import { makePrismaContainer } from '@main/containers/prismaContainer';

const app = createApp(makePrismaContainer());

app.listen(env.PORT, () => {
  console.log(` [server]: Servidor rodando na porta ${env.PORT}`);
});
