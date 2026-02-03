import { PartialType } from '@nestjs/mapped-types';
import { CreatePerfilCiudadanoDto } from './create-perfil-ciudadano.dto';

export class UpdatePerfilCiudadanoDto extends PartialType(CreatePerfilCiudadanoDto) {}
