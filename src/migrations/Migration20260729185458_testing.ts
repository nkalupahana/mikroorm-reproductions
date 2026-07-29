import { Migration } from '@mikro-orm/migrations';

export class Migration20260729185458_testing extends Migration {

  override up(): void | Promise<void> {
    this.addSql(`create table "user" ("id" serial primary key, "emails" text[] not null);`);

    this.addSql(`create view "view" as SELECT
        1 as id,
        (SELECT COUNT(*) FROM user) as user_count;`);

    this.addSql(`create materialized view "matview" as SELECT
        1 as id,
        (SELECT COUNT(*) FROM user) as user_count with data;`);
    this.addSql(`create unique index "matview_pkey" on "matview" ("id");`);
  }

  override down(): void | Promise<void> {
    this.addSql(`drop materialized view if exists "matview" cascade;`);
    this.addSql(`drop view if exists "view" cascade;`);
    this.addSql(`drop table if exists "user" cascade;`);
  }

}
