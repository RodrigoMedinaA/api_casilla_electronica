import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { AnexoEntity } from './src/modules/anexo/entities/anexo.entity';
import { EstadoTramiteEntity } from './src/modules/estado-tramite/entities/estado-tramite.entity';
import { HistorialEntity } from './src/modules/historial/entities/historial.entity';
import { PerfilCiudadanoEntity } from './src/modules/perfil-ciudadano/entities/perfil-ciudadano.entity';
import { TipoDocumentoEntity } from './src/modules/masters/tipo_documento/entities/tipo_documento.entity';
import { TipoTramiteEntity } from './src/modules/tipo-tramite/entities/tipo-tramite.entity';
import { TramiteEntity } from './src/modules/tramite/entities/tramite.entity';
import { UnidadOrganicaEntity } from './src/modules/unidad-organica/entities/unidad-organica.entity';
import { UsuarioEntity } from './src/modules/usuario/entities/usuario.entity';

// Carga manualmente el archivo .env para el CLI
config(); 

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: false, // Obligatorio: false para usar migraciones
  entities: [
    AnexoEntity,
    EstadoTramiteEntity,
    HistorialEntity,
    PerfilCiudadanoEntity,
    TipoDocumentoEntity,
    TipoTramiteEntity,
    TramiteEntity,
    UnidadOrganicaEntity,
    UsuarioEntity,
  ],
  migrations: ['src/migrations/*.ts'], // Carpeta donde se guardarán las migraciones
});