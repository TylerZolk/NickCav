# CAV — DJ / Producer Website

Next.js (App Router) + TypeScript homepage for CAV.

## Getting started

1. Copy `.env.local.example` to `.env.local` and fill in `DATABASE_URL` (a free
   [Neon](https://neon.tech) Postgres project works well) and `ADMIN_PASSWORD`.
   `SESSION_SECRET` already has a generated value, but feel free to replace it.
2. Create the `shows` table (and seed it with the current real shows, if empty):
   ```bash
   npm run db:init
   ```
3. ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000).

## Managing upcoming shows

Shows live in the database now, not in a data file. Go to
[/admin/login](http://localhost:3000/admin/login), log in with `ADMIN_PASSWORD`,
and add/edit/delete shows from there — changes show up on the homepage
immediately. There's no self-serve "forgot password" flow since it's a single
shared password; change `ADMIN_PASSWORD` in your env vars (and redeploy) to
change it.

## Replacing placeholder content

Everything else editorial lives in `src/data/` — no need to touch components:

- `site.ts` — artist tagline, base city, bio, "selected venues" highlights
- `releases.ts` — release catalog (releases without a real `coverImage` get an auto-generated typographic cover)
- `gallery.ts` — media wall images/captions
- `social.ts` — social links
- `booking.ts` — booking/management emails, press kit link

(`tourDates.ts` now only exports the `TourDate` type used by the admin/DB layer — see above.)

## Photos

Raw camera-original photos live in `source-assets/` (gitignored). The optimized,
web-sized versions the site actually uses are generated into `public/images/`
by:

```bash
node scripts/process-images.mjs
```

Re-run that script if you add/replace files in `source-assets/` — see the
`jobs` list at the top of the script for the source → destination mapping.

## Press kit

The footer links straight to CAV's Google Drive press kit folder via
`pressKitUrl` in `src/data/booking.ts`. Update that URL if the folder moves.
