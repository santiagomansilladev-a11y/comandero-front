
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { ColumnNumericTransformer } from '../../utils/transformers';
import { OrderItem } from './order-item.entity';
import { Modifier } from '../../products/entities/modifier.entity';

@Entity('order_item_selected_modifiers')
export class OrderItemModifier {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ name: 'order_item_id' })
    orderItemId: string;

    @Column({ name: 'modifier_id', nullable: true })
    modifierId: string;

    @Column()
    name: string;

    @Column('decimal', { precision: 10, scale: 2, transformer: new ColumnNumericTransformer() })
    price: number;

    @ManyToOne(() => OrderItem, (orderItem) => orderItem.selectedModifiers, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'order_item_id' })
    orderItem: OrderItem;

    @ManyToOne(() => Modifier, { onDelete: 'SET NULL' })
    @JoinColumn({ name: 'modifier_id' })
    modifier: Modifier;
}
