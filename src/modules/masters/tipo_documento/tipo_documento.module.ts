import { Module } from '@nestjs/common';
import { TipoDocumentoService } from './tipo_documento.service';
import { TipoDocumentoController } from './tipo_documento.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TipoDocumentoEntity } from './entities/tipo_documento.entity';

@Module({
  controllers: [TipoDocumentoController],
  providers: [TipoDocumentoService],
  imports: [TypeOrmModule.forFeature([TipoDocumentoEntity])],
  exports: [TypeOrmModule, TipoDocumentoService],
})
export class TipoDocumentoModule {}
