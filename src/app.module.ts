import { Module } from '@nestjs/common';

import { AppController } from './app.controller';
import { DatabaseService } from './database/database.service';
import { OrdersController } from './orders/orders.controller';
import { ProductsController } from './products/products.controller';

@Module({
  controllers: [AppController, ProductsController, OrdersController],
  providers: [DatabaseService],
})
export class AppModule {}
