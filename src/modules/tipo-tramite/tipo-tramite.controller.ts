import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TipoTramiteService } from './tipo-tramite.service';
import { CreateTipoTramiteDto } from './dto/create-tipo-tramite.dto';
import { UpdateTipoTramiteDto } from './dto/update-tipo-tramite.dto';

@Controller('tipo-tramite')
export class TipoTramiteController {
  constructor(private readonly tipoTramiteService: TipoTramiteService) {}

  @Post()
  create(@Body() createTipoTramiteDto: CreateTipoTramiteDto) {
    return this.tipoTramiteService.create(createTipoTramiteDto);
  }

  @Get()
  findAll() {
    return this.tipoTramiteService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tipoTramiteService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTipoTramiteDto: UpdateTipoTramiteDto) {
    return this.tipoTramiteService.update(+id, updateTipoTramiteDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tipoTramiteService.remove(+id);
  }
}
