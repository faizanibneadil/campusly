import * as migration_20250929_111647 from './20250929_111647';
import * as migration_20261125_063212_username_auth from './20261125_063212_username_auth';
import * as migration_20261125_065012_multi_tenant_campuses from './20261125_065012_multi_tenant_campuses';
import * as migration_20261202_055813_students_guardians from './20261202_055813_students_guardians';
import * as migration_20261202_063428_student_family_layout from './20261202_063428_student_family_layout';
import * as migration_20261202_072057_classes_sections from './20261202_072057_classes_sections';
import * as migration_20261202_073013_classes_sections_no_versions from './20261202_073013_classes_sections_no_versions';
import * as migration_20261202_153207_classes_sections_remove_is_active from './20261202_153207_classes_sections_remove_is_active';
import * as migration_20261204_182059_teachers from './20261204_182059_teachers';

export const migrations = [
  {
    up: migration_20250929_111647.up,
    down: migration_20250929_111647.down,
    name: '20250929_111647',
  },
  {
    up: migration_20261125_063212_username_auth.up,
    down: migration_20261125_063212_username_auth.down,
    name: '20261125_063212_username_auth',
  },
  {
    up: migration_20261125_065012_multi_tenant_campuses.up,
    down: migration_20261125_065012_multi_tenant_campuses.down,
    name: '20261125_065012_multi_tenant_campuses',
  },
  {
    up: migration_20261202_055813_students_guardians.up,
    down: migration_20261202_055813_students_guardians.down,
    name: '20261202_055813_students_guardians',
  },
  {
    up: migration_20261202_063428_student_family_layout.up,
    down: migration_20261202_063428_student_family_layout.down,
    name: '20261202_063428_student_family_layout',
  },
  {
    up: migration_20261202_072057_classes_sections.up,
    down: migration_20261202_072057_classes_sections.down,
    name: '20261202_072057_classes_sections',
  },
  {
    up: migration_20261202_073013_classes_sections_no_versions.up,
    down: migration_20261202_073013_classes_sections_no_versions.down,
    name: '20261202_073013_classes_sections_no_versions',
  },
  {
    up: migration_20261202_153207_classes_sections_remove_is_active.up,
    down: migration_20261202_153207_classes_sections_remove_is_active.down,
    name: '20261202_153207_classes_sections_remove_is_active',
  },
  {
    up: migration_20261204_182059_teachers.up,
    down: migration_20261204_182059_teachers.down,
    name: '20261204_182059_teachers'
  },
];
