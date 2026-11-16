import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";

const databaseURL = process.env.DATABASE_URL!;

// Ensure the DATABASE_URL environment variable is defined before proceeding.
if (!databaseURL) {
  throw new Error("DATABASE_URL is not defined");
}

const sql = neon(databaseURL);

export const db = drizzle({ client: sql });
