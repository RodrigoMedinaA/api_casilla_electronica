import { MigrationInterface, QueryRunner } from "typeorm";

export class CrearTablaInstitucion1769695798004 implements MigrationInterface {
    name = 'CrearTablaInstitucion1769695798004'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "instituciones" ("id" SERIAL NOT NULL, "nombre" character varying(255) NOT NULL, CONSTRAINT "PK_4be89b4d1536e4588a73f2247d8" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "instituciones"`);
    }

}
