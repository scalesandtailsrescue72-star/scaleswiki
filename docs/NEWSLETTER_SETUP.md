# ScalesWiki 52-Week Newsletter Setup

The funnel is designed to run without Academy accounts. Visitors subscribe with an email address and are enrolled in the Ball Python 52-week track.

## Database

The Worker uses the `NEWSLETTER_DB` binding. Apply the schema with `npx wrangler d1 migrations apply scaleswiki-newsletter --remote`. Use `--local` for development.

For the initial transfer, keep the D1 release off production until the copy is verified. Pause newsletter signup, unsubscribe, and scheduled processing for the final snapshot and drain in-flight sends. Preserve the source database as a backup. Export all columns of every row of `public.newsletter_subscribers` as a private JSON array, including unsubscribed records. From the repository root, run:

```sh
umask 077
python3 scripts/newsletter-d1-import.py < /private/source.json > /private/import.sql
npx wrangler d1 execute scaleswiki-newsletter --remote --file /private/import.sql
```

For an empty source, skip the import and verify the destination is empty. For a populated source, export the D1 rows with `SELECT * FROM newsletter_subscribers ORDER BY id` and compare each field against the source rows in ID order before deploying. Keep exports outside the repository. If the source changes before cutover, reconcile the changed records and reverify. After deploying, check signup, unsubscribe, admin access and weekly progress. If reverting after D1 accepts writes, reconcile those writes back to Supabase first.

## Production environment variables

Set these in the Cloudflare/production environment:

- `NEWSLETTER_ADMIN_EMAIL` — the email address allowed to view `/newsletter/admin`.
- `RESEND_API_KEY` — server-only Resend API key used for delivery.
- `NEWSLETTER_FROM_EMAIL` — verified sender, for example `ScalesWiki <learn@scaleswiki.org>`.
- `NEWSLETTER_CRON_SECRET` — long random secret used by the scheduled delivery job.

The existing `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` remain required by the app.

## Automation

`.github/workflows/newsletter.yml` calls `/api/newsletter/process` once per day. The processor sends only the next due lesson for each active subscriber, records the week sent, and includes a one-click unsubscribe link.

## Admin view

After signing in with the configured admin email, visit `/newsletter/admin` to see subscriber email, first name, track, status, signup date and last sent week.

## Email provider

Resend is intentionally isolated behind the processor endpoint. The 52-week content and subscriber database are owned by ScalesWiki, so the email provider can be replaced later without rebuilding the funnel.
