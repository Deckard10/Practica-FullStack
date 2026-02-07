import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Banco } from './entities/banco.interface';
import { Repository } from 'typeorm';

@Injectable()
export class BancoService {

    constructor(
        @InjectRepository(Banco)
        private readonly bancoRepository: Repository<Banco>,
    ) { }

    getAllBancos() {
        return this.bancoRepository.find({ 
            order: { id: 'ASC' }
        });
    }
}
