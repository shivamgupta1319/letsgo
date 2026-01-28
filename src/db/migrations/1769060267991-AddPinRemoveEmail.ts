import { MigrationInterface, QueryRunner } from "typeorm";

export class AddPinRemoveEmail1769060267991 implements MigrationInterface {
    name = 'AddPinRemoveEmail1769060267991'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" RENAME COLUMN "email" TO "pin"`);
        await queryRunner.query(`ALTER TABLE "users" RENAME CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" TO "UQ_9e7bf0812859475acad4f248514"`);
        await queryRunner.query(`ALTER TABLE "users" ALTER COLUMN "pin" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "UQ_9e7bf0812859475acad4f248514"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "UQ_9e7bf0812859475acad4f248514" UNIQUE ("pin")`);
        await queryRunner.query(`ALTER TABLE "users" ALTER COLUMN "pin" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "users" RENAME CONSTRAINT "UQ_9e7bf0812859475acad4f248514" TO "UQ_97672ac88f789774dd47f7c8be3"`);
        await queryRunner.query(`ALTER TABLE "users" RENAME COLUMN "pin" TO "email"`);
    }

}
