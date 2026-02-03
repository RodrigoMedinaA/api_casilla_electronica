import { Module } from '@nestjs/common';
import { HistorialService } from './historial.service';
import { HistorialController } from './historial.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HistorialEntity } from './entities/historial.entity';

@Module({
  imports: [TypeOrmModule.forFeature([HistorialEntity])],
  controllers: [HistorialController],
  providers: [HistorialService],
})
export class HistorialModule {}
