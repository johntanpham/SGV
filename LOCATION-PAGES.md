# LOCATION-PAGES.md: realtor pages by city

One page per city at `/real-estate/<slug>/` with a Vietnamese twin at `/vi/real-estate/<slug>/`.
It covers realtor, buyer's agent, seller's agent, broker and Vietnamese-speaking agent on ONE page. Never make a page per service per city: Google treats that as doorway or scaled content.
These pages are about the REALTOR / REAL ESTATE AGENT service only (John, 2026-12-31). Every city already has a mortgage broker page at `/areas/<slug>/`, so no loan sections here: one short mention that Bao can also arrange the loan, plus the link to that page.
Use each of these naturally at least once: realtor, real estate agent, buyer's agent, seller's agent, broker, Vietnamese-speaking agent (Vietnamese: realtor, chuyên viên địa ốc, môi giới). No repeating them for its own sake.

## Queue
| City | Status | Overlap EN / VI |
|---|---|---|
| Alhambra | Published 2026-12-30 | see `node scripts/city-overlap.mjs` |
| San Gabriel | Published 2027-01-01 | EN 1.8% (5-word), 3.7% (3-word); VI 1.6%, 4.6% |
| Rosemead | todo | |
| El Monte | todo | |
| Monterey Park | todo | |
| Temple City | todo | |
| Arcadia | todo | |
| West Covina | todo | |

## Rules
1. True facts only. Each page needs at least three sourced local facts that change how someone buys or sells there. Start with the city's own website, then Wikipedia (confirm its claims elsewhere when you can). If you cannot find three, skip the city and say so.
2. Never state what Bao does unless another page of the live site already says it; phrase the rest as advice to the reader ("ask for permit records"). Never invent deals, reviews, years, prices or experience for Bao. He is a "Broker Associate". John confirmed on 2026-12-30 that Bao is a National Association of Realtors member, so "Realtor" is fine.
3. H1 is "Realtor in <City>, CA" (Vietnamese: "Realtor người Việt ở <City>, CA"). The intro starts with those same words.
4. The first 500 words carry the service, the city, buyer and seller help, and the strongest local fact. Whole page under 1,000 words. Bullets over long paragraphs.
5. New headings, order, bullets and FAQs for each city. `node scripts/city-overlap.mjs` must pass: no page may be more than 10% alike any other page on the site (John's rule, 2026-12-30; lower is better). If it fails, rewrite the shared passages from the new city's facts. Never raise the limit or edit the script to pass.
6. Fair housing: describe houses, streets, permits and programs. Never describe who lives there by ethnicity, religion or family type, and never call an area safe, or good for a type of person. Vietnamese is described as a language Bao works in.
7. No interest rates, no "best", no guarantees. No em dashes.
8. Run the unslop checks, then all tests, then look at phone (390px) and desktop screenshots.

## Links to city pages
Adding a city to `index.ts` links it automatically from the home page ("Realtor by city"), the realtor page, the Areas page, the footer, its own loan page and the other city pages. Nothing to edit by hand. The menu bar stays as it is.

## How to add a city
Create `src/content/agent-cities/<slug>.ts` (copy the shape of `alhambra.ts`, not its wording), add it to `index.ts`, then:
`npm run build && npm run typecheck && npm run audit:seo && node scripts/city-overlap.mjs && npx playwright test -g "real-estate"`
Commit, push to `main`, then publish.

## Publishing (John's standing approval, 2026-12-30: city pages go live without asking him)
- Only when every check and the 10% rule pass: `scripts/publish-city.sh <commit>`. It moves just that city's commit to `production` and leaves other waiting changes on `main` alone.
- This covers new city pages from the queue only. Any other change to the live site still needs John.
- If a check fails or a fact is in doubt, leave the page on the preview and tell John why.
- After about 2 minutes, open the live page in both languages and check title, H1 and meta description.

## Meta description
One per page and language, 120 to 160 characters (aim for 155 or fewer). It names the service and city, says who helps, and mentions what is on this page that other city pages do not have. No repeated wording between cities. `npm run audit:seo` fails on length or duplicates.
