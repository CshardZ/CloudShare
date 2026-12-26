import "dotenv/config";
import { defineConfig } from "drizzle-kit";


export default defineConfig({
  schema: "./src/database/schema.js",
  out: "./src/database/migrations",
  dialect: "postgresql",

  dbCredentials: {
    url: process.env.SUPABASE_POOLER_URI,
    // ssl: "require",
  },
});