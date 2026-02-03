import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('unidades_organicas')
export class UnidadOrganicaEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  nombre: string;
}
