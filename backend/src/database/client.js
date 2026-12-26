import "dotenv/config";
import { drizzle } from "drizzle-orm/postgres";

export const db = drizzle({
  connection: {
    url: process.env.SUPABASE_POOLER_URI,
    max: 10,
    // ssl: "require",
  },
});