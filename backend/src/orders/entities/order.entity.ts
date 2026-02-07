
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn, JoinColumn } from 'typeorm';
import { ColumnNumericTransformer } from '../../utils/transformers';
import { RestaurantTable } from '../../tables/entities/restaurant-table.entity';
import { Waiter } from '../../users/entities/waiter.entity';
import { OrderItem } from './order-item.entity';

export enum OrderStatus {
    OPEN = 'OPEN',
    CLOSED = 'CLOSED',
    CANCELLED = 'CANCELLED',
    PAID = 'PAID',
}

@Entity('orders')
export class Order {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ name: 'table_id', nullable: true })
    tableId: string;

    @Column({ name: 'waiter_id', nullable: true })
    waiterId: string;

    @Column({
        type: 'enum',
        enum: ['OPEN', 'CLOSED', 'CANCELLED', 'PAID'],
        default: 'OPEN',
    })
    status: OrderStatus;


    @Column('decimal', { precision: 10, scale: 2, default: 0, transformer: new ColumnNumericTransformer() })
    total: number;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @ManyToOne(() => RestaurantTable, { onDelete: 'SET NULL' })
    @JoinColumn({ name: 'table_id' })
    table: RestaurantTable;

    @ManyToOne(() => Waiter, { onDelete: 'SET NULL' })
    @JoinColumn({ name: 'waiter_id' })
    waiter: Waiter;

    @OneToMany(() => OrderItem, (item) => item.order, { cascade: true })
    items: OrderItem[];
}
