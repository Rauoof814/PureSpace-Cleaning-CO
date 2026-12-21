# Release: buyer-first rebuild (branch `redesign/buyer-first-2026`)

Base commit: `86b6b35` on `main`. Not pushed. Nothing deployed.

## Who does what (read-only evidence, 2026-12-20)

| Role | Provider | Evidence |
|---|---|---|
| App hosting | Vercel | `x-vercel-id` on `www`, `x-matched-path` / `x-nextjs-*` headers on apex |
| DNS + proxy | Cloudflare | NS `bjorn` / `stephane.ns.cloudflare.com`; `server: cloudflare`, `cf-ray` |
| Inbound mail | Cloudflare Email Routing | MX `route1-3.mx.cloudflare.net`; SPF `include:_spf.mx.cloudflare.net` only |
| Outbound mail | Not configured for the domain | No sending provider in SPF; no DMARC record found |
| Registrar | Not determined | RDAP lookup returned no registrar entity |
| Source | GitHub `Rauoof814/PureSpace-Cleaning-CO` | `git remote -v` |

The repo also holds OpenNext/Wrangler config for Cloudflare Pages (commits `0f65a90`–`86b6b35`). Live traffic is still served by Vercel.

## Deploy (after owner approval)

1. Confirm in Vercel → Project → Settings → Git that `main` is the production branch. Pushing the branch itself only creates a Preview, which is noindexed by `VERCEL_ENV=preview`.
2. `git push -u origin redesign/buyer-first-2026` and review the Preview URL.
3. Merge to `main` with a PR. Vercel builds production.
4. Production env vars: none are required. Optional: `LEAD_RELAY_URL` (defaults to the existing Apps Script), `LEAD_NOTIFY_EMAIL`, `LEAD_NOTIFY_SMS`, and Supabase keys if used.
5. Recommended in Vercel → Domains: change `www.purespace.space` from a 307 to a 308 permanent redirect to the apex.

## Rollback

- Fastest: Vercel → Deployments → the previous production deployment → **Promote to Production** (instant, no rebuild).
- Code: `git revert -m 1 <merge-commit>` on `main` and push.
- Nothing in DNS, Cloudflare, mail routing or Cal.com is changed by this release.

## Post-deploy checks

- `curl -I https://purespace.space/` returns 200. `http://` and `www` redirect to `https://purespace.space` (308 preferred).
- Spot-check redirects: `/company`, `/services/office-janitorial-dailyweekly?utm_source=x` (query kept), `/services/airbnb-str`.
- `/robots.txt` allows crawling and lists the absolute sitemap. `/sitemap.xml` has 19 URLs, all on `purespace.space`.
- One labelled test lead to an owner inbox (with owner approval): confirm the email/SMS arrive and the reply goes to the buyer.
- Submit the sitemap in Google Search Console and Bing Webmaster Tools (existing verified properties only).
- Recheck queries, indexed pages and qualified inquiries at 7, 30 and 90 days.

## Redirect map (all 308, query strings preserved)

| From | To |
|---|---|
| /services/office-janitorial, /services/office-janitorial-dailyweekly, /services/day-porter, /services/disinfection | /services/commercial-janitorial |
| /services/medical-dental | /services/medical-facility-cleaning |
| /services/post-construction | /services/construction-cleanup |
| /services/airbnb-str | /services/airbnb-str-turnovers |
| /services/windows | /services/window-cleaning |
| /services/floor-care | /services/floor-stripping-waxing |
| /services/carpet-extraction | /services/carpet-upholstery |
| /services/retail-showroom, /services/schools-gyms | /industries |
| /services/junk-removal, /services/residential, /green-cleaning, /faq, /site-map | /services |
| /emergency-services | /contact |
| /company, /carreers, /careers, /case-studies, /testemonials, /testimonials, /certifications | /about |
| /gallery, /blog | / |

Preserved URLs: `/`, `/services`, `/industries`, `/about`, `/contact`, `/booking`, `/privacy-policy`, `/terms-of-service` and `/services/{commercial-janitorial, medical-facility-cleaning, construction-cleanup, window-cleaning, carpet-upholstery, floor-stripping-waxing, pressure-washing}`.
New: `/service-area`, `/services/property-common-areas`, `/services/move-out-cleaning`, and `/services/airbnb-str-turnovers` (was a 404 linked from the footer).

## Funnel stages to track separately

Clicks (call, walkthrough, quote start) → inquiries (`quote_sent`, only after the server accepts) → booked walkthroughs (Cal.com) → proposals sent → recurring contracts won → monthly recurring revenue, one-off sales and profit. The Supabase `leads.status` column already supports `new → contacted → qualified → quoted → won/lost`. A button click is never a contract.
