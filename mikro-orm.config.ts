import { PostgreSqlDriver } from "@mikro-orm/postgresql";
import { Event } from "./src/entities/event";
import { Migrator } from "@mikro-orm/migrations";

const config = {
  driver: PostgreSqlDriver,
  dbName: "postgres",
  entities: [Event],
  debug: ["query", "query-params"],
  allowGlobalContext: true,
  extensions: [Migrator],
};

export default config;
