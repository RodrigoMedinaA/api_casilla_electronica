import { Injectable } from '@nestjs/common';
import { CreatePerfilCiudadanoDto } from './dto/create-perfil-ciudadano.dto';
import { UpdatePerfilCiudadanoDto } from './dto/update-perfil-ciudadano.dto';

@Injectable()
export class PerfilCiudadanoService {
  create(createPerfilCiudadanoDto: CreatePerfilCiudadanoDto) {
    return 'This action adds a new perfilCiudadano';
  }

  findAll() {
    return `This action returns all perfilCiudadano`;
  }

  findOne(id: number) {
    return `This action returns a #${id} perfilCiudadano`;
  }

  update(id: number, updatePerfilCiudadanoDto: UpdatePerfilCiudadanoDto) {
    return `This action updates a #${id} perfilCiudadano`;
  }

  remove(id: number) {
    return `This action removes a #${id} perfilCiudadano`;
  }
}
