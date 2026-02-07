import { Module } from '@nestjs/common';
import { PolizasService } from './polizas.service';
import { PolizasController } from './polizas.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Poliza } from './entities/poliza.entity';
import { Banco } from '../banco/entities/banco.interface';

@Module({
  imports: [
    TypeOrmModule.forFeature([Poliza, Banco]),
  ],
  controllers: [PolizasController],
  providers: [PolizasService],
})
export class PolizasModule {}
