import { defineEntity, p } from "@mikro-orm/postgresql";

export const User = defineEntity({
  name: "User",
  properties: {
    id: p.integer().primary(),
    emails: p.text().array(),
  },
});
