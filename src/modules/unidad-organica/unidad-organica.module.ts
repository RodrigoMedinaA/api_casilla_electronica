import { Module } from '@nestjs/common';
import { UnidadOrganicaService } from './unidad-organica.service';
import { UnidadOrganicaController } from './unidad-organica.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UnidadOrganicaEntity } from './entities/unidad-organica.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UnidadOrganicaEntity])],
  controllers: [UnidadOrganicaController],
  providers: [UnidadOrganicaService],
})
export class UnidadOrganicaModule {}
