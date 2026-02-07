
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { Product } from '../products/entities/product.entity';
import { RestaurantTable, TableStatus } from '../tables/entities/restaurant-table.entity';
import { OrderItemModifier } from './entities/order-item-modifier.entity';
import { Modifier } from '../products/entities/modifier.entity';

@Injectable()
export class OrdersService {
    constructor(
        @InjectRepository(Order)
        private readonly orderRepository: Repository<Order>,
        @InjectRepository(OrderItem)
        private readonly orderItemRepository: Repository<OrderItem>,
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,
        @InjectRepository(RestaurantTable)
        private readonly tableRepository: Repository<RestaurantTable>,
        @InjectRepository(Modifier)
        private readonly modifierRepository: Repository<Modifier>,
    ) { }

    async create(tableId: string, waiterId: string): Promise<Order> {
        const table = await this.tableRepository.findOneBy({ id: tableId });
        if (!table) throw new NotFoundException('Table not found');

        const order = this.orderRepository.create({
            tableId,
            waiterId,
            status: OrderStatus.OPEN,
            items: [],
            total: 0,
        });

        // Update table status
        table.status = TableStatus.OCCUPIED;
        await this.tableRepository.save(table);

        return this.orderRepository.save(order);
    }

    async findByTable(tableId: string): Promise<Order | null> {
        return this.orderRepository.findOne({
            where: { tableId, status: OrderStatus.OPEN },
            relations: ['items', 'items.selectedModifiers'],
            order: { createdAt: 'DESC' },
        });
    }

    async findOne(id: string): Promise<Order> {
        const order = await this.orderRepository.findOne({
            where: { id },
            relations: ['items', 'items.selectedModifiers']
        });
        if (!order) throw new NotFoundException('Order not found');
        return order;
    }

    async addItem(orderId: string, productId: string, quantity: number, modifierIds: string[] = []): Promise<Order> {
        const order = await this.findOne(orderId);
        if (order.status !== OrderStatus.OPEN) throw new BadRequestException('Order is not open');

        const product = await this.productRepository.findOneBy({ id: productId });
        if (!product) throw new NotFoundException('Product not found');

        const item = new OrderItem();
        item.productId = productId;
        item.name = product.name;
        item.price = product.price; // Snapshot price
        item.quantity = quantity;
        item.order = order;
        item.selectedModifiers = [];

        if (modifierIds.length > 0) {
            for (const modId of modifierIds) {
                const mod = await this.modifierRepository.findOneBy({ id: modId });
                if (mod) {
                    const itemMod = new OrderItemModifier();
                    itemMod.modifierId = mod.id;
                    itemMod.name = mod.name;
                    itemMod.price = mod.price;
                    itemMod.modifier = mod;
                    item.selectedModifiers.push(itemMod);
                }
            }
        }

        await this.orderItemRepository.save(item);

        // Recalculate total
        return this.recalculateTotal(orderId);
    }

    async updateStatus(id: string, status: OrderStatus): Promise<Order> {
        const order = await this.findOne(id);
        order.status = status;

        if (order.tableId && (status === OrderStatus.PAID || status === OrderStatus.CLOSED || status === OrderStatus.CANCELLED)) {
            const table = await this.tableRepository.findOneBy({ id: order.tableId });
            if (table) {
                table.status = TableStatus.FREE;
                await this.tableRepository.save(table);
            }
        }

        return this.orderRepository.save(order);
    }

    private async recalculateTotal(orderId: string): Promise<Order> {
        const order = await this.findOne(orderId);
        let total = 0;
        for (const item of order.items) {
            let itemTotal = Number(item.price);
            for (const mod of item.selectedModifiers) {
                itemTotal += Number(mod.price);
            }
            total += itemTotal * item.quantity;
        }
        order.total = total;
        return this.orderRepository.save(order);
    }
}
