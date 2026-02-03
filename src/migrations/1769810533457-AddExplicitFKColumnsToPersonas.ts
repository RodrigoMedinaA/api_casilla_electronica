import { MigrationInterface, QueryRunner } from "typeorm";

export class AddExplicitFKColumnsToPersonas1769810533457 implements MigrationInterface {
    name = 'AddExplicitFKColumnsToPersonas1769810533457'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "personas" DROP CONSTRAINT "FK_459653450bb1d19d45fd8c96392"`);
        await queryRunner.query(`ALTER TABLE "personas" DROP CONSTRAINT "FK_893d881089d67ba38e1e213417c"`);
        await queryRunner.query(`ALTER TABLE "personas" DROP CONSTRAINT "FK_1b7722d1d49803291151961796c"`);
        await queryRunner.query(`ALTER TABLE "personas" ALTER COLUMN "tipo_documento_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "personas" ALTER COLUMN "pais_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "personas" ALTER COLUMN "cargo_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "personas" ADD CONSTRAINT "FK_459653450bb1d19d45fd8c96392" FOREIGN KEY ("tipo_documento_id") REFERENCES "tipo_documento"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "personas" ADD CONSTRAINT "FK_893d881089d67ba38e1e213417c" FOREIGN KEY ("pais_id") REFERENCES "paises"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "personas" ADD CONSTRAINT "FK_1b7722d1d49803291151961796c" FOREIGN KEY ("cargo_id") REFERENCES "cargos"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "personas" DROP CONSTRAINT "FK_1b7722d1d49803291151961796c"`);
        await queryRunner.query(`ALTER TABLE "personas" DROP CONSTRAINT "FK_893d881089d67ba38e1e213417c"`);
        await queryRunner.query(`ALTER TABLE "personas" DROP CONSTRAINT "FK_459653450bb1d19d45fd8c96392"`);
        await queryRunner.query(`ALTER TABLE "personas" ALTER COLUMN "cargo_id" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "personas" ALTER COLUMN "pais_id" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "personas" ALTER COLUMN "tipo_documento_id" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "personas" ADD CONSTRAINT "FK_1b7722d1d49803291151961796c" FOREIGN KEY ("cargo_id") REFERENCES "cargos"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "personas" ADD CONSTRAINT "FK_893d881089d67ba38e1e213417c" FOREIGN KEY ("pais_id") REFERENCES "paises"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "personas" ADD CONSTRAINT "FK_459653450bb1d19d45fd8c96392" FOREIGN KEY ("tipo_documento_id") REFERENCES "tipo_documento"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
