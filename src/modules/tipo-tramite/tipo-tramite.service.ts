import { Injectable } from '@nestjs/common';
import { CreateTipoTramiteDto } from './dto/create-tipo-tramite.dto';
import { UpdateTipoTramiteDto } from './dto/update-tipo-tramite.dto';

@Injectable()
export class TipoTramiteService {
  create(createTipoTramiteDto: CreateTipoTramiteDto) {
    return 'This action adds a new tipoTramite';
  }

  findAll() {
    return `This action returns all tipoTramite`;
  }

  findOne(id: number) {
    return `This action returns a #${id} tipoTramite`;
  }

  update(id: number, updateTipoTramiteDto: UpdateTipoTramiteDto) {
    return `This action updates a #${id} tipoTramite`;
  }

  remove(id: number) {
    return `This action removes a #${id} tipoTramite`;
  }
}
