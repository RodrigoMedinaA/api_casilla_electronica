import { Module } from '@nestjs/common';
import { PerfilCiudadanoService } from './perfil-ciudadano.service';
import { PerfilCiudadanoController } from './perfil-ciudadano.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PerfilCiudadanoEntity } from './entities/perfil-ciudadano.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PerfilCiudadanoEntity])],
  controllers: [PerfilCiudadanoController],
  providers: [PerfilCiudadanoService],
})
export class PerfilCiudadanoModule {}
