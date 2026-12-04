import { Module } from '@nestjs/common';

import { AppController } from './app.controller';
import { DatabaseService } from './database/database.service';
import { ProductsController } from './products/products.controller';

@Module({
  controllers: [AppController, ProductsController],
  providers: [DatabaseService],
})
export class AppModule {}
