import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`classes\` DROP COLUMN \`is_active\`;`)
  await db.run(sql`ALTER TABLE \`sections\` DROP COLUMN \`is_active\`;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`classes\` ADD \`is_active\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`sections\` ADD \`is_active\` integer DEFAULT true;`)
}
