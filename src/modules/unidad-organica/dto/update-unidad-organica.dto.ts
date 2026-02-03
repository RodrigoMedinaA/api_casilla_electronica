import { PartialType } from '@nestjs/mapped-types';
import { CreateUnidadOrganicaDto } from './create-unidad-organica.dto';

export class UpdateUnidadOrganicaDto extends PartialType(CreateUnidadOrganicaDto) {}
