import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';

import { AccessGuard } from './auth/access.guard';
import { AuthContextController } from './auth/auth-context.controller';
import { AUTH_CONFIG, resolveAuthConfig } from './auth/auth.config';
import { GoogleTokenVerifier } from './auth/google-token.verifier';

import { AppController } from './app.controller';
import { DatabaseService } from './database/database.service';
import { DistributionsController } from './distributions/distributions.controller';
import { OrdersController } from './orders/orders.controller';
import { ProductsController } from './products/products.controller';

@Module({
  controllers: [AppController, ProductsController, OrdersController, DistributionsController, AuthContextController],
  providers: [
    DatabaseService,
    { provide: AUTH_CONFIG, useFactory: () => resolveAuthConfig(process.env) },
    GoogleTokenVerifier,
    { provide: APP_GUARD, useClass: AccessGuard },
  ],
})
export class AppModule {}
