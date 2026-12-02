# Zyrill Shop (customer side)

Public pre-owned vehicle showroom. Reads live inventory from the shared Supabase through the
read-only `vehicle_catalog` view. It never touches admin tables and never uses the service-role key.

## Setup
1. In Supabase SQL Editor, run `customer_catalog_phase1.sql` once.
2. `cp .env.example .env.local` and fill `SUPABASE_URL` and `SUPABASE_ANON_KEY` (anon key only).
3. `npm install` then `npm run dev` (http://localhost:3000).

## Vehicle photos

A verified photo seed script is included. This expanded batch covers 13 of the 18 catalog SKUs; five models remain on the placeholder. From the project root, run:

```bash
node scripts/seed-vehicle-photos.mjs
```

It downloads the verified, reusable model-reference photographs into `public/vehicles/`. SKUs without a sufficiently exact photo remain on the existing placeholder. To replace an existing local photo intentionally, run `node scripts/seed-vehicle-photos.mjs --force`.

You can also add your own approved photo as `public/vehicles/<SKU>.jpg` (or `.jpeg`, `.png`, `.webp`). The app detects these formats automatically. Source and license details are in `public/vehicles/IMAGE-SOURCES.md`.

**Important:** These are model reference photos, not photographs of the actual individual stock units. The UI labels them accordingly. No Supabase schema, vehicle admin table, or admin workflow is changed by this photo setup.

## Deploy
Push to GitHub, import as a NEW Vercel project, add the same env vars. It gets its own URL.
