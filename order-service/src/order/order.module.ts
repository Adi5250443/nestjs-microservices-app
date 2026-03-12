import { Module } from '@nestjs/common';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { ProductClient } from './product.client';

@Module({
  controllers: [OrderController],
  providers: [OrderService, ProductClient],
})
export class OrderModule {}
