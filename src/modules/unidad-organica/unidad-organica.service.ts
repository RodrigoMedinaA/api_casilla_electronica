import { Injectable } from '@nestjs/common';
import { CreateUnidadOrganicaDto } from './dto/create-unidad-organica.dto';
import { UpdateUnidadOrganicaDto } from './dto/update-unidad-organica.dto';

@Injectable()
export class UnidadOrganicaService {
  create(createUnidadOrganicaDto: CreateUnidadOrganicaDto) {
    return 'This action adds a new unidadOrganica';
  }

  findAll() {
    return `This action returns all unidadOrganica`;
  }

  findOne(id: number) {
    return `This action returns a #${id} unidadOrganica`;
  }

  update(id: number, updateUnidadOrganicaDto: UpdateUnidadOrganicaDto) {
    return `This action updates a #${id} unidadOrganica`;
  }

  remove(id: number) {
    return `This action removes a #${id} unidadOrganica`;
  }
}
