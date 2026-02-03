import { Module } from '@nestjs/common';
import { AnexoService } from './anexo.service';
import { AnexoController } from './anexo.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnexoEntity } from './entities/anexo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AnexoEntity])],
  controllers: [AnexoController],
  providers: [AnexoService],
})
export class AnexoModule {}
