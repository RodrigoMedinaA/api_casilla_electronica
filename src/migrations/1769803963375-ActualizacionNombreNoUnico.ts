import { MigrationInterface, QueryRunner } from "typeorm";

export class ActualizacionNombreNoUnico1769803963375 implements MigrationInterface {
    name = 'ActualizacionNombreNoUnico1769803963375'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cargos" DROP CONSTRAINT "UQ_cargo_nombre_institucion"`);
        await queryRunner.query(`ALTER TABLE "eventos" DROP CONSTRAINT "UQ_9b4bc064a9089acef099d8335df"`);
        await queryRunner.query(`ALTER TABLE "instituciones" DROP CONSTRAINT "UQ_f54d2a3573c21c9effef8ae5712"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "instituciones" ADD CONSTRAINT "UQ_f54d2a3573c21c9effef8ae5712" UNIQUE ("nombre")`);
        await queryRunner.query(`ALTER TABLE "eventos" ADD CONSTRAINT "UQ_9b4bc064a9089acef099d8335df" UNIQUE ("nombre")`);
        await queryRunner.query(`ALTER TABLE "cargos" ADD CONSTRAINT "UQ_cargo_nombre_institucion" UNIQUE ("nombre", "institucion_id")`);
    }

}
