import { MigrationInterface, QueryRunner } from "typeorm";

export class UniqueForDateAndNameOnEventos1769804432290 implements MigrationInterface {
    name = 'UniqueForDateAndNameOnEventos1769804432290'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "eventos" ADD CONSTRAINT "UQ_evento_nombre_fecha" UNIQUE ("nombre", "fecha_inicio")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "eventos" DROP CONSTRAINT "UQ_evento_nombre_fecha"`);
    }

}
