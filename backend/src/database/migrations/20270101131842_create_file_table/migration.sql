CREATE TABLE "files" (
	"file_id" uuid PRIMARY KEY,
	"room_id" uuid NOT NULL,
	"filen_ame" varchar(255) NOT NULL,
	"bucket_name" varchar(255) NOT NULL,
	"object_key" text NOT NULL,
	"file_size" bigint NOT NULL,
	"mime_type" varchar(100) NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "files" ADD CONSTRAINT "files_room_id_rooms_room_id_fkey" FOREIGN KEY ("room_id") REFERENCES "rooms"("room_id") ON DELETE CASCADE;