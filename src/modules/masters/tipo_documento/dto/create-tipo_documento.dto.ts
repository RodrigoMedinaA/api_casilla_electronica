import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsNotEmpty } from "class-validator";

export class CreateTipoDocumentoDto {
    @ApiProperty({ description: 'Tipo de documento', example: 'DNI' })
    @IsString()
    @IsNotEmpty()
    tipo: string;
}
