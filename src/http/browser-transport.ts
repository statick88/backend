import type { INestApplication } from '@nestjs/common';

export function configureBrowserTransport(app: INestApplication, origins: readonly string[]): void {
  if (origins.length === 0) {
    return;
  }
  app.enableCors({
    origin: [...origins],
    methods: ['GET', 'POST', 'PATCH'],
    allowedHeaders: ['Authorization', 'Content-Type'],
    credentials: false,
    preflightContinue: false,
    optionsSuccessStatus: 204,
  });
}
