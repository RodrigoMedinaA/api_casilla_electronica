import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateFullRelationsAndTables1769697478429 implements MigrationInterface {
    name = 'CreateFullRelationsAndTables1769697478429'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "tipo_documento" ("id" SERIAL NOT NULL, "descripcion" character varying(255) NOT NULL, "estado" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_ccf0dfc0ddc7e65312a3ca35ff1" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "paises" ("id" SERIAL NOT NULL, "nombre" character varying(255) NOT NULL, "prefijo" character varying(5) NOT NULL, "estado" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_6b10c7997f3076c02e73c63b043" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "eventos" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "nombre" character varying(255) NOT NULL, "fecha_inicio" TIMESTAMP NOT NULL, "lugar" character varying(255) NOT NULL, "activo" boolean NOT NULL DEFAULT true, "estado" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_40d4a3c6a4bfd24280cb97a509e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "metodo_envio" ("id" SERIAL NOT NULL, "descripcion" character varying(255) NOT NULL, "estado" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_53c9c61bd329c6feb1081d6febb" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."invitaciones_estado_confirmacion_enum" AS ENUM('PENDIENTE', 'CONFIRMADO', 'RECHAZADO')`);
        await queryRunner.query(`CREATE TABLE "invitaciones" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "codigo_unico" character varying(100) NOT NULL, "qr_path" text, "es_invitado_previo" boolean NOT NULL DEFAULT false, "estado_confirmacion" "public"."invitaciones_estado_confirmacion_enum" NOT NULL DEFAULT 'PENDIENTE', "qr_valido" boolean NOT NULL DEFAULT true, "ingreso_at" TIMESTAMP, "estado" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "persona_id" uuid, "evento_id" uuid, "metodo_envio_id" integer, CONSTRAINT "PK_224c1573f98dbf3c1c825bc447f" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "personas" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "nombres" character varying(255) NOT NULL, "apellidos" character varying(255) NOT NULL, "numero_documento" character varying(50) NOT NULL, "numero_celular" character varying(20) NOT NULL, "estado" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "tipo_documento_id" integer, "pais_id" integer, "cargo_id" integer, CONSTRAINT "PK_714aa5d028f8f3e6645e971cecd" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "invitaciones" ADD CONSTRAINT "FK_faf3bf3c3c93d80f205b3faf320" FOREIGN KEY ("persona_id") REFERENCES "personas"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "invitaciones" ADD CONSTRAINT "FK_cb1d2b125f5f1e2b2e8380f9658" FOREIGN KEY ("evento_id") REFERENCES "eventos"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "invitaciones" ADD CONSTRAINT "FK_93583e106e8f88e52e29d5bc433" FOREIGN KEY ("metodo_envio_id") REFERENCES "metodo_envio"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "personas" ADD CONSTRAINT "FK_459653450bb1d19d45fd8c96392" FOREIGN KEY ("tipo_documento_id") REFERENCES "tipo_documento"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "personas" ADD CONSTRAINT "FK_893d881089d67ba38e1e213417c" FOREIGN KEY ("pais_id") REFERENCES "paises"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "personas" ADD CONSTRAINT "FK_1b7722d1d49803291151961796c" FOREIGN KEY ("cargo_id") REFERENCES "cargos"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "personas" DROP CONSTRAINT "FK_1b7722d1d49803291151961796c"`);
        await queryRunner.query(`ALTER TABLE "personas" DROP CONSTRAINT "FK_893d881089d67ba38e1e213417c"`);
        await queryRunner.query(`ALTER TABLE "personas" DROP CONSTRAINT "FK_459653450bb1d19d45fd8c96392"`);
        await queryRunner.query(`ALTER TABLE "invitaciones" DROP CONSTRAINT "FK_93583e106e8f88e52e29d5bc433"`);
        await queryRunner.query(`ALTER TABLE "invitaciones" DROP CONSTRAINT "FK_cb1d2b125f5f1e2b2e8380f9658"`);
        await queryRunner.query(`ALTER TABLE "invitaciones" DROP CONSTRAINT "FK_faf3bf3c3c93d80f205b3faf320"`);
        await queryRunner.query(`DROP TABLE "personas"`);
        await queryRunner.query(`DROP TABLE "invitaciones"`);
        await queryRunner.query(`DROP TYPE "public"."invitaciones_estado_confirmacion_enum"`);
        await queryRunner.query(`DROP TABLE "metodo_envio"`);
        await queryRunner.query(`DROP TABLE "eventos"`);
        await queryRunner.query(`DROP TABLE "paises"`);
        await queryRunner.query(`DROP TABLE "tipo_documento"`);
    }

}
