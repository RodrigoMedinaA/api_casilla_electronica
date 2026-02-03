import { MigrationInterface, QueryRunner } from "typeorm";

export class UniqueNombreAndInstitucionIdOnCargoEntity1769712139206 implements MigrationInterface {
    name = 'UniqueNombreAndInstitucionIdOnCargoEntity1769712139206'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cargos" ADD CONSTRAINT "UQ_cargo_nombre_institucion" UNIQUE ("nombre", "institucion_id")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cargos" DROP CONSTRAINT "UQ_cargo_nombre_institucion"`);
    }

}
