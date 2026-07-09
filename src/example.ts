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

const emailArray: string[] = ["test@example.com"];

// emails and emailsOverrideAsString are fine,
// but emailsOverrideAsStringArray is not (seems to believe the type is string[][])
orm.em.create(User, {
  id: 1,
  emails: emailArray,
  emailsOverrideAsString: emailArray,
  emailsOverrideAsStringArray: emailArray,
});

// emails and emailsOverrideAsString are not fine, but string array is fine
const kysely = orm.em.getKysely();
kysely.insertInto("user").values([
  {
    id: 1,
    emails: emailArray,
    emails_override_as_string: emailArray,
    emails_override_as_string_array: emailArray,
  },
]);
