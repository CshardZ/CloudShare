import {
  pgTable,
  uuid,
  varchar,
  timestamp,
} from "drizzle-orm/pg-core";


export const room = pgTable("rooms", {
  roomId: uuid("room_id").defaultRandom().primaryKey(),
  roomName: varchar("room_name", { length: 255 }).notNull(),
  roomPassword: varchar("room_password", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});


export const tables = {
    room
}