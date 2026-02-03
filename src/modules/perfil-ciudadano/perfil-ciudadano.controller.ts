import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PerfilCiudadanoService } from './perfil-ciudadano.service';
import { CreatePerfilCiudadanoDto } from './dto/create-perfil-ciudadano.dto';
import { UpdatePerfilCiudadanoDto } from './dto/update-perfil-ciudadano.dto';

@Controller('perfil-ciudadano')
export class PerfilCiudadanoController {
  constructor(private readonly perfilCiudadanoService: PerfilCiudadanoService) {}

  @Post()
  create(@Body() createPerfilCiudadanoDto: CreatePerfilCiudadanoDto) {
    return this.perfilCiudadanoService.create(createPerfilCiudadanoDto);
  }

  @Get()
  findAll() {
    return this.perfilCiudadanoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.perfilCiudadanoService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePerfilCiudadanoDto: UpdatePerfilCiudadanoDto) {
    return this.perfilCiudadanoService.update(+id, updatePerfilCiudadanoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.perfilCiudadanoService.remove(+id);
  }
}
