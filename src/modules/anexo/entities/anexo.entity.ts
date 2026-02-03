import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { TramiteEntity } from '../../tramite/entities/tramite.entity';

@Entity('anexos')
export class AnexoEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => TramiteEntity)
  @JoinColumn({ name: 'id_tramite' })
  tramite: TramiteEntity;

  @Column({ name: 'id_tramite' })
  id_tramite: number;

  @Column({ type: 'varchar', length: 255 })
  nombre_archivo: string;

  @Column({ type: 'varchar', length: 255 })
  url_pdf: string;

  @Column({ type: 'datetime' })
  fecha_subida: Date;
}
