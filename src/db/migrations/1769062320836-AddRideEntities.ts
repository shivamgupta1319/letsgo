import { MigrationInterface, QueryRunner } from "typeorm";

export class AddRideEntities1769062320836 implements MigrationInterface {
    name = 'AddRideEntities1769062320836'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."ride_offers_status_enum" AS ENUM('active', 'completed', 'cancelled')`);
        await queryRunner.query(`CREATE TABLE "ride_offers" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "driver_id" uuid NOT NULL, "source_lat" double precision NOT NULL, "source_long" double precision NOT NULL, "dest_lat" double precision NOT NULL, "dest_long" double precision NOT NULL, "departure_time" TIMESTAMP NOT NULL, "recurrence_rule" character varying, "seats_available" integer NOT NULL, "price_per_seat" numeric NOT NULL, "status" "public"."ride_offers_status_enum" NOT NULL DEFAULT 'active', "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_8bd0ac2b8b108f575ceea9cb433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."ride_requests_status_enum" AS ENUM('pending', 'accepted', 'rejected', 'cancelled')`);
        await queryRunner.query(`CREATE TABLE "ride_requests" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "ride_offer_id" uuid NOT NULL, "passenger_id" uuid NOT NULL, "status" "public"."ride_requests_status_enum" NOT NULL DEFAULT 'pending', "seats_requested" integer NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_92c563a19918f0e48a844c143a9" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "ride_offers" ADD CONSTRAINT "FK_7aa752827b2405122f626a5b41d" FOREIGN KEY ("driver_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "ride_requests" ADD CONSTRAINT "FK_e805293bc827be1435ba293abcb" FOREIGN KEY ("ride_offer_id") REFERENCES "ride_offers"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "ride_requests" ADD CONSTRAINT "FK_b3bf65a3de6eb4709fc2c296dfb" FOREIGN KEY ("passenger_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "ride_requests" DROP CONSTRAINT "FK_b3bf65a3de6eb4709fc2c296dfb"`);
        await queryRunner.query(`ALTER TABLE "ride_requests" DROP CONSTRAINT "FK_e805293bc827be1435ba293abcb"`);
        await queryRunner.query(`ALTER TABLE "ride_offers" DROP CONSTRAINT "FK_7aa752827b2405122f626a5b41d"`);
        await queryRunner.query(`DROP TABLE "ride_requests"`);
        await queryRunner.query(`DROP TYPE "public"."ride_requests_status_enum"`);
        await queryRunner.query(`DROP TABLE "ride_offers"`);
        await queryRunner.query(`DROP TYPE "public"."ride_offers_status_enum"`);
    }

}
