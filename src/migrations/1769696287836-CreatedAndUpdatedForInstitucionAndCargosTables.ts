import { MigrationInterface, QueryRunner } from "typeorm";

export class CreatedAndUpdatedForInstitucionAndCargosTables1769696287836 implements MigrationInterface {
    name = 'CreatedAndUpdatedForInstitucionAndCargosTables1769696287836'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cargos" ADD "estado" boolean NOT NULL DEFAULT true`);
        await queryRunner.query(`ALTER TABLE "cargos" ADD "created_at" TIMESTAMP NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "cargos" ADD "updated_at" TIMESTAMP NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "instituciones" ADD "estado" boolean NOT NULL DEFAULT true`);
        await queryRunner.query(`ALTER TABLE "instituciones" ADD "created_at" TIMESTAMP NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "instituciones" ADD "updated_at" TIMESTAMP NOT NULL DEFAULT now()`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "instituciones" DROP COLUMN "updated_at"`);
        await queryRunner.query(`ALTER TABLE "instituciones" DROP COLUMN "created_at"`);
        await queryRunner.query(`ALTER TABLE "instituciones" DROP COLUMN "estado"`);
        await queryRunner.query(`ALTER TABLE "cargos" DROP COLUMN "updated_at"`);
        await queryRunner.query(`ALTER TABLE "cargos" DROP COLUMN "created_at"`);
        await queryRunner.query(`ALTER TABLE "cargos" DROP COLUMN "estado"`);
    }

}
