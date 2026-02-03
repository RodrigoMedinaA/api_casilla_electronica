import { MigrationInterface, QueryRunner } from "typeorm";

export class MetodoEnvioUnicoValorDescripcion1769710148918 implements MigrationInterface {
    name = 'MetodoEnvioUnicoValorDescripcion1769710148918'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "metodo_envio" ADD CONSTRAINT "UQ_706d923132684e746d5722e4215" UNIQUE ("descripcion")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "metodo_envio" DROP CONSTRAINT "UQ_706d923132684e746d5722e4215"`);
    }

}
