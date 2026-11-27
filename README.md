# Sunlight Ink Publisher — permanent QR video system

Next.js App Router + MongoDB. Printed QR URLs stay stable; adding a YouTube URL later changes the destination without reprinting.

## Setup
1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`, then fill in MongoDB URI, ADMIN_PASSWORD, and ADMIN_TOKEN (use a long random token).
4. Run `npm run dev` and open `http://localhost:3000/admin`.
5. Deploy to Vercel and add the same environment variables there. Attach your domain.

## QR URL pattern
`https://YOURDOMAIN.com/<bookSlug>/<pageSlug>` (e.g. `/alphabet-step3/page-07`).
Create/register records from the dashboard before distributing QR codes. The same URL remains permanent.

## Dashboard
`/admin` — login with ADMIN_PASSWORD. Add individual pages or paste CSV. CSV headers:
`bookSlug,pageSlug,pageNumber,topic,videoUrl,active`
Example:
`alphabet-step3,page-07,7,Short Sound of Vowel a,,true`
YouTube URL may be blank (pending). Supported YouTube links are watch, youtu.be, shorts and embed links.

## Redirect behavior
QR handler uses HTTP 307. If a record has a valid video URL, it redirects to YouTube. If video is blank or page isn't active/found, it sends visitors to `/video-coming-soon`. This avoids caching a permanent destination (301).

## Security and operations
- Set a strong ADMIN_PASSWORD and a random ADMIN_TOKEN; do not commit `.env.local`.
- HTTPS is required in production; Vercel handles this when the domain is configured.
- Admin API routes require the cookie created by the login endpoint.
- For larger bulk imports, split CSVs into manageable batches (e.g. 500–1000 rows). Import is an upsert; records with matching bookSlug/pageSlug update.
- Set MongoDB Atlas network access for your deployment (Vercel server IPs are not fixed by default; consider an appropriate Atlas access configuration and credentials with least privilege).
