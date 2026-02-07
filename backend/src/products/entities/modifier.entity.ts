
import { Entity, Column, PrimaryGeneratedColumn, ManyToMany } from 'typeorm';
import { Product } from '../../products/entities/product.entity';
import { ColumnNumericTransformer } from '../../utils/transformers';

@Entity('modifiers')
export class Modifier {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;


    @Column('decimal', { precision: 10, scale: 2, default: 0, transformer: new ColumnNumericTransformer() })
    price: number;
}
