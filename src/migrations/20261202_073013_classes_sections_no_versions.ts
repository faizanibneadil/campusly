import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`_classes_v\`;`)
  await db.run(sql`DROP TABLE \`_classes_v_rels\`;`)
  await db.run(sql`DROP TABLE \`_sections_v\`;`)
  await db.run(sql`DROP TABLE \`_sections_v_rels\`;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`_classes_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_campus_id\` integer,
  	\`version_name\` text,
  	\`version_short_name\` text,
  	\`version_order\` numeric,
  	\`version_is_active\` integer DEFAULT true,
  	\`version_level\` text,
  	\`version_next_class_id\` integer,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`classes\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_campus_id\`) REFERENCES \`campuses\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_next_class_id\`) REFERENCES \`classes\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_classes_v_parent_idx\` ON \`_classes_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_classes_v_version_version_campus_idx\` ON \`_classes_v\` (\`version_campus_id\`);`)
  await db.run(sql`CREATE INDEX \`_classes_v_version_version_next_class_idx\` ON \`_classes_v\` (\`version_next_class_id\`);`)
  await db.run(sql`CREATE INDEX \`_classes_v_version_version_updated_at_idx\` ON \`_classes_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_classes_v_version_version_created_at_idx\` ON \`_classes_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_classes_v_created_at_idx\` ON \`_classes_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_classes_v_updated_at_idx\` ON \`_classes_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_classes_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_classes_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_classes_v_rels_order_idx\` ON \`_classes_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_classes_v_rels_parent_idx\` ON \`_classes_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_classes_v_rels_path_idx\` ON \`_classes_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_classes_v_rels_users_id_idx\` ON \`_classes_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_sections_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_campus_id\` integer,
  	\`version_class_id\` integer,
  	\`version_name\` text,
  	\`version_shift\` text DEFAULT 'morning',
  	\`version_capacity\` numeric,
  	\`version_room\` text,
  	\`version_is_active\` integer DEFAULT true,
  	\`version_display_name\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`sections\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_campus_id\`) REFERENCES \`campuses\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_class_id\`) REFERENCES \`classes\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_sections_v_parent_idx\` ON \`_sections_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_version_version_campus_idx\` ON \`_sections_v\` (\`version_campus_id\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_version_version_class_idx\` ON \`_sections_v\` (\`version_class_id\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_version_version_display_name_idx\` ON \`_sections_v\` (\`version_display_name\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_version_version_updated_at_idx\` ON \`_sections_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_version_version_created_at_idx\` ON \`_sections_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_created_at_idx\` ON \`_sections_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_updated_at_idx\` ON \`_sections_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_sections_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_sections_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_sections_v_rels_order_idx\` ON \`_sections_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_rels_parent_idx\` ON \`_sections_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_rels_path_idx\` ON \`_sections_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_sections_v_rels_users_id_idx\` ON \`_sections_v_rels\` (\`users_id\`);`)
}
