import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PolizasModule } from './polizas/polizas.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BancoModule } from './banco/banco.module';
import { Banco } from './banco/entities/banco.interface';
import { Poliza } from './polizas/entities/poliza.entity';

@Module({
  imports: [PolizasModule,
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'admin123',
      database: 'polizas_db',
      entities: [Poliza, Banco],
      synchronize: true, // SOLO PARA PRUEBA
    }),
    BancoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
