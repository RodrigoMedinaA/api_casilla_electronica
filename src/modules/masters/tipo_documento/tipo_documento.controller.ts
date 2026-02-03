import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { TipoDocumentoService } from './tipo_documento.service';
import { CreateTipoDocumentoDto } from './dto/create-tipo_documento.dto';
import { PatchTipoDocumentoDto } from './dto/patch-tipo_documento.dto';
import { TipoDocumentoEntity } from './entities/tipo_documento.entity';

@ApiTags('Tipos de Documento')
@Controller('tipo-documento')
export class TipoDocumentoController {
  constructor(private readonly tipoDocumentoService: TipoDocumentoService) { }

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo tipo de documento' })
  @ApiResponse({ status: 201, description: 'Tipo de documento creado exitosamente', type: TipoDocumentoEntity })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  create(@Body() createTipoDocumentoDto: CreateTipoDocumentoDto) {
    return this.tipoDocumentoService.create(createTipoDocumentoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los tipos de documento' })
  @ApiResponse({ status: 200, description: 'Lista de tipos de documento', type: [TipoDocumentoEntity] })
  findAll() {
    return this.tipoDocumentoService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un tipo de documento por ID' })
  @ApiParam({ name: 'id', description: 'ID del tipo de documento', type: Number })
  @ApiResponse({ status: 200, description: 'Tipo de documento encontrado', type: TipoDocumentoEntity })
  @ApiResponse({ status: 404, description: 'Tipo de documento no encontrado' })
  findOne(@Param('id') id: string) {
    return this.tipoDocumentoService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un tipo de documento' })
  @ApiParam({ name: 'id', description: 'ID del tipo de documento', type: Number })
  @ApiResponse({ status: 200, description: 'Tipo de documento actualizado exitosamente', type: TipoDocumentoEntity })
  @ApiResponse({ status: 404, description: 'Tipo de documento no encontrado' })
  update(@Param('id') id: string, @Body() updateTipoDocumentoDto: PatchTipoDocumentoDto) {
    return this.tipoDocumentoService.update(+id, updateTipoDocumentoDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un tipo de documento' })
  @ApiParam({ name: 'id', description: 'ID del tipo de documento', type: Number })
  @ApiResponse({ status: 200, description: 'Tipo de documento eliminado exitosamente' })
  @ApiResponse({ status: 404, description: 'Tipo de documento no encontrado' })
  remove(@Param('id') id: string) {
    return this.tipoDocumentoService.remove(+id);
  }
}
