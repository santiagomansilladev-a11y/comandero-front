
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, ManyToMany, JoinTable, JoinColumn } from 'typeorm';
import { Category } from '../../categories/entities/category.entity';
import { Modifier } from './modifier.entity';
import { ColumnNumericTransformer } from '../../utils/transformers';

@Entity('products')
export class Product {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column('text', { nullable: true })
    description: string;


    @Column('decimal', { precision: 10, scale: 2, transformer: new ColumnNumericTransformer() })
    price: number;

    @Column({ nullable: true })
    image: string;

    @Column({ name: 'category_id', nullable: true })
    categoryId: string;

    @ManyToOne(() => Category, (category) => category.products, { onDelete: 'SET NULL' })
    @JoinColumn({ name: 'category_id' })
    category: Category;

    @ManyToMany(() => Modifier)
    @JoinTable({
        name: 'product_modifiers',
        joinColumn: { name: 'product_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'modifier_id', referencedColumnName: 'id' },
    })
    modifiers: Modifier[];
}
