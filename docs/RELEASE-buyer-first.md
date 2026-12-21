# Release: buyer-first rebuild (branch `redesign/buyer-first-2026`)

Base commit: `86b6b35` on `main`. Branch pushed; previews built on both hosts. Production untouched.

## Who does what (verified in both dashboards, 2026-12-21)

| Role | Provider | Evidence |
|---|---|---|
| Live site `purespace.space` | **Cloudflare Pages** project `purespace-cleaning-co` | Apex DNS is a proxied CNAME to `purespace-cleaning-co.pages.dev`; Pages production branch `main`, automatic deployments on |
| `www.purespace.space` | Vercel project `purespace-cleaning` | `www` A records to Vercel; Vercel redirects `www` to the apex with a 307 |
| DNS + proxy | Cloudflare | Free plan zone, NS `bjorn` / `stephane` |
| Inbound mail | Cloudflare Email Routing | MX `route1-3.mx.cloudflare.net`; SPF covers Cloudflare only; no DMARC record |
| Outbound mail | Not configured for the domain | |
| Source | GitHub `Rauoof814/PureSpace-Cleaning-CO` | Both hosts deploy from it |

Pages builds with `npx @cloudflare/next-on-pages@1` (deprecated upstream in favor of OpenNext, still working). Every dynamic route must use the edge runtime; today only `/api/lead` is dynamic.

## Deploy (after owner approval)

1. Review the Cloudflare Pages preview of the branch (noindexed by Cloudflare). Do not submit the form there: Pages builds run in production mode, so a submission goes to the real Apps Script relay.
2. Merge to `main` with a PR. **This deploys production on both Cloudflare Pages (the apex) and Vercel (`www`).**
3. Env vars: none required (none are set on either host today). Optional: `LEAD_RELAY_URL`, `LEAD_RELAY_SECRET`, `LEAD_NOTIFY_EMAIL`, `LEAD_NOTIFY_SMS`, Supabase keys. On Cloudflare set them under Pages, Settings, Variables and Secrets.
4. Recommended in Vercel, Domains: change the `www` redirect from 307 to 308.

## Rollback

- Fastest: Cloudflare, Workers & Pages, `purespace-cleaning-co`, Deployments: the previous production deployment, then **Rollback to this deployment** (instant). Do the same on Vercel with **Promote to Production** if `www` matters.
- Code: `git revert -m 1 <merge-commit>` on `main` and push; both hosts rebuild.
- Nothing in DNS, Cloudflare settings, mail routing or Cal.com is changed by this release.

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

## Visual redesign (2026-12-21)

- New dependencies: `framer-motion` ^12.43 (already present, upgraded) and `lenis` ^1.3 (smooth scroll, off under reduced motion).
- New photos in `public/images/`, all under the free Unsplash License; credits in `docs/photo-credits.md`. None show a client site.
- Lead form, `/api/lead`, scope builder hand-off, `?service=` preselect and the Cal.com booking link are unchanged and were re-tested against the stub relay.
- Checks before release: tsc, ESLint, 53 vitest tests, `next build`, axe (0 violations on 10 pages), no horizontal overflow at 390 and 1440.
