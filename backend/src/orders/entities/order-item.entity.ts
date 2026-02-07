
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { ColumnNumericTransformer } from '../../utils/transformers';
import { Order } from './order.entity';
import { Product } from '../../products/entities/product.entity';
import { OrderItemModifier } from './order-item-modifier.entity';

@Entity('order_items')
export class OrderItem {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ name: 'order_id' })
    orderId: string;

    @Column({ name: 'product_id', nullable: true })
    productId: string;

    @Column()
    name: string;

    @Column('decimal', { precision: 10, scale: 2, transformer: new ColumnNumericTransformer() })
    price: number;

    @Column('int', { default: 1 })
    quantity: number;

    @Column({ name: 'sent_to_kitchen', default: false })
    sentToKitchen: boolean;

    @ManyToOne(() => Order, (order) => order.items, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'order_id' })
    order: Order;

    @ManyToOne(() => Product, { onDelete: 'SET NULL' })
    @JoinColumn({ name: 'product_id' })
    product: Product;

    @OneToMany(() => OrderItemModifier, (modifier) => modifier.orderItem, { cascade: true })
    selectedModifiers: OrderItemModifier[];
}
