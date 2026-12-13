<!--
Gate facts: New GEO runbook — does not supersede DEPLOYMENT.md (complements it).
Linked from DEPLOYMENT.md §5 pointer and docs/competitors-scorecard.md.
User instruction (verbatim): "now push everything including a deploy guide and after deployment work including date"
-->

# GEO release — deploy guide & after-deploy calendar

**Guide date:** 2026-12-13  
**Branch / tip:** `geo-ai-citations` @ `62f45c1` (and later commits on that branch)  
**Live site:** https://channelpeeker.com (Hostinger / pm2 — **not** this workstation alone)  
**Ops detail:** follow root [DEPLOYMENT.md](../DEPLOYMENT.md) and `./deploy.sh` for the actual switch.

This document is the **GEO / AI-citations release** runbook: what to ship, how to deploy it, and what to do **after** go-live with calendar dates.

---

## 1. What this release contains (code side — done)

| Area | Status |
| --- | --- |
| Tool depth packs (`TOOL_DEPTH`) — all 45 live tools score **>90** | Done |
| Hardened depth scorer (`scripts/score-tool-depth.mjs`) | Done |
| Google page-1 competitor samples — all 45 tools | Done (`docs/competitors-scorecard.*`) |
| Query-fit packs for **41** tools missing from SERP sample (`src/lib/tool-query-fit.ts`) | Done |
| Quick-answer free + wedge framing for those 41 | Done |
| Channel Age Checker protected (no rewrite of winning H1 / no query-fit override) | Done |
| Vitest coverage for query-fit / quick answers / depth | Done |

**Not done until you deploy:** live HTML, IndexNow/sitemap freshness, Search Console coverage, and any SERP/`channelpeeker_in_sample` flips.

---

## 2. Pre-deploy (on a worktree or laptop — never rebuild in the live checkout)

```bash
# Preferred: worktree already used for this work
cd /var/www/html/channel_peeker-wt/geo-ai-citations   # or your clone of geo-ai-citations

git fetch origin
git checkout geo-ai-citations
git pull --ff-only origin geo-ai-citations

npx tsc --noEmit
npm run lint
npm test
node scripts/score-tool-depth.mjs --min 90   # expect: At or below 90: 0/45
npm run build
```

Optional merge to `main` before production (recommended if `main` is the usual deploy ref):

```bash
git checkout main
git pull --ff-only origin main
git merge --no-ff geo-ai-citations -m "Merge geo-ai-citations: depth >90, SERP scorecard, query-fit packs"
git push origin main
```

---

## 3. Deploy on Hostinger (production)

Use **`deploy.sh` only**. Do **not** run `npm ci` / `npm run build` inside `/var/www/html/channel_peeker` while pm2 is serving from releases (see DEPLOYMENT.md §4).

```bash
cd /var/www/html/channel_peeker
git fetch origin
git checkout main          # or stay on the branch you deploy by ref
git pull --ff-only

# Deploy main after merge:
./deploy.sh

# Or deploy the branch/SHA directly without merging first:
./deploy.sh geo-ai-citations
# ./deploy.sh 62f45c1
```

Expect ~2–4 minutes. On failure the script does not switch `current`. Rollback:

```bash
./deploy.sh rollback
./deploy.sh status
```

Confirm env on the host still has at least:

- `NEXT_PUBLIC_SITE_URL=https://channelpeeker.com`
- `YOUTUBE_API_KEY`, `GEMINI_API_KEY`
- Search Console / Bing verification vars if used

---

## 4. Day-of post-deploy checks (same calendar day as go-live)

Record the real go-live timestamp here when you ship:

| Field | Value |
| --- | --- |
| **Go-live date** | _YYYY-MM-DD_ (target window: **2026-12-13** or next maintenance slot) |
| **Go-live time (UTC)** | _HH:MM_ |
| **Release id** | `releases/…` from `./deploy.sh status` |
| **Git SHA live** | _paste SHA_ |

### 4.1 HTTP / SEO plumbing

```bash
BASE=https://channelpeeker.com

curl -sI "$BASE/" | head -1
curl -sI "$BASE/channel-age-checker" | head -1
curl -sI "$BASE/channel-analyzer" | head -1
curl -sI "$BASE/monetization-checker" | head -1
curl -s "$BASE/sitemap.xml" | grep -c "<loc>"          # expect 110+
curl -s "$BASE/robots.txt" | head -20

# Spot-check GEO chrome (Quick answer / Query fit) — should appear in HTML
curl -s "$BASE/channel-analyzer" | grep -o "Quick answer" | head -1
curl -s "$BASE/monetization-checker" | grep -o "Query fit" | head -1
# Age Checker must still load; do not require "Query fit" on this URL
curl -sI "$BASE/channel-age-checker" | head -1
```

### 4.2 IndexNow (Bing + engines that consume it)

Google does **not** use IndexNow; Bing-family does.

