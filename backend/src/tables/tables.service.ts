
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RestaurantTable, TableStatus } from './entities/restaurant-table.entity';

@Injectable()
export class TablesService {
    constructor(
        @InjectRepository(RestaurantTable)
        private readonly tableRepository: Repository<RestaurantTable>,
    ) { }

    async findAll(): Promise<RestaurantTable[]> {
        return this.tableRepository.find({ order: { name: 'ASC' } });
    }

    async findOne(id: string): Promise<RestaurantTable> {
        const table = await this.tableRepository.findOneBy({ id });
        if (!table) {
            throw new NotFoundException(`Table with ID ${id} not found`);
        }
        return table;
    }

    async updateStatus(id: string, status: TableStatus): Promise<RestaurantTable> {
        const table = await this.findOne(id);
        table.status = status;
        return this.tableRepository.save(table);
    }
}
