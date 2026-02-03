import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('estados_tramite')
export class EstadoTramiteEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  tipo: string;
}