```bash
cd /var/www/html/channel_peeker-releases/current   # or any machine with the script + network
SITE_URL=https://channelpeeker.com node scripts/indexnow.mjs
# Expect HTTP 200 or 202
```

### 4.3 Search consoles (manual)

1. **Google Search Console** — confirm property `channelpeeker.com`; submit/re-inspect sitemap `https://channelpeeker.com/sitemap.xml`.
2. Request indexing (URL Inspection) for priority URLs:
   - `/channel-age-checker` (protect ranking)
   - `/channel-analyzer`, `/monetization-checker`, `/comment-picker`, `/watch-time-calculator`
   - `/revenue-calculator`, `/seo-tools/tag-extractor`, `/thumbnail-tools/thumbnail-downloader`
3. **Bing Webmaster Tools** — sitemap submit + IndexNow already pinged.

---

## 5. After-deployment work calendar (dates)

Assume **go-live = 2026-12-13** unless you fill a later date in §4. Shift every row by the same delta if go-live slips.

| Date | Owner | Work |
| --- | ---: | --- |
| **2026-12-13** (day 0) | Ops | Deploy via `./deploy.sh`; smoke §4.1; IndexNow §4.2; GSC/Bing §4.3. Paste release SHA into §4 table. |
| **2026-12-14** (day 1) | SEO | Spot-check 10 random tool URLs in an anonymous browser: Quick answer visible; Age Checker H1 unchanged; no 500s. Fix only regressions (rollback if severe). |
| **2026-12-16** (day 3) | SEO | GSC: Coverage / “Why pages aren’t indexed” triage for new/updated tool URLs. Re-request indexing on any `Discovered – currently not indexed` priorities. |
| **2026-12-20** (day 7) | SEO | Re-sample page-1 SERP for **all 45** seeds (WebSearch/ddgs, no browser). Update `docs/competitors-scorecard.{md,json}` and note `channelpeeker_in_sample` deltas vs 2026-12-13 baseline. Commit on `geo-ai-citations` or `main`. |
| **2026-12-27** (day 14) | SEO + content | For tools still missing from sample: tighten title/H1/query-fit wedges against **new** leaders only (additive; Age Checker still protected). Re-run `node scripts/score-tool-depth.mjs --min 90`. |
| **2026-01-03** (day 21) | SEO | Second full SERP scorecard pass. Compare avg leaders + CP-in-sample count to day-7. Log in `docs/competitors-baseline.md` under a dated “Post-deploy recheck” heading. |
| **2026-01-13** (day 31 / ~1 month) | Product | Quarterly-style review: which hubs gained presence; backlog backlinks / internal links; decide next content sprint. Re-run IndexNow if many URLs changed again. |

### Suggested day-7 re-sample note

Keep the same method as the 2026-12-13 baseline: WebSearch or ddgs page-1 — **do not** use browser automation for the batch. Write artifacts under `/tmp`, then refresh `docs/competitors-scorecard.*`.

---

## 6. Success criteria (30 days)

| Signal | Baseline (2026-12-13 pre-deploy sample) | Target by **2026-01-13** |
| --- | --- | --- |
| Live site serving GEO packs | No (pre-deploy) | Yes — Quick answer + depth/query-fit on English tools |
| `channelpeeker_in_sample` count | **4 / 45** | Higher than 4 (directionally; not a hard KPI) |
| Depth score | **45 / 45 > 90** | Still **45 / 45 > 90** after any content edits |
| Age Checker | In-sample + Bing strength historically | Still in sample; no H1 rewrite regressions |
| Thin SERP tools (&lt;3 leaders) | **0** after refill | Stay at **0** when re-sampling |

---

## 7. Rollback / freeze rules

- Functional break after deploy → `./deploy.sh rollback` immediately; open an issue with release id.
- SEO experiment regret → prefer content revert PR, not infra rollback, unless HTML is broken.
- **Never** regenerate Age Checker pack from thin templates; additive FAQs only.
- Do not commit `.env`, credentials, or `.playwright-cli/`.

---

## 8. Pointers

| Doc / path | Role |
| --- | --- |
| [DEPLOYMENT.md](../DEPLOYMENT.md) | Full Hostinger/pm2 deploy + env + smoke |
| `./deploy.sh` | Zero-downtime release switch |
| `docs/competitors-scorecard.md` | Page-1 leaders per tool |
| `docs/competitors-baseline.md` | How we measure + content bar |
| `src/lib/tool-depth.ts` | Depth packs (score >90) |
| `src/lib/tool-query-fit.ts` | Query-fit vs leaders (41 tools) |
| `scripts/score-tool-depth.mjs` | Gate: `--min 90` |
| `scripts/indexnow.mjs` | Post-deploy Bing-family ping |

---

*Last updated: 2026-12-13 — GEO code complete; awaiting Hostinger deploy and the dated after-deploy track above.*
