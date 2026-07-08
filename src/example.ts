import { defineEntity, MikroORM, p } from "@mikro-orm/postgresql";

const Address = defineEntity({
  name: "Address",
  properties: {
    id: p.uuid().primary(),
  },
});

const User = defineEntity({
  name: "User",
  properties: {
    id: p.integer().primary(),
    address: () => p.manyToOne(Address).nullable(),
  },
});

const UserBrokenSchema = defineEntity({
  name: "UserBroken",
  properties: {
    id: p.integer().primary(),
    address: () => p.manyToOne(Address).nullable(),
  },
});
export class UserBroken extends UserBrokenSchema.class {}
UserBrokenSchema.setClass(UserBroken);

let orm = await MikroORM.init({
  entities: [User, Address, UserBroken],
  debug: ["query", "query-params"],
  allowGlobalContext: true, // only for testing
});

afterAll(async () => {
  await orm.close(true);
});

test("basic CRUD example", async () => {
  // When not using a class, it's fine
  const kysely = orm.em.getKysely();
  kysely.insertInto("user").values([
    {
      id: 1,
      address_id: null,
    },
  ]);

  // But with a class, you get a type error!
  kysely.insertInto("user_broken").values([
    {
      id: 1,
      address_id: null,
    },
  ]);
});
