import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUniqueToPersonaNumeroDocumento1769808623163 implements MigrationInterface {
    name = 'AddUniqueToPersonaNumeroDocumento1769808623163'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "eventos" DROP CONSTRAINT "UQ_evento_nombre_fecha"`);
        await queryRunner.query(`ALTER TABLE "eventos" DROP COLUMN "fecha_inicio"`);
        await queryRunner.query(`ALTER TABLE "eventos" ADD "fecha_inicio" date NOT NULL`);
        await queryRunner.query(`ALTER TABLE "personas" ADD CONSTRAINT "UQ_8636062e926a684e8e3a58d50af" UNIQUE ("numero_documento")`);
        await queryRunner.query(`ALTER TABLE "instituciones" ADD CONSTRAINT "UQ_f54d2a3573c21c9effef8ae5712" UNIQUE ("nombre")`);
        await queryRunner.query(`ALTER TABLE "eventos" ADD CONSTRAINT "UQ_evento_nombre_fecha" UNIQUE ("nombre", "fecha_inicio")`);
        await queryRunner.query(`ALTER TABLE "cargos" ADD CONSTRAINT "UQ_cargo_nombre_institucion" UNIQUE ("nombre", "institucion_id")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cargos" DROP CONSTRAINT "UQ_cargo_nombre_institucion"`);
        await queryRunner.query(`ALTER TABLE "eventos" DROP CONSTRAINT "UQ_evento_nombre_fecha"`);
        await queryRunner.query(`ALTER TABLE "instituciones" DROP CONSTRAINT "UQ_f54d2a3573c21c9effef8ae5712"`);
        await queryRunner.query(`ALTER TABLE "personas" DROP CONSTRAINT "UQ_8636062e926a684e8e3a58d50af"`);
        await queryRunner.query(`ALTER TABLE "eventos" DROP COLUMN "fecha_inicio"`);
        await queryRunner.query(`ALTER TABLE "eventos" ADD "fecha_inicio" TIMESTAMP WITH TIME ZONE NOT NULL`);
        await queryRunner.query(`ALTER TABLE "eventos" ADD CONSTRAINT "UQ_evento_nombre_fecha" UNIQUE ("nombre", "fecha_inicio")`);
    }

}
