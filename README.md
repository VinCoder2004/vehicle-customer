# Customer Vehicle Showroom

A separate customer-facing pre-owned vehicle showroom built with the Next.js App Router. The application reads the shared inventory through the read-only Supabase `vehicle_catalog` view using a public anon or publishable key.

## Setup

1. Use the existing Supabase project and confirm that the approved `vehicle_catalog` view is available.
2. Copy `.env.example` to `.env.local`.
3. Set `SUPABASE_URL` and `SUPABASE_ANON_KEY`. Never use a service-role or secret key in this application.
4. Set the public store name, location, and phone number only if they are intended to be shown to customers.
5. Run `npm install` and `npm run dev`.

## Security

- Catalog access is server-only and uses an explicit list of columns.
- Catalog rows are validated before they are passed to page components.
- The browser does not receive Supabase credentials.
- The application uses a nonce-based Content Security Policy and browser security headers through `proxy.ts`.
- Environment files are ignored by Git. Only `.env.example` is intended for version control.
- Customer catalog access is read-only. There are no customer authentication, inquiry, reservation, or payment endpoints in this release.

## Vehicle photos

Place approved photos at `public/vehicles/<SKU>.jpg`. A placeholder is used when a photo is missing. Confirm image rights or obtain permission before using third-party listing photos publicly or commercially.

## Admin and database isolation

This project is separate from the existing admin application. It does not change admin authentication, database tables, views, policies, functions, grants, or records. The public catalog view should be reviewed in Supabase to confirm its owner, selected columns, and grants before production use. Do not change its security mode or existing policies without first checking the underlying table grants and RLS behavior.

## Deployment

Deploy this as a separate Next.js project. Configure the catalog URL and anon or publishable key as server-side environment variables in the hosting provider. Keep all admin credentials in the admin deployment only and use HTTPS in production.
