import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`students_additional_guardians\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`guardian_id\` integer,
  	\`relation\` text DEFAULT 'father',
  	FOREIGN KEY (\`guardian_id\`) REFERENCES \`guardians\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`students\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`students_additional_guardians_order_idx\` ON \`students_additional_guardians\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`students_additional_guardians_parent_id_idx\` ON \`students_additional_guardians\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`students_additional_guardians_guardian_idx\` ON \`students_additional_guardians\` (\`guardian_id\`);`)
  await db.run(sql`CREATE TABLE \`students_emergency_contacts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`phone\` text,
  	\`relation\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`students\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`students_emergency_contacts_order_idx\` ON \`students_emergency_contacts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`students_emergency_contacts_parent_id_idx\` ON \`students_emergency_contacts\` (\`_parent_id\`);`)
  await db.run(sql`DROP TABLE \`students_guardians\`;`)
  await db.run(sql`DROP TABLE \`_students_v_version_guardians\`;`)
  await db.run(sql`DROP TABLE \`_students_v_version_documents\`;`)
  await db.run(sql`DROP TABLE \`_students_v\`;`)
  await db.run(sql`DROP TABLE \`_students_v_rels\`;`)
  await db.run(sql`DROP TABLE \`_guardians_v\`;`)
  await db.run(sql`DROP TABLE \`_guardians_v_rels\`;`)
  await db.run(sql`ALTER TABLE \`students\` ADD \`primary_guardian_id\` integer REFERENCES guardians(id);`)
  await db.run(sql`ALTER TABLE \`students\` ADD \`primary_guardian_relation\` text DEFAULT 'father';`)
  await db.run(sql`CREATE INDEX \`students_primary_guardian_idx\` ON \`students\` (\`primary_guardian_id\`);`)
  await db.run(sql`ALTER TABLE \`students\` DROP COLUMN \`emergency_contact_name\`;`)
  await db.run(sql`ALTER TABLE \`students\` DROP COLUMN \`emergency_contact_phone\`;`)
  await db.run(sql`ALTER TABLE \`students\` DROP COLUMN \`emergency_contact_relation\`;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`students_guardians\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`guardian_id\` integer,
  	\`relation\` text DEFAULT 'father',
  	\`is_primary\` integer,
  	FOREIGN KEY (\`guardian_id\`) REFERENCES \`guardians\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`students\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`students_guardians_order_idx\` ON \`students_guardians\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`students_guardians_parent_id_idx\` ON \`students_guardians\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`students_guardians_guardian_idx\` ON \`students_guardians\` (\`guardian_id\`);`)
  await db.run(sql`CREATE TABLE \`_students_v_version_guardians\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`guardian_id\` integer,
  	\`relation\` text DEFAULT 'father',
  	\`is_primary\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`guardian_id\`) REFERENCES \`guardians\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_students_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_students_v_version_guardians_order_idx\` ON \`_students_v_version_guardians\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_students_v_version_guardians_parent_id_idx\` ON \`_students_v_version_guardians\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_students_v_version_guardians_guardian_idx\` ON \`_students_v_version_guardians\` (\`guardian_id\`);`)
  await db.run(sql`CREATE TABLE \`_students_v_version_documents\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`file_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`file_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_students_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_students_v_version_documents_order_idx\` ON \`_students_v_version_documents\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_students_v_version_documents_parent_id_idx\` ON \`_students_v_version_documents\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_students_v_version_documents_file_idx\` ON \`_students_v_version_documents\` (\`file_id\`);`)
  await db.run(sql`CREATE TABLE \`_students_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_campus_id\` integer,
  	\`version_name\` text,
  	\`version_father_name\` text,
  	\`version_gender\` text,
  	\`version_date_of_birth\` text,
  	\`version_b_form\` text,
  	\`version_photo_id\` integer,
  	\`version_address\` text,
  	\`version_emergency_contact_name\` text,
  	\`version_emergency_contact_phone\` text,
  	\`version_emergency_contact_relation\` text,
  	\`version_admission_date\` text,
  	\`version_previous_school\` text,
  	\`version_previous_class\` text,
  	\`version_leaving_certificate_received\` integer,
  	\`version_notes\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`students\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_campus_id\`) REFERENCES \`campuses\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_students_v_parent_idx\` ON \`_students_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_students_v_version_version_campus_idx\` ON \`_students_v\` (\`version_campus_id\`);`)
  await db.run(sql`CREATE INDEX \`_students_v_version_version_photo_idx\` ON \`_students_v\` (\`version_photo_id\`);`)
  await db.run(sql`CREATE INDEX \`_students_v_version_version_updated_at_idx\` ON \`_students_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_students_v_version_version_created_at_idx\` ON \`_students_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_students_v_created_at_idx\` ON \`_students_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_students_v_updated_at_idx\` ON \`_students_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_students_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_students_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_students_v_rels_order_idx\` ON \`_students_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_students_v_rels_parent_idx\` ON \`_students_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_students_v_rels_path_idx\` ON \`_students_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_students_v_rels_users_id_idx\` ON \`_students_v_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`_guardians_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_campus_id\` integer,
  	\`version_name\` text,
  	\`version_cnic\` text,
  	\`version_phone\` text,
  	\`version_whatsapp\` text,
  	\`version_email\` text,
  	\`version_occupation\` text,
  	\`version_address\` text,
  	\`version_user_id\` integer,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`guardians\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_campus_id\`) REFERENCES \`campuses\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_user_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_guardians_v_parent_idx\` ON \`_guardians_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_guardians_v_version_version_campus_idx\` ON \`_guardians_v\` (\`version_campus_id\`);`)
  await db.run(sql`CREATE INDEX \`_guardians_v_version_version_user_idx\` ON \`_guardians_v\` (\`version_user_id\`);`)
  await db.run(sql`CREATE INDEX \`_guardians_v_version_version_updated_at_idx\` ON \`_guardians_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_guardians_v_version_version_created_at_idx\` ON \`_guardians_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_guardians_v_created_at_idx\` ON \`_guardians_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_guardians_v_updated_at_idx\` ON \`_guardians_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`version_campus_version_cnic_idx\` ON \`_guardians_v\` (\`version_campus_id\`,\`version_cnic\`);`)
  await db.run(sql`CREATE TABLE \`_guardians_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_guardians_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_guardians_v_rels_order_idx\` ON \`_guardians_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_guardians_v_rels_parent_idx\` ON \`_guardians_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_guardians_v_rels_path_idx\` ON \`_guardians_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_guardians_v_rels_users_id_idx\` ON \`_guardians_v_rels\` (\`users_id\`);`)
  await db.run(sql`DROP TABLE \`students_additional_guardians\`;`)
  await db.run(sql`DROP TABLE \`students_emergency_contacts\`;`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_students\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`campus_id\` integer,
  	\`name\` text,
  	\`father_name\` text,
  	\`gender\` text,
  	\`date_of_birth\` text,
  	\`b_form\` text,
  	\`photo_id\` integer,
  	\`address\` text,
  	\`emergency_contact_name\` text,
  	\`emergency_contact_phone\` text,
  	\`emergency_contact_relation\` text,
  	\`admission_date\` text,
  	\`previous_school\` text,
  	\`previous_class\` text,
  	\`leaving_certificate_received\` integer,
  	\`notes\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`campus_id\`) REFERENCES \`campuses\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new_students\`("id", "campus_id", "name", "father_name", "gender", "date_of_birth", "b_form", "photo_id", "address", "emergency_contact_name", "emergency_contact_phone", "emergency_contact_relation", "admission_date", "previous_school", "previous_class", "leaving_certificate_received", "notes", "updated_at", "created_at") SELECT "id", "campus_id", "name", "father_name", "gender", "date_of_birth", "b_form", "photo_id", "address", "emergency_contact_name", "emergency_contact_phone", "emergency_contact_relation", "admission_date", "previous_school", "previous_class", "leaving_certificate_received", "notes", "updated_at", "created_at" FROM \`students\`;`)
  await db.run(sql`DROP TABLE \`students\`;`)
  await db.run(sql`ALTER TABLE \`__new_students\` RENAME TO \`students\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`students_campus_idx\` ON \`students\` (\`campus_id\`);`)
  await db.run(sql`CREATE INDEX \`students_photo_idx\` ON \`students\` (\`photo_id\`);`)
  await db.run(sql`CREATE INDEX \`students_updated_at_idx\` ON \`students\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`students_created_at_idx\` ON \`students\` (\`created_at\`);`)
}
