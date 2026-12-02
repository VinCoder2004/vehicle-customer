# Customer showroom visual refinement

Apply this focused patch over the existing Zyrill Customer project **after** the previous UI refresh has been applied.

## What changed
- Replaced the letter-based Z mark with a custom, brand-neutral road/route symbol. It does not use the administrator's name or imply that the admin owns the dealership brand.
- Kept the actual business display name configurable through `NEXT_PUBLIC_STORE_NAME`; the source's existing fallback remains `SZKC Vehicles`.
- Refined the homepage into a more grounded local pre-owned vehicle showroom style, with genuine vehicle imagery, a practical search bar, clear inventory count and restrained Motion transitions.
- Kept Motion page/scroll/interaction animation patterns and the light/dark theme.
- Replaced the About link/page with a customer-facing How It Works page. `/about` redirects to `/how-it-works`.
- Updated the showroom heading and footer copy so they do not refer to Zyrill as the dealership brand.
- Preserved the existing catalog reader, Supabase environment variables, SKU image paths and vehicle detail flow.

## Apply
1. Extract this ZIP into the existing customer project folder and allow the matching files to be replaced.
2. Keep your existing `.env.local`, `lib/catalog.ts`, `lib/images.ts`, `public/vehicles/`, and other project files.
3. If `NEXT_PUBLIC_STORE_NAME` is set in `.env.local`, use the dealership's actual public-facing name there. Do not set it to the administrator's personal name or Zyrill unless that is the actual brand.
4. Restart the dev server: `npm run dev`.

Dependencies used by the previous refresh remain `motion`, `lucide-react`, and `next-themes`. The React Bits-style text/scroll interactions are implemented as lightweight Motion components; no separate React Bits package is required. The visual controls follow shadcn-style conventions without introducing a shadcn CLI setup.

No admin source, Supabase schema, policies, functions, or database records are changed by this patch.
