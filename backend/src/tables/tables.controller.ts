
import { Controller, Get, Param, Patch, Body } from '@nestjs/common';
import { TablesService } from './tables.service';
import { RestaurantTable, TableStatus } from './entities/restaurant-table.entity';

@Controller('tables')
export class TablesController {
    constructor(private readonly tablesService: TablesService) { }

    @Get()
    async findAll(): Promise<RestaurantTable[]> {
        return this.tablesService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<RestaurantTable> {
        return this.tablesService.findOne(id);
    }

    @Patch(':id/status')
    async updateStatus(
        @Param('id') id: string,
        @Body('status') status: TableStatus,
    ): Promise<RestaurantTable> {
        return this.tablesService.updateStatus(id, status);
    }
}
