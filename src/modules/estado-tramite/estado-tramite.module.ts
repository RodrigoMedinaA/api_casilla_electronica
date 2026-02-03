import { Module } from '@nestjs/common';
import { EstadoTramiteService } from './estado-tramite.service';
import { EstadoTramiteController } from './estado-tramite.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EstadoTramiteEntity } from './entities/estado-tramite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EstadoTramiteEntity])],
  controllers: [EstadoTramiteController],
  providers: [EstadoTramiteService],
})
export class EstadoTramiteModule {}
