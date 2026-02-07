
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Waiter } from './entities/waiter.entity';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(Waiter)
        private readonly waiterRepository: Repository<Waiter>,
    ) { }

    async findAll(): Promise<Waiter[]> {
        return this.waiterRepository.find();
    }

    async findOne(id: string): Promise<Waiter> {
        const waiter = await this.waiterRepository.findOneBy({ id });
        if (!waiter) {
            throw new NotFoundException(`Waiter with ID ${id} not found`);
        }
        return waiter;
    }

    // Basic check for pin
    async validatePin(pin: string): Promise<Waiter | null> {
        return this.waiterRepository.findOneBy({ pin });
    }
}
