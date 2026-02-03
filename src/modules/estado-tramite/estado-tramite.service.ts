import { Injectable } from '@nestjs/common';
import { CreateEstadoTramiteDto } from './dto/create-estado-tramite.dto';
import { UpdateEstadoTramiteDto } from './dto/update-estado-tramite.dto';

@Injectable()
export class EstadoTramiteService {
  create(createEstadoTramiteDto: CreateEstadoTramiteDto) {
    return 'This action adds a new estadoTramite';
  }

  findAll() {
    return `This action returns all estadoTramite`;
  }

  findOne(id: number) {
    return `This action returns a #${id} estadoTramite`;
  }

  update(id: number, updateEstadoTramiteDto: UpdateEstadoTramiteDto) {
    return `This action updates a #${id} estadoTramite`;
  }

  remove(id: number) {
    return `This action removes a #${id} estadoTramite`;
  }
}
