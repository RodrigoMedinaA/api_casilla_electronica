import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { UsuarioEntity } from '../../usuario/entities/usuario.entity';
import { TipoTramiteEntity } from '../../tipo-tramite/entities/tipo-tramite.entity';
import { EstadoTramiteEntity } from '../../estado-tramite/entities/estado-tramite.entity';

@Entity('tramites')
export class TramiteEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  codigo_expediente: string;

  @Column({ type: 'datetime' })
  fecha_creacion: Date;

  @Column({ type: 'varchar', length: 255 })
  asunto: string;

  @ManyToOne(() => UsuarioEntity)
  @JoinColumn({ name: 'id_usuario' })
  usuario: UsuarioEntity;

  @Column({ name: 'id_usuario' })
  id_usuario: number;

  @ManyToOne(() => TipoTramiteEntity)
  @JoinColumn({ name: 'id_tipo_tramite' })
  tipo_tramite: TipoTramiteEntity;

  @Column({ name: 'id_tipo_tramite' })
  id_tipo_tramite: number;

  @ManyToOne(() => EstadoTramiteEntity)
  @JoinColumn({ name: 'id_estado_tramite' })
  estado_tramite: EstadoTramiteEntity;

  @Column({ name: 'id_estado_tramite' })
  id_estado_tramite: number;
}
