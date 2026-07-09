import { defineEntity, MikroORM, p } from "@mikro-orm/postgresql";

const User = defineEntity({
  name: "User",
  properties: {
    id: p.integer().primary(),
    emails: p.text().array(),
    emailsOverrideAsString: p.text().array().$type<string>(),
    emailsOverrideAsStringArray: p.text().array().$type<string[]>(),
  },
});

let orm = await MikroORM.init({
  entities: [User],
  debug: ["query", "query-params"],
  allowGlobalContext: true, // only for testing
});

// emails and emailsOverrideAsString are fine,
// but emailsOverrideAsStringArray is not (seems to believe the type is string[][])
orm.em.create(User, {
  id: 1,
  emails: ["test@example.com"],
  emailsOverrideAsString: ["test@example.com"],
  emailsOverrideAsStringArray: ["test@example.com"],
});

// emails is not fine, but both type overrides are fine
const kysely = orm.em.getKysely();
kysely.insertInto("user").values([
  {
    id: 1,
    emails: ["test@example.com"],
    emailsOverrideAsString: ["test@example.com"],
    emailsOverrideAsStringArray: ["test@example.com"],
  },
]);
