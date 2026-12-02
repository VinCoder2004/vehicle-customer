# Customer Showroom

A separate customer-facing pre-owned vehicle showroom built with Next.js App Router. The application reads the shared inventory through the read-only Supabase `vehicle_catalog` view using a public/anon key. It does not use the admin application's MongoDB/JWT authentication.

## Setup

1. Use the existing Supabase project and confirm that the approved `vehicle_catalog` view is available.
2. Copy `.env.example` to `.env.local`.
3. Set `SUPABASE_URL` and `SUPABASE_ANON_KEY`. Use only a Supabase publishable/anon key. Never use a service-role or secret key.
4. Set the public store name and location. Set the public phone number only if it is intended to be displayed to customers.
5. Run `npm install` and `npm run dev`. Commit the generated `package-lock.json` so production and local installs use the same dependency tree.

## Security model

- The Supabase catalog module is server-only and requests only an explicit allowlist of catalog columns.
- The customer application rejects service-role/secret keys and rejects non-HTTPS Supabase URLs in production.
- Catalog rows are validated before they reach page components.
- The browser receives rendered catalog data, not Supabase credentials.
- A per-request nonce-based Content Security Policy and additional browser security headers are applied through `proxy.ts`.
- Environment files are ignored by Git; `.env.example` is the only environment template intended for version control.
- Customer-facing catalog access is read-only. No customer authentication, favorites, inquiry submission, reservation submission, or payment endpoints are included.

## Vehicle photos

Place approved photos at `public/vehicles/<SKU>.jpg`. The application uses a placeholder if an image is missing. Confirm image licensing or obtain permission before publishing third-party listing photos commercially.

## Database and admin isolation

This customer project is separate from the existing admin application. The customer project pins patched Next.js and React releases. The hardening changes in this patch do not alter the admin source, Supabase tables, views, policies, functions, grants, or authentication. The existing `vehicle_catalog` view uses `security_invoker = false`; review its owner, selected columns, and public grants in Supabase before production deployment. Do not change its security mode or existing policies without first verifying the underlying table grants and RLS behavior.

## Deployment

Deploy as a separate Next.js project. Configure the same public catalog URL and anon/publishable key as server-only environment variables in the hosting provider. Keep admin credentials in the admin deployment only. Use HTTPS in production.
