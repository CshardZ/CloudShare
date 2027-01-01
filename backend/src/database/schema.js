import {
  pgTable,
  uuid,
  varchar,
  text,
  bigint,
  timestamp,
} from "drizzle-orm/pg-core";


export const room = pgTable("rooms", {
  roomId: uuid("room_id").defaultRandom().primaryKey(),
  roomName: varchar("room_name", { length: 255 }).notNull(),
  roomPassword: varchar("room_password", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const file = pgTable("files", {
  fileId: uuid("file_id").primaryKey(),
  roomId: uuid("room_id")
    .notNull()
    .references(() => room.roomId, { onDelete: "cascade" }),
  filename: varchar("filen_ame", { length: 255 }).notNull(),
  bucketName: varchar("bucket_name", { length: 255 }).notNull(),
  objectKey: text("object_key").notNull(),
  fileSize: bigint("file_size", { mode: "number" }).notNull(),
  mimeType: varchar("mime_type", { length: 100 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});


export const tables = {
    room,
    file
}