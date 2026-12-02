PLAIN TEXT UI CLEANUP PATCH

This patch contains only the changed customer-showroom files.

Apply by extracting the archive into the root of the existing customer project and replacing matching files.
Keep your existing .env.local, vehicle images, catalog code, Supabase configuration, and all other project files.

Changes:
- Removes decorative icon and logo marks from visible customer pages.
- Replaces icon-only controls with simple text labels.
- Keeps vehicle information, category links, navigation, theme switching, search, filters, and contact actions.
- Removes the unused lucide-react dependency and refreshes package-lock.json.
- Keeps the site header non-sticky so it scrolls away naturally.
- Does not change Supabase, database schema, policies, vehicle records, or admin code.

After applying:
  npm install
  npm run typecheck
  npm run build
