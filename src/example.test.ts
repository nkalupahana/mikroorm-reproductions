import "reflect-metadata";
import {
  Entity,
  PrimaryKey,
  Property,
  ReflectMetadataProvider,
} from "@mikro-orm/decorators/legacy";
import { MikroORM } from "@mikro-orm/postgresql";

@Entity()
class User {
  @PrimaryKey()
  id!: number;

  @Property()
  name: string;

  @Property({ unique: true })
  email: string;

  constructor(name: string, email: string) {
    this.name = name;
    this.email = email;
  }
}

@Entity({
  tableName: "user_name_view",
  view: true,
  expression: `
    WITH data AS (SELECT id, name FROM user)
    -- comment about the view

    SELECT id, name FROM data
  `,
})
export class UserView {
  @PrimaryKey()
  id!: number;

  @Property()
  name!: string;
}

let orm: MikroORM;

beforeAll(async () => {
  orm = await MikroORM.init({
    dbName: "reproductions",
    entities: [User, UserView],
    metadataProvider: ReflectMetadataProvider,
    debug: ["query", "query-params"],
    allowGlobalContext: true, // only for testing
  });

  // This fails because of the comment (generated SQL stops after the comment)
  await orm.schema.update();

  // // So does this (the create) (generated SQL stops after the comment)
  await orm.schema.drop();
  await orm.schema.create();

  // So does this, but the SQL it generates is different
  // from the first two methods (generated SQL does not stop after the comment)
  await orm.schema.drop();
  await orm.em.execute(await orm.schema.getCreateSchemaSQL());
});

afterAll(async () => {
  await orm.close(true);
});

test("basic CRUD example", async () => {
  orm.em.create(User, { name: "Foo", email: "foo" });
  await orm.em.flush();
  orm.em.clear();

  const user = await orm.em.findOneOrFail(User, { email: "foo" });
  expect(user.name).toBe("Foo");
  user.name = "Bar";
  orm.em.remove(user);
  await orm.em.flush();

  const count = await orm.em.count(User, { email: "foo" });
  expect(count).toBe(0);
});
