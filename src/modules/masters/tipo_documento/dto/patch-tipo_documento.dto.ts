import { PartialType } from '@nestjs/mapped-types';
import { CreateTipoDocumentoDto } from './create-tipo_documento.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsBoolean } from 'class-validator';

export class PatchTipoDocumentoDto extends PartialType(CreateTipoDocumentoDto) {

    @ApiProperty({ description: 'Descripción del tipo de documento', example: 'Pasaporte' })
    @IsString()
    @IsOptional()
    descripcion?: string;

    @ApiProperty({ description: 'Estado del registro', example: true, default: true })
    @IsBoolean()
    @IsOptional()
    estado?: boolean;

}
