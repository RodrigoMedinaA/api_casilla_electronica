import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUniqueEventos1769715645112 implements MigrationInterface {
    name = 'AddUniqueEventos1769715645112'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "eventos" ADD CONSTRAINT "UQ_9b4bc064a9089acef099d8335df" UNIQUE ("nombre")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "eventos" DROP CONSTRAINT "UQ_9b4bc064a9089acef099d8335df"`);
    }

}
