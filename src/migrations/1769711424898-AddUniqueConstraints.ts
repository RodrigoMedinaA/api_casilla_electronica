import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUniqueConstraints1769711424898 implements MigrationInterface {
    name = 'AddUniqueConstraints1769711424898'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tipo_documento" ADD CONSTRAINT "UQ_97c3a0d930f595b9a56eacb9214" UNIQUE ("descripcion")`);
        await queryRunner.query(`ALTER TABLE "paises" ADD CONSTRAINT "UQ_8a6179494dc1de9e839de612925" UNIQUE ("nombre")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "paises" DROP CONSTRAINT "UQ_8a6179494dc1de9e839de612925"`);
        await queryRunner.query(`ALTER TABLE "tipo_documento" DROP CONSTRAINT "UQ_97c3a0d930f595b9a56eacb9214"`);
    }

}
