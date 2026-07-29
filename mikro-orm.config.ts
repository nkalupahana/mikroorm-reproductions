import { PostgreSqlDriver } from "@mikro-orm/postgresql";
import { User } from "./src/entities/user";
import { Migrator } from "@mikro-orm/migrations";
import { Matview } from "./src/entities/matview";
import { View } from "./src/entities/view";

const config = {
  driver: PostgreSqlDriver,
  dbName: "postgres",
  entities: [User, Matview, View],
  debug: ["query", "query-params"],
  allowGlobalContext: true,
  extensions: [Migrator],
};

export default config;
