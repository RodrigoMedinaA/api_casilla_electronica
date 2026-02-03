import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { TramiteEntity } from '../../tramite/entities/tramite.entity';
import { UnidadOrganicaEntity } from '../../unidad-organica/entities/unidad-organica.entity';
import { EstadoTramiteEntity } from '../../estado-tramite/entities/estado-tramite.entity';

@Entity('historiales')
export class HistorialEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => TramiteEntity)
  @JoinColumn({ name: 'id_tramite' })
  tramite: TramiteEntity;

  @Column({ name: 'id_tramite' })
  id_tramite: number;

  @ManyToOne(() => UnidadOrganicaEntity)
  @JoinColumn({ name: 'id_unidad_organica' })
  unidad_organica: UnidadOrganicaEntity;

  @Column({ name: 'id_unidad_organica' })
  id_unidad_organica: number;

  @ManyToOne(() => EstadoTramiteEntity)
  @JoinColumn({ name: 'id_estado_tramite' })
  estado_tramite: EstadoTramiteEntity;

  @Column({ name: 'id_estado_tramite' })
  id_estado_tramite: number;

  @Column({ type: 'datetime' })
  fecha_movimiento: Date;

  @Column({ type: 'varchar', length: 255 })
  observacion: string;
}
