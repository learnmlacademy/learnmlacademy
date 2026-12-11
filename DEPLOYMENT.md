# LearnMLAcademy — Deployment and secure configuration

## Production build

Use the repository's locked dependencies and Node.js 22. Run `npm ci`, `npm run lint`, and `npm run build`. The build generates the sitemap, prerenders pages and runs the repository's quality and content-preservation checks. Deploy through the existing Vercel integration using `vercel.json`. Do not deploy a preview as production until the required checks pass.

## Server-side environment variables

Set secrets in the Vercel project's Environment Variables settings; use `.env.example` for variable names only. Never commit actual credentials, embed them in React components, use a VITE_ prefix for secrets, or expose them in browser bundles.

- `BREVO_API_KEY` and `BREVO_LIST_ID`: newsletter integration.
- `BREVO_SENDER_EMAIL`, `BREVO_SENDER_NAME`, and `CONTACT_RECIPIENT_EMAIL`: contact form delivery.
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`: distributed rate limiting (KV REST aliases are also supported). Without working Redis, the current implementation falls back to per-instance memory; this is not a global rate limit.

Confirm production configuration with a controlled functional test. Do not disclose secret values in logs. If a real key was ever committed or exposed to a browser, revoke/rotate it; removing it from the current file is not sufficient.

## Interview handbook storage — migration gate

The ten PDF files currently reside under `private/` and are bundled into the newsletter serverless function. The API serves a PDF only after a successful Brevo contact request, but this is not proof of email ownership and repository access may bypass that gate. The remote storage adapter in `scripts/storage-provider.mjs` is only a migration foundation, not a deployed private storage solution.

Before switching production:

1. Confirm an authorized private object store, access permissions, budget and capacity; never use a public object bucket.
2. Upload all ten original PDFs to private storage and verify their exact sizes and SHA-256 checksums against the existing asset manifest.
3. Implement and test server-side authenticated retrieval, without exposing storage credentials or public file URLs. If signed URLs are used, keep lifetimes short and bind issuance to the authorized download flow.
4. Verify all ten downloads and failure paths in a preview environment. Test unavailable storage, invalid guide IDs, provider errors and rate limits.
5. Deploy only after successful checks; preserve a tested rollback path. Remove tracked PDFs and the function bundle inclusion only after the private migration and manifest verification are complete.
6. Assess historical Git exposure separately: deleting tracked files does not remove copies in Git history, forks or caches. Do not rewrite history automatically.

The existing download flow remains in place until these gates are met. No storage migration or secret rotation is implied by this document.

## Post-deployment checks

Run `node scripts/check-production.mjs` after Vercel reports success; inspect browser, Python, Lighthouse and content-preservation results in GitHub Actions. Confirm the canonical domain, sitemap, robots directives and project starter downloads. Submit or inspect the sitemap in Google Search Console; verify the actual analytics configuration rather than installing duplicate tracking tags. Do not infer indexing or traffic from a successful build.

## Historical launch checklist

The following legacy notes are retained for context only, not execution. In particular, the instruction to put a Brevo API key into a frontend component is obsolete and unsafe; use the server-only configuration above instead. Placeholder references do not establish that the current deployment uses them.

# ML Academy — Your Launch Checklist

## STEP 1 — Replace Google Analytics ID (REQUIRED before going live)
Open `index.html` and replace BOTH occurrences of:
  REPLACE_WITH_YOUR_GA4_ID
with your real GA4 Measurement ID (looks like G-AB12CD34EF).

How to get it:
  1. Go to analytics.google.com
  2. Create account → property → Web stream for learnmlacademy.com
  3. Copy the Measurement ID

## STEP 2 — Add Brevo API key (for newsletter signups)
Open `src/components/NewsletterSignup.tsx`
Replace: PASTE_YOUR_BREVO_API_KEY_HERE
With your real key from brevo.com → Settings → API Keys

## STEP 3 — Add Amazon affiliate tag (optional — for extra income)
Open `src/components/AffiliateRecommendation.tsx`
Replace: const AMAZON_TAG = "";
With:    const AMAZON_TAG = "your-real-tag-21";
Register at: affiliate-program.amazon.in

## STEP 4 — Create og-image.png
- Size: 1200 x 630 pixels
- Use Canva (free): dark background, "ML Academy" text, subtitle
- Save as og-image.png
- Place in the /public/ folder

## STEP 5 — Build and deploy
  npm install
  npm run build       ← this auto-generates sitemap too
  Deploy /dist to Netlify or Vercel

## STEP 6 — Google Search Console
  1. Go to search.google.com/search-console
  2. Add property: https://www.learnmlacademy.com
  3. Verify ownership via HTML tag (add to index.html)
  4. Submit sitemap: sitemap.xml
