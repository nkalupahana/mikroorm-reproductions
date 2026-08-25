import { defineEntity, p } from "@mikro-orm/sqlite";
import { MikroORM } from "@mikro-orm/sqlite";

const BasePerson = defineEntity({
  name: "BasePerson",
  abstract: true,
  discriminatorColumn: "type",
  properties: {
    id: p.integer().primary(),
    type: p.text(),
  },
});

const Person = defineEntity({
  name: "Person",
  extends: BasePerson,
  discriminatorValue: "person",
  properties: {
    name: p.text(),
  },
});

let orm: MikroORM;

beforeAll(async () => {
  orm = await MikroORM.init({
    dbName: ":memory:",
    entities: [Person],
    debug: ["query", "query-params"],
    allowGlobalContext: true, // only for testing
  });
  await orm.schema.refresh();
});

afterAll(async () => {
  await orm.close(true);
});

test("basic CRUD example", async () => {
  // Property 'type' is missing in type
  orm.em.create(Person, { name: "Foo" });
  await orm.em.flush();
});
