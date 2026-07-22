# CAV — DJ / Producer Website

Next.js (App Router) + TypeScript homepage for CAV.

## Getting started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Replacing placeholder content

Everything editorial lives in `src/data/` — no need to touch components:

- `site.ts` — artist tagline, base city, bio, "selected venues" highlights
- `tourDates.ts` — upcoming shows
- `releases.ts` — release catalog (releases without a real `coverImage` get an auto-generated typographic cover)
- `gallery.ts` — media wall images/captions
- `social.ts` — social links
- `booking.ts` — booking/management emails, press kit link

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
