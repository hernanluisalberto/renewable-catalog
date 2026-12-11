import { neon } from "@neondatabase/serverless";

// Connection to the Neon (Postgres) database.
// DATABASE_URL lives in .env.local (local) and in Vercel (online).
export function getSql() {
  const url = process.env.DATABASE_URL;

  if (!url) {
    throw new Error(
      "DATABASE_URL is missing. Add it to .env.local (run: vercel env pull .env.local)."
    );
  }

  return neon(url);
}
