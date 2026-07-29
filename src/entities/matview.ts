import { defineEntity, p } from "@mikro-orm/postgresql";

export const Matview = defineEntity({
  name: "matview",
  view: { materialized: true },
  expression: `
    SELECT
        1 as id,
        (SELECT COUNT(*) FROM user) as user_count
  `,
  properties: {
    id: p.integer().primary(),
    userCount: p.integer(),
  },
});
