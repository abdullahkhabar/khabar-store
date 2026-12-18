# Khabar Store

A Next.js starter for an owner-managed Android games and apps marketplace.

## What's included
- Responsive dark-first storefront with English-first UI and Arabic-ready structure.
- Home, games, apps, categories, search, and app detail pages.
- Private `/admin` area UI with Supabase email/password sign-in.
- APK upload flow to a private Supabase Storage bucket.
- Signed APK download route.
- Supabase PostgreSQL schema and Row Level Security policies.
- SEO metadata foundation.

## Requirements
- Node.js 20 LTS recommended.
- npm.
- A Supabase project for real authentication, database, and storage.

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local`.
5. Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
6. Run the SQL in `supabase/schema.sql` in the Supabase SQL Editor.
7. Create your owner account in Supabase Authentication.
8. Copy that user's UUID and run the admin profile insert/update SQL at the bottom of `schema.sql`.
9. Run `npm run dev`.
10. Open http://localhost:3000.

Without Supabase environment variables, the storefront uses clearly marked sample/demo listings. They are not real downloadable apps.

## Admin access
Open `/admin` and sign in with the owner account created in Supabase Auth. The database `profiles.role = 'admin'` is the authoritative permission check. Do not rely on a client-side email check for security.

## Storage
The SQL creates:
- `apks`: private bucket for APK files.
- `app-media`: public bucket for app icons/screenshots.

The default APK bucket limit is 500 MB. Adjust the bucket limit and app upload limits together if your Supabase plan permits it. Supabase plans have storage, bandwidth, and file-size limits; large public APK distribution may require a dedicated object-storage/CDN provider.

## Important production checklist
- Configure the Supabase admin profile role.
- Verify storage limits and bandwidth pricing before distributing large APKs.
- Add a malware scanning service and a manual review process before publishing APKs.
- Add a server-side publish/review workflow; current upload flow stores listings as unpublished.
- Configure rate limiting and abuse protection for download endpoints.
- Add proper Arabic translations and language routing before advertising the site as fully bilingual.
- Add Google Search Console and submit the sitemap after deployment.
- Set `NEXT_PUBLIC_SITE_URL` to your actual domain.
- Add terms, privacy, copyright/takedown, and APK security disclosures appropriate to your jurisdiction.
- Never commit `.env.local` or service-role keys to GitHub.

## Deployment on Vercel
1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Add the same environment variables from `.env.local` in Vercel Project Settings.
4. Deploy.
5. Set `NEXT_PUBLIC_SITE_URL` to the production URL and redeploy.

## Current scope
This is a functional starter foundation, not yet a finished commercial marketplace. The initial admin upload flow deliberately leaves uploaded apps unpublished for review. Complete malware scanning, publication controls, robust upload handling for very large APKs, Arabic language routing, and user review/favorites features before public production launch.
