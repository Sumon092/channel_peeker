# Competitor baseline (GEO measurement)

Captured: 2026-12-13 via Web search (Google-biased SERP samples).  
Not a full Ahrefs/SEMrush crawl. Re-run quarterly. Treat as **measurement baseline**, not absolute market share.

## How to measure channelpeeker

For each seed query:

1. **SERP presence**: Is channelpeeker.com in top 10 organic? Position if known.
2. **Competitor set**: Domains repeating across related queries.
3. **Content bar**: Worked example, FAQ depth, honesty about Studio-private fields, official docs links, tables.
4. **Offer bar**: Free / freemium limit / login / extension required.
5. **AI citation**: Does competitor expose answer-first blocks + citeable methodology? (spot-check ChatGPT/Bing with same seed).

Pass criteria for a tool page: beat or match the **content bar** of the #1–3 free tools on that query, while staying honest on private metrics.

## Category map (who shows up)

| Category | Seed query | SERP leaders (sample) | channelpeeker seen? | Dominating pattern |
|---|---|---|---|---|
| Channel age | `youtube channel age checker` | socialagechecker.net, tagsj.com, fixmytube.com, Play app Social Age Checker | Not in this Google sample top results | Niche age-checker sites + multi-platform age apps |
| Channel analyzer | `youtube channel analyzer free` | ytoolhub.com, faceless.so, ytcpm.online, **channelpeeker.com**, creatorrecon.com | Yes (~#4) | New free “honest audit” clones; Social Blade still brand for “stats” generally |
| Monetization | `youtube monetization checker` | monetizationkit.com, ytdetective.com, yt.tools, monetizedchecker.com, tuberlife.com | Not in sample top 5 | Specialists competing on “signals / evidence / not guesses” |
| Revenue | `youtube revenue calculator` | youtubecalc.com, sendhour.com, omnicalculator.com, vidiq.com, socialblade.com | Not in sample top 5 | Brand calculators (Social Blade, VidIQ) + finance calculators |
| Thumbnails | `youtube thumbnail downloader` | viewrankai.com, thumbfetch.com, clyper.io, playlisttime.com | Not in sample top 5 | Commodity one-pagers; win on sizes (4K/Shorts oar) + bulk |
| Tags / SEO | `youtube tag extractor` | tubemind.io, tubealfred.com, ytvidseo.com, seo-studio.tools, vidiq.com | Not in sample top 5 | SEO studios + VidIQ free tools; bulk compare is a wedge |
| Comment picker | `youtube comment picker giveaway` | vidiq.com, commentdraw.com, ytpicker.com, commentpicker.com | Not in sample top 5 | CommentPicker brand + VidIQ; free comment caps are the battleground |
| Watch time | `youtube watch time calculator 4000` | ytcrew.com, calclulo.com, vidiq.com, vidozen.com, kabo.sh | Not in sample top 5 | 4k/8k YPP deadline messaging (esp. Feb 2027) |
| Region | `youtube region restriction checker` | videoregioncheck.com, polsy.org.uk, ytubeaudit.com, onlinetoolsarena.com | Not in sample top 5 | Map UX + legacy Polsy |
| Channel ID | `youtube channel id finder` | yt.tools, modash.io, **channelpeeker.com**, tubemind.io, commentpicker.com | Yes (~#3) | Exact forHandle resolve; avoid name-search lookalikes |
| Platform suites | brand queries | Social Blade, VidIQ, TubeBuddy | N/A | Own discovery + free tool landing pages that steal head terms |

## Platform giants vs niche tools

| Player | Role | Threat to channelpeeker |
|---|---|---|
| Social Blade | Brand for “YouTube stats / money” | Steals revenue + stats intent; hard to outrank brand queries |
| VidIQ | Suite + many free SEO/calculator landers | High authority free tools on picker, tags, money, watch time |
| TubeBuddy | Extension SEO suite | Owns in-browser SEO workflow; less pure “paste URL” SERP |
| CommentPicker.com | Giveaway picker brand | Owns “comment picker” mental model |
| Polsy | Classic region checker | Legacy link equity on region queries |
| Social Age Checker | Age-checker specialist | Direct rival on age queries (Google sample) |
| yt.tools / TubeMind / YToolHub / Faceless / ytcpm | Peer free-tool sites | Same product shape as channelpeeker; content-quality race |

## Content bar to beat (what winners do)

1. Answer-first block for the head question  
2. Worked example with a real public channel/video  
3. Tables: what is public vs Studio-only  
4. Explicit limits (private, deleted, rate caps, comment free tiers)  
5. Official Google/YouTube help or API links  
6. Dated YPP thresholds (esp. Feb 2027) where relevant  
7. No fake “is monetized = true” without evidence framing  

## channelpeeker gaps (from this pass)

- Strong relative presence on **channel analyzer free** and **channel id finder**  
- Weak/absent in this Google sample for age, revenue, tags, thumbnails, picker, watch time, region, monetization  
- Depth packs raise on-page score, but **SERP/AI citation** still needs query-fit titles + backlinks + deploy  
- Bing #1 on age (operator report) ≠ Google top results — measure **per engine**

## Re-check commands

```bash
# Suggest demand
curl -s "https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=SEED"

# After deploy, presence smoke
curl -sI "https://channelpeeker.com/PATH" | head -1
```

## Scorecard

See [competitors-scorecard.md](competitors-scorecard.md) for prioritized gaps and status.

## Page-1 coverage (2026-12-13)

All **45** live tool seeds in `/tmp/cp-all-tool-seeds.json` now have Google-biased page-1 competitor samples in `/tmp/cp-serp-page1-all.json` and full scorecard rows in `docs/competitors-scorecard.json`.
