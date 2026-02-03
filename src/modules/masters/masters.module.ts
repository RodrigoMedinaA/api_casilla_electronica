import { Module } from '@nestjs/common';
import { TipoDocumentoModule } from './tipo_documento/tipo_documento.module';

@Module({
  imports: [
    TipoDocumentoModule,
  ],
  exports: [
    TipoDocumentoModule,
  ],
})
export class MastersModule {}
