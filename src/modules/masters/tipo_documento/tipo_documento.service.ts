import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { CreateTipoDocumentoDto } from './dto/create-tipo_documento.dto';
import { PatchTipoDocumentoDto } from './dto/patch-tipo_documento.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { TipoDocumentoEntity } from './entities/tipo_documento.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TipoDocumentoService {

  constructor(
    @InjectRepository(TipoDocumentoEntity)
    private readonly tipoDocumentoRepository: Repository<TipoDocumentoEntity>,
  ) { }

  async create(createTipoDocumentoDto: CreateTipoDocumentoDto) {
    const existeTipoDocumento = await this.tipoDocumentoRepository.findOne({ where: { tipo: createTipoDocumentoDto.tipo } });
    if (existeTipoDocumento) {
      throw new ConflictException('Tipo de documento ya existe');
    }
    const nuevoTipoDocumento = this.tipoDocumentoRepository.create(createTipoDocumentoDto);
    return this.tipoDocumentoRepository.save(nuevoTipoDocumento);
  }

  async findAll() {
    const tiposDocumento = await this.tipoDocumentoRepository.find();
    return tiposDocumento;
  }

  async findOne(id: number) {
    const tipoDocumento = await this.tipoDocumentoRepository.findOne({ where: { id } });
    if (!tipoDocumento) {
      throw new NotFoundException(`Tipo de documento con ID ${id} no encontrado`);
    }
    return tipoDocumento;
  }

  async update(id: number, updateTipoDocumentoDto: PatchTipoDocumentoDto) {
    const tipoDocumento = await this.tipoDocumentoRepository.findOne({ where: { id } });
    if (!tipoDocumento) {
      throw new NotFoundException('Tipo de documento no encontrado');
    }
    return this.tipoDocumentoRepository.save({ ...tipoDocumento, ...updateTipoDocumentoDto });
  }

  async remove(id: number) {
    const result = await this.tipoDocumentoRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`El tipo de documento con ID ${id} no existe`);
    }
    return { message: 'Tipo de documento eliminado exitosamente' };
  }
}

