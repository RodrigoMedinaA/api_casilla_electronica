import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangeEventoFechaToTimestamptz1769805267594 implements MigrationInterface {
    name = 'ChangeEventoFechaToTimestamptz1769805267594'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "eventos" DROP CONSTRAINT "UQ_evento_nombre_fecha"`);
        await queryRunner.query(`ALTER TABLE "eventos" DROP COLUMN "fecha_inicio"`);
        await queryRunner.query(`ALTER TABLE "eventos" ADD "fecha_inicio" TIMESTAMP WITH TIME ZONE NOT NULL`);
        await queryRunner.query(`ALTER TABLE "eventos" ADD CONSTRAINT "UQ_evento_nombre_fecha" UNIQUE ("nombre", "fecha_inicio")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "eventos" DROP CONSTRAINT "UQ_evento_nombre_fecha"`);
        await queryRunner.query(`ALTER TABLE "eventos" DROP COLUMN "fecha_inicio"`);
        await queryRunner.query(`ALTER TABLE "eventos" ADD "fecha_inicio" TIMESTAMP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "eventos" ADD CONSTRAINT "UQ_evento_nombre_fecha" UNIQUE ("nombre", "fecha_inicio")`);
    }

}
