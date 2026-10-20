import { Migration } from '@mikro-orm/migrations';

export class Migration20261020032141_create_event extends Migration {

  override up(): void | Promise<void> {
    this.addSql(`create table "event" ("id" serial primary key, "emails" text[] not null, "start_date" timestamptz not null, "duration_minutes" int not null, "end_date" timestamptz generated always as (((start_date at time zone 'UTC') + duration_minutes * interval '1 minute') at time zone 'UTC') stored not null);`);
  }

  override down(): void | Promise<void> {
    this.addSql(`drop table if exists "event" cascade;`);
  }

}
