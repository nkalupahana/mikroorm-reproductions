import { PostgreSqlDriver } from "@mikro-orm/postgresql";
import { User } from "./src/entities/user";
import { Migrator } from "@mikro-orm/migrations";

const config = {
  driver: PostgreSqlDriver,
  dbName: "postgres",
  entities: [User],
  debug: ["query", "query-params"],
  allowGlobalContext: true,
  extensions: [Migrator],
};

export default config;
