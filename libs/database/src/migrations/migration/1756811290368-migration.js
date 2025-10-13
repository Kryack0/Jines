/**
 * @typedef {import('typeorm').MigrationInterface} MigrationInterface
 */

/**
 * @class
 * @implements {MigrationInterface}
 */
module.exports = class Migration1756811290368 {
    name = 'Migration1756811290368'

    async up(queryRunner) {
        await queryRunner.query(`CREATE TABLE "token" ("id" SERIAL NOT NULL, "tokens" text NOT NULL, "userAgent" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "expireAt" TIMESTAMP WITH TIME ZONE NOT NULL, "userIdId" integer, CONSTRAINT "PK_82fae97f905930df5d62a702fc9" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "token" ADD CONSTRAINT "FK_71575e0a22c3ea77742c8453a4c" FOREIGN KEY ("userIdId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "token" DROP CONSTRAINT "FK_71575e0a22c3ea77742c8453a4c"`);
        await queryRunner.query(`DROP TABLE "token"`);
    }
}
