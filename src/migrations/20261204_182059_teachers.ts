import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`teachers\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`campus_id\` integer,
  	\`photo_id\` integer,
  	\`user_id\` integer,
  	\`name\` text,
  	\`father_or_husband_name\` text,
  	\`gender\` text,
  	\`date_of_birth\` text,
  	\`cnic\` text,
  	\`phone\` text,
  	\`whatsapp\` text,
  	\`email\` text,
  	\`address\` text,
  	\`employee_number\` text,
  	\`designation\` text,
  	\`employment_type\` text,
  	\`joining_date\` text,
  	\`status\` text DEFAULT 'active',
  	\`highest_qualification\` text,
  	\`experience_years\` numeric,
  	\`basic_salary\` numeric,
  	\`bank_name\` text,
  	\`account_title\` text,
  	\`account_number\` text,
  	\`notes\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`campus_id\`) REFERENCES \`campuses\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`teachers_campus_idx\` ON \`teachers\` (\`campus_id\`);`)
  await db.run(sql`CREATE INDEX \`teachers_photo_idx\` ON \`teachers\` (\`photo_id\`);`)
  await db.run(sql`CREATE INDEX \`teachers_user_idx\` ON \`teachers\` (\`user_id\`);`)
  await db.run(sql`CREATE INDEX \`teachers_updated_at_idx\` ON \`teachers\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`teachers_created_at_idx\` ON \`teachers\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`campus_employeeNumber_idx\` ON \`teachers\` (\`campus_id\`,\`employee_number\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`campus_cnic_1_idx\` ON \`teachers\` (\`campus_id\`,\`cnic\`);`)
  await db.run(sql`CREATE TABLE \`teachers_texts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`teachers\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`teachers_texts_order_parent\` ON \`teachers_texts\` (\`order\`,\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`teachers_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`teachers\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`teachers_rels_order_idx\` ON \`teachers_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`teachers_rels_parent_idx\` ON \`teachers_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`teachers_rels_path_idx\` ON \`teachers_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`teachers_rels_users_id_idx\` ON \`teachers_rels\` (\`users_id\`);`)
  await db.run(sql`ALTER TABLE \`sections\` ADD \`class_teacher_id\` integer REFERENCES teachers(id);`)
  await db.run(sql`CREATE INDEX \`sections_class_teacher_idx\` ON \`sections\` (\`class_teacher_id\`);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`teachers_id\` integer REFERENCES teachers(id);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_teachers_id_idx\` ON \`payload_locked_documents_rels\` (\`teachers_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`teachers\`;`)
  await db.run(sql`DROP TABLE \`teachers_texts\`;`)
  await db.run(sql`DROP TABLE \`teachers_rels\`;`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_sections\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`campus_id\` integer,
  	\`class_id\` integer,
  	\`name\` text,
  	\`shift\` text DEFAULT 'morning',
  	\`capacity\` numeric,
  	\`room\` text,
  	\`display_name\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`campus_id\`) REFERENCES \`campuses\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`class_id\`) REFERENCES \`classes\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new_sections\`("id", "campus_id", "class_id", "name", "shift", "capacity", "room", "display_name", "updated_at", "created_at") SELECT "id", "campus_id", "class_id", "name", "shift", "capacity", "room", "display_name", "updated_at", "created_at" FROM \`sections\`;`)
  await db.run(sql`DROP TABLE \`sections\`;`)
  await db.run(sql`ALTER TABLE \`__new_sections\` RENAME TO \`sections\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`sections_campus_idx\` ON \`sections\` (\`campus_id\`);`)
  await db.run(sql`CREATE INDEX \`sections_class_idx\` ON \`sections\` (\`class_id\`);`)
  await db.run(sql`CREATE INDEX \`sections_display_name_idx\` ON \`sections\` (\`display_name\`);`)
  await db.run(sql`CREATE INDEX \`sections_updated_at_idx\` ON \`sections\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`sections_created_at_idx\` ON \`sections\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`__new_payload_locked_documents_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	\`media_id\` integer,
  	\`campuses_id\` integer,
  	\`students_id\` integer,
  	\`guardians_id\` integer,
  	\`classes_id\` integer,
  	\`sections_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_locked_documents\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`campuses_id\`) REFERENCES \`campuses\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`students_id\`) REFERENCES \`students\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`guardians_id\`) REFERENCES \`guardians\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`classes_id\`) REFERENCES \`classes\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`sections_id\`) REFERENCES \`sections\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_payload_locked_documents_rels\`("id", "order", "parent_id", "path", "users_id", "media_id", "campuses_id", "students_id", "guardians_id", "classes_id", "sections_id") SELECT "id", "order", "parent_id", "path", "users_id", "media_id", "campuses_id", "students_id", "guardians_id", "classes_id", "sections_id" FROM \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`ALTER TABLE \`__new_payload_locked_documents_rels\` RENAME TO \`payload_locked_documents_rels\`;`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_media_id_idx\` ON \`payload_locked_documents_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_campuses_id_idx\` ON \`payload_locked_documents_rels\` (\`campuses_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_students_id_idx\` ON \`payload_locked_documents_rels\` (\`students_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_guardians_id_idx\` ON \`payload_locked_documents_rels\` (\`guardians_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_classes_id_idx\` ON \`payload_locked_documents_rels\` (\`classes_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_sections_id_idx\` ON \`payload_locked_documents_rels\` (\`sections_id\`);`)
}
