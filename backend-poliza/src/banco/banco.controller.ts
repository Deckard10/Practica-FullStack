import { Controller, Get } from '@nestjs/common';
import { BancoService } from './banco.service';

@Controller('bancos')
export class BancoController {

    constructor(
        private readonly bancoService: BancoService
    ) {}

    @Get()
    getBancos() {
        return this.bancoService.getAllBancos();
    }
}
