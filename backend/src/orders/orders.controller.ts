
import { Controller, Get, Post, Body, Param, Patch } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { Order, OrderStatus } from './entities/order.entity';

@Controller('orders')
export class OrdersController {
    constructor(private readonly ordersService: OrdersService) { }

    @Post()
    async create(@Body() createOrderDto: { tableId: string; waiterId: string }) {
        return this.ordersService.create(createOrderDto.tableId, createOrderDto.waiterId);
    }

    @Get('table/:tableId')
    async findByTable(@Param('tableId') tableId: string) {
        return this.ordersService.findByTable(tableId);
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.ordersService.findOne(id);
    }

    @Patch(':id/status')
    async updateStatus(@Param('id') id: string, @Body('status') status: OrderStatus) {
        return this.ordersService.updateStatus(id, status);
    }

    @Post(':id/items')
    async addItem(
        @Param('id') id: string,
        @Body() addItemDto: { productId: string; quantity: number; modifierIds?: string[] },
    ) {
        return this.ordersService.addItem(id, addItemDto.productId, addItemDto.quantity, addItemDto.modifierIds);
    }
}
