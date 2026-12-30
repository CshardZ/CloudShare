CREATE TABLE "rooms" (
	"room_id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"room_name" varchar(255) NOT NULL,
	"room_password" varchar(255) NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
