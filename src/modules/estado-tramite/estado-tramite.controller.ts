import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EstadoTramiteService } from './estado-tramite.service';
import { CreateEstadoTramiteDto } from './dto/create-estado-tramite.dto';
import { UpdateEstadoTramiteDto } from './dto/update-estado-tramite.dto';

@Controller('estado-tramite')
export class EstadoTramiteController {
  constructor(private readonly estadoTramiteService: EstadoTramiteService) {}

  @Post()
  create(@Body() createEstadoTramiteDto: CreateEstadoTramiteDto) {
    return this.estadoTramiteService.create(createEstadoTramiteDto);
  }

  @Get()
  findAll() {
    return this.estadoTramiteService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.estadoTramiteService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEstadoTramiteDto: UpdateEstadoTramiteDto) {
    return this.estadoTramiteService.update(+id, updateEstadoTramiteDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.estadoTramiteService.remove(+id);
  }
}
