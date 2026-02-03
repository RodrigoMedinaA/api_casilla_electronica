import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToOne } from 'typeorm';
import { UsuarioEntity } from '../../usuario/entities/usuario.entity';
import { TipoDocumentoEntity } from '../../masters/tipo_documento/entities/tipo_documento.entity';

@Entity('perfiles_ciudadano')
export class PerfilCiudadanoEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => UsuarioEntity)
  @JoinColumn({ name: 'id_usuario' })
  usuario: UsuarioEntity;
  
  @Column({ name: 'id_usuario' })
  id_usuario: number;

  @ManyToOne(() => TipoDocumentoEntity)
  @JoinColumn({ name: 'id_tipo_doc' })
  tipo_documento: TipoDocumentoEntity;

  @Column({ name: 'id_tipo_doc' })
  id_tipo_doc: number;

  @Column({ type: 'varchar', length: 255 })
  nro_doc: string;

  @Column({ type: 'varchar', length: 255 })
  mail: string;

  @Column({ type: 'varchar', length: 255 })
  telefono: string;

  @Column({ type: 'varchar', length: 255 })
  nombre: string;

  @Column({ type: 'varchar', length: 255 })
  paterno: string;

  @Column({ type: 'varchar', length: 255 })
  materno: string;

  @Column({ type: 'varchar', length: 255 })
  pais: string;

  @Column({ type: 'date' })
  fecha_nacimiento: Date;

  @Column({ type: 'varchar', length: 255 })
  sexo: string;

  @Column({ type: 'varchar', length: 255 })
  razon_social: string;
}
