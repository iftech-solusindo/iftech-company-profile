# IFTECH Solusindo company profile

Next.js (App Router) site. Articles and projects come from the Supabase Postgres
database that the separate admin panel manages.

## Setup

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # sanitizer, contact validation, rate limiter
npm run build    # generates the Prisma client, then builds
```

Environment variables (`.env`):

| Name | Used for |
| --- | --- |
| `DATABASE_URL` | Postgres connection |
| `NEXT_PUBLIC_SUPABASE_URL` | Public storage URLs for images and article text |
| `SITE_URL` | Public address, for example `https://example.com`. Turns on the sitemap and correct link previews |
| `RESEND_API_KEY` | Optional. Sends an email for each contact message through Resend |
| `CONTACT_NOTIFY_EMAIL` | Optional. Address that receives those emails |
| `CONTACT_FROM_EMAIL` | Optional. Sender on a domain verified in Resend |

No other Supabase key is needed by this site, so do not add the secret key or
access token to its deployment.

## Notes

- Pages that read the database are cached and refresh every 60 seconds.
- `prisma/enable-rls.sql` closed the public Supabase Data API on 23 December 2026.
  Tables added later need `ENABLE ROW LEVEL SECURITY` as well.
- The contact form allows 5 messages per 10 minutes for each visitor. The count
  lives in one server process and trusts the last `X-Forwarded-For` address, so
  run the site behind a proxy (Vercel, Nginx) that sets that header.
- `blogs/[slug]` and `projects/[slug]` have no `loading.tsx` on purpose: it would
  answer missing pages with status 200 instead of 404.
