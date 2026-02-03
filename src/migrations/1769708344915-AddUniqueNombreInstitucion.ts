import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUniqueNombreInstitucion1769708344915 implements MigrationInterface {
    name = 'AddUniqueNombreInstitucion1769708344915'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "instituciones" ADD CONSTRAINT "UQ_f54d2a3573c21c9effef8ae5712" UNIQUE ("nombre")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "instituciones" DROP CONSTRAINT "UQ_f54d2a3573c21c9effef8ae5712"`);
    }

}
