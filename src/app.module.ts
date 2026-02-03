import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { typeOrmConfig } from './config/typeorm.config';

// Módulos agrupados
import { MastersModule } from './modules/masters/masters.module';

// Módulos principales
import { LoggerMiddleware } from './modules/common/middleware/logger/logger.middleware';
import { AnexoModule } from './modules/anexo/anexo.module';
import { EstadoTramiteModule } from './modules/estado-tramite/estado-tramite.module';
import { HistorialModule } from './modules/historial/historial.module';
import { PerfilCiudadanoModule } from './modules/perfil-ciudadano/perfil-ciudadano.module';
import { TipoTramiteModule } from './modules/tipo-tramite/tipo-tramite.module';
import { TramiteModule } from './modules/tramite/tramite.module';
import { UnidadOrganicaModule } from './modules/unidad-organica/unidad-organica.module';
import { UsuarioModule } from './modules/usuario/usuario.module';

@Module({
  imports: [
    // 1. Cargar el ConfigModule de forma global
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // 2. Configurar TypeORM usando la configuración externa
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) =>
        typeOrmConfig(config),
    }),

    // 3. Módulos maestros (Paises, TipoDocumento, MetodoEnvio)
    MastersModule,

    // 4. Módulos principales
    AnexoModule,
    EstadoTramiteModule,
    HistorialModule,
    PerfilCiudadanoModule,
    TipoTramiteModule,
    TramiteModule,
    UnidadOrganicaModule,
    UsuarioModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes({ path: '*', method: RequestMethod.ALL });
  }
}
