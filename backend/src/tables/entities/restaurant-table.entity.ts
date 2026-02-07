
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

export enum TableStatus {
    FREE = 'FREE',
    OCCUPIED = 'OCCUPIED',
    PAYMENT_PENDING = 'PAYMENT_PENDING',
}

@Entity('restaurant_tables')
export class RestaurantTable {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true })
    name: string;

    @Column({
        type: 'enum',
        enum: ['FREE', 'OCCUPIED', 'PAYMENT_PENDING'],
        default: 'FREE',
    })
    status: TableStatus;
}
