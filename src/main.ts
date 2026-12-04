import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';
import { resolvePort } from './config/port';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  await app.listen(resolvePort(process.env.PORT));
}

void bootstrap();
