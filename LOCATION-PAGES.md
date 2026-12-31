# LOCATION-PAGES.md: realtor pages by city

One page per city at `/real-estate/<slug>/` with a Vietnamese twin at `/vi/real-estate/<slug>/`.
It covers realtor, buyer's agent, seller's agent, broker and Vietnamese-speaking agent on ONE page. Never make a page per service per city: Google treats that as doorway or scaled content.
Mortgage searches belong to the existing `/areas/<slug>/` page, so keep loan content short here.

## Queue
| City | Status | Overlap EN / VI |
|---|---|---|
| Alhambra | John approved the page 2026-12-30; on preview, waiting for Bao's checks | see `node scripts/city-overlap.mjs` |
| San Gabriel | todo | |
| Rosemead | todo | |
| El Monte | todo | |
| Monterey Park | todo | |
| Temple City | todo | |
| Arcadia | todo | |
| West Covina | todo | |

## Rules
1. True facts only. Each page needs at least three sourced local facts that change how someone buys or sells there. Start with the city's own website, then Wikipedia (confirm its claims elsewhere when you can). If you cannot find three, skip the city and say so.
2. Never invent deals, reviews, years, prices or experience for Bao. He is a "Broker Associate". Never call him a member of a Realtor association unless he confirms it.
3. H1 is "Realtor in <City>, CA" (Vietnamese: "Realtor người Việt ở <City>, CA"). The intro starts with those same words.
4. The first 500 words carry the service, the city, buyer and seller help, and the strongest local fact. Whole page under 1,000 words. Bullets over long paragraphs.
5. New headings, order, bullets and FAQs for each city. `node scripts/city-overlap.mjs` must pass: no page may be more than 10% alike any other page on the site (John's rule, 2026-12-30; lower is better). If it fails, rewrite the shared passages from the new city's facts. Never raise the limit or edit the script to pass.
6. Fair housing: describe houses, streets, permits and programs. Never describe who lives there by ethnicity, religion or family type, and never call an area safe, or good for a type of person. Vietnamese is described as a language Bao works in.
7. No interest rates, no "best", no guarantees. No em dashes.
8. Run the unslop checks, then all tests, then look at phone (390px) and desktop screenshots.

## How to add a city
Create `src/content/agent-cities/<slug>.ts` (copy the shape of `alhambra.ts`, not its wording), add it to `index.ts`, then:
`npm run build && npm run typecheck && npm run audit:seo && node scripts/city-overlap.mjs && npx playwright test -g "real-estate"`
Push to `main` only (hidden preview). John publishes to `production` himself (see EDITING.md).
