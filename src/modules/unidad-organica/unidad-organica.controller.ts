import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UnidadOrganicaService } from './unidad-organica.service';
import { CreateUnidadOrganicaDto } from './dto/create-unidad-organica.dto';
import { UpdateUnidadOrganicaDto } from './dto/update-unidad-organica.dto';

@Controller('unidad-organica')
export class UnidadOrganicaController {
  constructor(private readonly unidadOrganicaService: UnidadOrganicaService) {}

  @Post()
  create(@Body() createUnidadOrganicaDto: CreateUnidadOrganicaDto) {
    return this.unidadOrganicaService.create(createUnidadOrganicaDto);
  }

  @Get()
  findAll() {
    return this.unidadOrganicaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.unidadOrganicaService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUnidadOrganicaDto: UpdateUnidadOrganicaDto) {
    return this.unidadOrganicaService.update(+id, updateUnidadOrganicaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.unidadOrganicaService.remove(+id);
  }
}
