import { defineEntity, p, type Opt } from "@mikro-orm/postgresql";

export const Event = defineEntity({
  name: "Event",
  properties: {
    id: p.integer().primary(),
    emails: p.text().array(),
    startDate: p.datetime(),
    durationMinutes: p.integer(),
    endDate: p
      .datetime()
      .$type<Opt<Date>>()
      .generated(
        (cols) =>
          `(((${cols.startDate} at time zone 'UTC') + ${cols.durationMinutes} * interval '1 minute') at time zone 'UTC') stored`,
      ),
  },
});
