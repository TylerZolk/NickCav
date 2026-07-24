// One-off setup: creates the `shows` table if it doesn't exist, and seeds it
// with the two real shows that used to be hardcoded in src/data/tourDates.ts
// so the migration to a live DB doesn't blank the site.
// Run with: npm run db:init (reads DATABASE_URL from .env.local)
import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set. Copy .env.local.example to .env.local and fill it in.');
  process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);

const SEED_SHOWS = [
  {
    date: '2026-08-15',
    city: 'Charleston, SC',
    venue: 'TRIO',
    supportingActs: null,
    ticketStatus: 'coming-soon',
    ticketUrl: null,
    category: 'headline',
  },
  {
    date: '2026-08-18',
    city: 'Columbia, SC',
    venue: 'TLC — Weekly Residency (Every Tuesday)',
    supportingActs: null,
    ticketStatus: 'coming-soon',
    ticketUrl: null,
    category: 'headline',
  },
];

async function run() {
  await sql`
    CREATE TABLE IF NOT EXISTS shows (
      id SERIAL PRIMARY KEY,
      date DATE NOT NULL,
      city TEXT NOT NULL,
      venue TEXT NOT NULL,
      supporting_acts TEXT[],
      ticket_status TEXT NOT NULL DEFAULT 'coming-soon'
        CHECK (ticket_status IN ('on-sale', 'sold-out', 'coming-soon')),
      ticket_url TEXT,
      category TEXT NOT NULL DEFAULT 'headline'
        CHECK (category IN ('headline', 'festival', 'both', 'support'))
    )
  `;
  console.log('shows table ready.');

  // Widen the category constraint for tables created before "both"/"support"
  // existed. Safe/idempotent to run every time.
  await sql`ALTER TABLE shows DROP CONSTRAINT IF EXISTS shows_category_check`;
  await sql`ALTER TABLE shows ADD CONSTRAINT shows_category_check CHECK (category IN ('headline', 'festival', 'both', 'support'))`;

  const [{ count }] = await sql`SELECT COUNT(*)::int AS count FROM shows`;
  if (count > 0) {
    console.log(`shows table already has ${count} row(s) — skipping seed.`);
    return;
  }

  for (const show of SEED_SHOWS) {
    await sql`
      INSERT INTO shows (date, city, venue, supporting_acts, ticket_status, ticket_url, category)
      VALUES (${show.date}, ${show.city}, ${show.venue}, ${show.supportingActs}, ${show.ticketStatus}, ${show.ticketUrl}, ${show.category})
    `;
  }
  console.log(`seeded ${SEED_SHOWS.length} show(s).`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
