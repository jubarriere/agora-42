import { date, pgTable, serial, text } from 'drizzle-orm/pg-core';

// Anonymous by design: no user, no IP, and only the day (not the exact time).
export const ideas = pgTable('ideas', {
  id: serial('id').primaryKey(),
  content: text('content').notNull(),
  createdOn: date('created_on').defaultNow().notNull(),
});
