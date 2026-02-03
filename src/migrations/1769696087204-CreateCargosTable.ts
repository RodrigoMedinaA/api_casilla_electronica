import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateCargosTable1769696087204 implements MigrationInterface {
    name = 'CreateCargosTable1769696087204'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "cargos" ("id" SERIAL NOT NULL, "nombre" character varying(255) NOT NULL, "institucion_id" integer, CONSTRAINT "PK_052f813788106484e4ef7cd1745" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "cargos" ADD CONSTRAINT "FK_abafde0c46608d3152d91ac8399" FOREIGN KEY ("institucion_id") REFERENCES "instituciones"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cargos" DROP CONSTRAINT "FK_abafde0c46608d3152d91ac8399"`);
        await queryRunner.query(`DROP TABLE "cargos"`);
    }

}
