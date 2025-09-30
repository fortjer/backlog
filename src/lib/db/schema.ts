import { pgTable, bigserial, varchar, date } from 'drizzle-orm/pg-core';

export const tblgames = pgTable('tblgames', {
  fi64gamekey: bigserial('fi64gamekey', { mode: 'number' }).primaryKey(),
  fstrgamename: varchar('fstrgamename', { length: 255 }).notNull(),
  fdtmoriginalrelease: date('fdtmoriginalrelease'),
});

export type Game = typeof tblgames.$inferSelect;
export type NewGame = typeof tblgames.$inferInsert;