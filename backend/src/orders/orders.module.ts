
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { OrderItemModifier } from './entities/order-item-modifier.entity';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { Product } from '../products/entities/product.entity';
import { Modifier } from '../products/entities/modifier.entity';
import { RestaurantTable } from '../tables/entities/restaurant-table.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([Order, OrderItem, OrderItemModifier]),
        TypeOrmModule.forFeature([Product, Modifier]),
        TypeOrmModule.forFeature([RestaurantTable]),
    ],
    controllers: [OrdersController],
    providers: [OrdersService],
    exports: [OrdersService],
})
export class OrdersModule { }
