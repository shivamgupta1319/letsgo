import { MigrationInterface, QueryRunner } from "typeorm";

export class AddRatingEntity1769176918965 implements MigrationInterface {
    name = 'AddRatingEntity1769176918965'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "ratings" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "reviewer_id" uuid NOT NULL, "reviewee_id" uuid NOT NULL, "ride_id" uuid NOT NULL, "stars" integer NOT NULL, "comment" character varying, "created_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_0f31425b073219379545ad68ed9" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "ratings" ADD CONSTRAINT "FK_546bd14929344b83df5c8968b68" FOREIGN KEY ("reviewer_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "ratings" ADD CONSTRAINT "FK_5f3eef6aaee3090dde4af526c55" FOREIGN KEY ("reviewee_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "ratings" ADD CONSTRAINT "FK_c8816ffe28b4b32442e7beffe82" FOREIGN KEY ("ride_id") REFERENCES "ride_offers"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "ratings" DROP CONSTRAINT "FK_c8816ffe28b4b32442e7beffe82"`);
        await queryRunner.query(`ALTER TABLE "ratings" DROP CONSTRAINT "FK_5f3eef6aaee3090dde4af526c55"`);
        await queryRunner.query(`ALTER TABLE "ratings" DROP CONSTRAINT "FK_546bd14929344b83df5c8968b68"`);
        await queryRunner.query(`DROP TABLE "ratings"`);
    }

}
