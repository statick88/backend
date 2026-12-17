import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';
import { resolvePort } from './config/port';
import { resolveBrowserOrigins } from './config/browser-origins';
import { configureBrowserTransport } from './http/browser-transport';

async function bootstrap(): Promise<void> {
  const origins = resolveBrowserOrigins(process.env);
  const app = await NestFactory.create(AppModule);
  configureBrowserTransport(app, origins);
  await app.listen(resolvePort(process.env.PORT));
}

void bootstrap();
