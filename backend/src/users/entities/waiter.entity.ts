
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('waiters')
export class Waiter {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column()
    pin: string;
}
