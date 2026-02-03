import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('tipos_tramite')
export class TipoTramiteEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  tipo: string;
}
