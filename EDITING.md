# EDITING.md: how to change the website yourself (no Claude needed)

Everything is done in your web browser on github.com. No software to install.

## How it works
- **`main` branch** = the hidden preview: https://sgvmb-preview.johnphamtherealtor.workers.dev
- **`production` branch** = the live site: https://sangabrielvalleymortgagebroker.com
- Save a change to `main` → Cloudflare rebuilds the preview in about 1 minute → check it → copy it to `production` → the live site updates in about 1 minute.
- Safety net: if a change breaks the build, Cloudflare does not publish it. The last good version stays live.

## Step 1: Make the change
1. Sign in at https://github.com/johntanpham/SGV
2. Click into the folders to the file you want (see the table below), for example `src` → `config` → `site.ts`.
3. Click the **pencil icon** (Edit this file) at the top right of the file.
4. Change only the text **inside the quote marks**. Don't delete quotes, commas or brackets.
5. Click the green **Commit changes…** button → leave "Commit directly to the main branch" selected → **Commit changes**.

## Step 2: Check the preview
Wait about a minute, then open https://sgvmb-preview.johnphamtherealtor.workers.dev and look at your change.
(If nothing changed after 3 minutes, the build probably failed: Cloudflare → Workers & Pages → sgvmb-preview → Deployments shows the error. Undo your edit the same way you made it.)

## Step 3: Publish to the live site
1. Open https://github.com/johntanpham/SGV/compare/production...main
2. Click **Create pull request** → **Create pull request** again.
3. Click **Merge pull request** → **Confirm merge**.
4. About a minute later the change is live at https://sangabrielvalleymortgagebroker.com

## Where things live
| To change… | Edit this file |
|---|---|
| Phone, email, licence numbers, office address, Google Analytics ID | `src/config/site.ts` |
| Home page text (English) | `src/pages/index.astro` |
| Home page text (Vietnamese) | `src/pages/vi/index.astro` |
| City facts (population, home values, ZIPs, intro sentence) | `src/data/cities.ts` |
| City page wording (all cities at once) | `src/i18n/city-copy.ts` |
| Realtor, seller's agent, buyer's agent and loan officer pages (both languages) | `src/content/services.ts` |
| Realtor page for one city (both languages) | `src/content/agent-cities/<city>.ts` |
| Buttons, footer and disclaimer wording (both languages) | `src/i18n/strings.ts` |
| About Bao, Contact, Licenses and Privacy pages (both languages) | `src/content/info.ts` |
| Loan limits, LA County program amounts (and the "checked" date shown next to them) | `src/data/loan-limits.ts` |
| Bao's photo | `public/images/` → **Add file** → **Upload files** → upload a new `bao-nguyen.png` with the same name |

## Undo a live change in one click
Cloudflare → Workers & Pages → **sgvmb** → **Deployments** → on an earlier version click **⋯** → **Rollback**.

## Yearly reminders
- **Late November 2027:** FHFA publishes the 2028 loan limits. Update `src/data/loan-limits.ts`, including its `checked` date.
- **Whenever you change a page in `src/content/info.ts`:** update `UPDATED` at the top so the "Last updated" date stays honest.
- **If you ever turn on Google Analytics** (`ga4Id` in `src/config/site.ts`): the Privacy page switches its wording automatically; read it once to confirm.
- **Before Feb 2027:** Bao's and Jade Rose Financial's DRE licences renew. Licence numbers stay the same.
