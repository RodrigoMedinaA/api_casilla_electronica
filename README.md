# API MoliEventos

npm i -g @nestjs/cli
```

## Instalación

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd api-molieventos
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Dependencias principales

Si necesitas instalarlas manualmente:

```bash
# TypeORM + PostgreSQL
npm install --save @nestjs/typeorm typeorm pg

# Configuración con variables de entorno
npm install --save @nestjs/config

# Documentación Swagger
npm install --save @nestjs/swagger

# Validación de DTOs
npm install --save class-validator class-transformer
```

### 4. Configurar variables de entorno

Crear archivo `.env` en la raíz del proyecto:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=tu_password
DB_NAME=molieventos
PORT=3000
```

### 5. Ejecutar la aplicación

```bash
# Desarrollo
npm run start:dev

# Producción
npm run build
npm run start:prod
```

## Migraciones

TypeORM utiliza migraciones para sincronizar los cambios del modelo con la base de datos.

### Comandos disponibles

| Comando                                                        | Descripción                                                 |
| -------------------------------------------------------------- | ----------------------------------------------------------- |
| `npm run migration:generate -- src/migrations/NombreMigracion` | Genera una migración basada en los cambios de las entidades |
| `npm run migration:run`                                        | Ejecuta las migraciones pendientes                          |
| `npm run migration:revert`                                     | Revierte la última migración ejecutada                      |

### Flujo de trabajo

1. **Modificar entidades** - Realiza cambios en los archivos `.entity.ts`

2. **Generar migración**

   ```bash
   npm run migration:generate -- src/migrations/CreateInitialTables
   ```

3. **Revisar la migración** - Verificar el archivo generado en `src/migrations/`

4. **Ejecutar migración**

   ```bash
   npm run migration:run
   ```

5. **Si necesitas revertir**
   ```bash
   npm run migration:revert
   ```

> ⚠️ **Importante**: Nunca uses `synchronize: true` en producción. Siempre usa migraciones.

## Documentación API

Swagger UI disponible en: `http://localhost:3000/api`

## Entidades y Relaciones

```
┌─────────────────┐     ┌─────────────────┐
│  Institucion    │────<│     Cargo       │
│  (id, nombre)   │     │ (id, nombre)    │
└─────────────────┘     └────────┬────────┘
                                 │
┌─────────────────┐              │
│      Pais       │──────────────┤
│ (id, nombre,    │              │
│  prefijo)       │              ▼
└─────────────────┘     ┌─────────────────┐
                        │    Persona      │
┌─────────────────┐     │ (id:UUID,       │
│ TipoDocumento   │────>│  nombres,       │
│ (id, descripcion)     │  apellidos,     │
└─────────────────┘     │  numero_doc)    │
                        └────────┬────────┘
                                 │
┌─────────────────┐              │
│     Evento      │              │
│ (id:UUID,       │              │
│  nombre,        │              │
│  fecha_inicio,  │              ▼
│  lugar, activo) │     ┌─────────────────┐
└────────┬────────┘     │   Invitacion    │
         │              │ (id:UUID,       │
         └─────────────>│  codigo_unico,  │
                        │  qr_path,       │
┌─────────────────┐     │  estado_conf,   │
│  MetodoEnvio    │────>│  qr_valido,     │
│ (id, descripcion)     │  ingreso_at)    │
└─────────────────┘     └─────────────────┘
```

### Resumen de relaciones

| Entidad       | Relación | Entidad relacionada          |
| ------------- | -------- | ---------------------------- |
| Institucion   | 1:N      | Cargo                        |
| Cargo         | N:1      | Institucion                  |
| Cargo         | 1:N      | Persona                      |
| Pais          | 1:N      | Persona                      |
| TipoDocumento | 1:N      | Persona                      |
| Persona       | N:1      | Cargo, Pais, TipoDocumento   |
| Persona       | 1:N      | Invitacion                   |
| Evento        | 1:N      | Invitacion                   |
| MetodoEnvio   | 1:N      | Invitacion                   |
| Invitacion    | N:1      | Persona, Evento, MetodoEnvio |

### Notas

- **UUID**: `Persona`, `Evento` e `Invitacion` usan UUID como ID
- **Campos comunes**: Todas las entidades incluyen `estado`, `created_at`, `updated_at`
- **Enum**: `Invitacion.estado_confirmacion` = PENDIENTE | CONFIRMADO | RECHAZADO
