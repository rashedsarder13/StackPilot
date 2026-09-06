/**
 * Apply schema when DATABASE_URL is configured:
 *   npm run db:push
 *
 * Or generate SQL migrations:
 *   npm run db:generate
 *   npm run db:migrate
 */
import { getDb, hasDatabaseUrl } from "../src/db/client";
import { sql } from "drizzle-orm";

async function main() {
  if (!hasDatabaseUrl()) {
    console.log("No DATABASE_URL set — file storage remains active (.data/).");
    console.log("Set DATABASE_URL and run `npm run db:push` to create tables.");
    return;
  }

  const db = getDb();
  if (!db) {
    console.error("Failed to initialize database client");
    process.exit(1);
  }

  await db.execute(sql`select 1`);
  console.log("Database connection OK. Run `npm run db:push` to sync schema.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
