import { Module } from '@nestjs/common';
import { BancoService } from './banco.service';
import { BancoController } from './banco.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Banco } from './entities/banco.interface';

@Module({
  imports: [TypeOrmModule.forFeature([Banco])], // ← muy importante
  providers: [ BancoService],
  controllers: [BancoController],
  exports: [BancoService]
})
export class BancoModule {}
