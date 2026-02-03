import { Module } from '@nestjs/common';
import { TipoTramiteService } from './tipo-tramite.service';
import { TipoTramiteController } from './tipo-tramite.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TipoTramiteEntity } from './entities/tipo-tramite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TipoTramiteEntity])],
  controllers: [TipoTramiteController],
  providers: [TipoTramiteService],
})
export class TipoTramiteModule {}
