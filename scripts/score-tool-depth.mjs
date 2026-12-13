#!/usr/bin/env node
/**
 * Content-depth scorer for channelpeeker tool pages.
 * Counts page.tsx + TOOL_DEPTH + TOOL_QUERY_FIT packs. Penalizes thin/template packs.
 * Exit 1 when any live tool scores < --min (use --min 90).
 */
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const rootIdx = args.indexOf("--root");
const root = rootIdx >= 0 ? args[rootIdx + 1] : process.cwd();
const minIdx = args.indexOf("--min");
const minScore = minIdx >= 0 ? Number(args[minIdx + 1]) : 0;

const toolsSrc = fs.readFileSync(path.join(root, "src/lib/tools.ts"), "utf8");
const entries = [
  ...toolsSrc.matchAll(
    /\{\s*path:\s*"([^"]+)",\s*name:\s*"([^"]+)",[\s\S]*?status:\s*"(live|soon)"/g,
  ),
];
const live = entries
  .filter((m) => m[3] === "live")
  .map((m) => ({ path: m[1], name: m[2] }));

const i18n = fs.readFileSync(path.join(root, "src/lib/i18n.ts"), "utf8");
const locBlock = i18n.match(/LOCALIZED_TOOLS = \[([^\]]+)\]/s)?.[1] ?? "";
const localized = new Set([...locBlock.matchAll(/"([^"]+)"/g)].map((m) => m[1]));

let depthSrc = "";
const depthPath = path.join(root, "src/lib/tool-depth.ts");
if (fs.existsSync(depthPath)) depthSrc = fs.readFileSync(depthPath, "utf8");

let queryFitSrc = "";
const queryFitPath = path.join(root, "src/lib/tool-query-fit.ts");
if (fs.existsSync(queryFitPath)) queryFitSrc = fs.readFileSync(queryFitPath, "utf8");

const THIN_PATTERNS = [
  /beats a random screenshot/i,
  /worked example workflows beat screenshots/i,
  /Press the on-page sample when/i,
  /\btip \d+\b/i,
  /Re-run .+ before you cite numbers in a public post/i,
  /Pair creation date with public video count — old channels with few videos may be/i,
];

function sliceRecord(src, toolPath) {
  if (!src) return "";
  const key = `"${toolPath}":`;
  const start = src.indexOf(key);
  if (start < 0) return "";
  const braceStart = src.indexOf("{", start + key.length);
  let depth = 0;
  for (let i = braceStart; i < src.length; i++) {
    const ch = src[i];
    if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) return src.slice(start, i + 1);
    }
  }
  return "";
}

function packSlice(toolPath) {
  return sliceRecord(depthSrc, toolPath);
}

function queryFitSlice(toolPath) {
  return sliceRecord(queryFitSrc, toolPath);
}

function extractParas(pack) {
  const out = [];
  // Do not use non-greedy [\s\S]*?\] — strings often contain "allowed[]" / "blocked[]".
  const re = /paragraphs:\s*\[/g;
  let m;
  while ((m = re.exec(pack))) {
    let i = m.index + m[0].length;
    let depth = 1;
    let inStr = false;
    let esc = false;
    for (; i < pack.length; i++) {
      const ch = pack[i];
      if (inStr) {
        if (esc) esc = false;
        else if (ch === "\\") esc = true;
        else if (ch === '"') inStr = false;
        continue;
      }
      if (ch === '"') inStr = true;
      else if (ch === "[") depth++;
      else if (ch === "]") {
        depth--;
        if (depth === 0) {
          const slice = pack.slice(m.index + m[0].length, i);
          for (const sm of slice.matchAll(/"((?:\\.|[^"\\])*)"/g)) {
            out.push(sm[1].replace(/\\u2014/g, "—").replace(/\\"/g, '"'));
          }
          break;
        }
      }
    }
  }
  return out;
}

function extractFaqAnswers(pack) {
  return [...pack.matchAll(/\ba:\s*"((?:\\.|[^"\\])*)"/g)].map((m) =>
    m[1].replace(/\\u2014/g, "—").replace(/\\"/g, '"'),
  );
}

function thinHits(text) {
  let n = 0;
  for (const re of THIN_PATTERNS) {
    const m = text.match(new RegExp(re.source, "gi"));
    if (m) n += m.length;
  }
  return n;
}

function score(toolPath, toolName) {
  const pagePath = path.join(root, "src/app/(en)", toolPath.replace(/^\//, ""), "page.tsx");
  const page = fs.existsSync(pagePath) ? fs.readFileSync(pagePath, "utf8") : "";
  const pack = packSlice(toolPath);
  const qfit = queryFitSlice(toolPath);
  const combinedPack = pack + "\n" + qfit;
  const text = page + "\n" + combinedPack;
  const lines = text.split("\n").length;
  const faqPage = (page.match(/^\s+q:/gm) || []).length;
  const faqPack = (combinedPack.match(/\bq:\s*"/g) || []).length;
  const faqTotal = faqPage + faqPack;
  const ex = (text.match(/mkbhd|@veritasium|worked example|Press the|Here'?s what the result/gi) || []).length;
  const tables = (text.match(/<table>|head:\s*\[/g) || []).length;
  const docs = (text.match(/developers\.google\.com|support\.google\.com/g) || []).length;

  const paras = extractParas(combinedPack);
  const answers = extractFaqAnswers(combinedPack);
  const avgAns =
    answers.length > 0 ? answers.reduce((s, a) => s + a.length, 0) / answers.length : 0;
  const uniqueParaRatio =
    paras.length > 0 ? new Set(paras.map((p) => p.slice(0, 80))).size / paras.length : 0;
  const nameTok = toolName
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 3);
  const nameMentions = nameTok.reduce(
    (n, w) =>
      n +
      ((combinedPack.match(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi")) || []).length > 0
        ? 1
        : 0),
    0,
  );
  const specific =
    nameMentions >= Math.min(2, nameTok.length) ||
    /snippet\.|statistics\.|regionRestriction|commentThreads|publishedAt|playlistItems|forHandle/i.test(
      combinedPack,
    );

  const thin = thinHits(combinedPack);
  const thinOk = thin === 0;
  const faqQuality = avgAns >= 90 && !/\btip \d+\b/i.test(combinedPack);
  const paraQuality = paras.length >= 3 && uniqueParaRatio >= 0.85;

  const packComplete =
    pack &&
    faqTotal >= 18 &&
    ex >= 3 &&
    tables >= 2 &&
    docs >= 5 &&
    thinOk &&
    faqQuality &&
    paraQuality &&
    specific
      ? 25
      : 0;

  let s =
    (Math.min(lines, 450) / 450) * 15 +
    (Math.min(faqTotal, 18) / 18) * 20 +
    (Math.min(ex, 3) / 3) * 15 +
    (Math.min(tables, 2) / 2) * 10 +
    (Math.min(docs, 5) / 5) * 10 +
    (localized.has(toolPath) ? 10 : 0) +
    packComplete;

  s -= Math.min(25, thin * 8);
  if (!pack) s -= 20;
  if (pack && !faqQuality) s -= 8;
  if (pack && !paraQuality) s -= 8;
  if (pack && !specific) s -= 6;

  return {
    score: Math.round(Math.max(0, s) * 10) / 10,
    lines,
    faq: faqTotal,
    ex,
    tables,
    docs,
    i18n: localized.has(toolPath),
    packComplete,
    thin,
    avgAns: Math.round(avgAns),
  };
}

const rows = live
  .map((t) => ({ ...t, ...score(t.path, t.name) }))
  .sort((a, b) => a.score - b.score);

console.log(`#  Score  Ln FAQ Ex Tb Doc Pk Thin AvgA i18n  Tool`);
for (const [i, r] of rows.entries()) {
  const flag = minScore && r.score <= minScore ? " <--" : "";
  console.log(
    `${String(i + 1).padStart(2)} ${r.score.toFixed(1).padStart(5)} ${String(r.lines).padStart(4)} ${String(r.faq).padStart(3)} ${String(r.ex).padStart(2)} ${String(r.tables).padStart(2)} ${String(r.docs).padStart(3)} ${String(r.packComplete).padStart(2)} ${String(r.thin).padStart(4)} ${String(r.avgAns).padStart(4)} ${r.i18n ? "yes" : " no"}  ${r.name}${flag}`,
  );
}

if (minScore) {
  const below = rows.filter((r) => r.score <= minScore);
  console.log(`\nAt or below ${minScore}: ${below.length}/${rows.length} (need score > ${minScore})`);
  if (below.length) {
    console.log("Failing:", below.map((b) => `${b.name}(${b.score},thin=${b.thin})`).join("; "));
  }
  process.exit(below.length ? 1 : 0);
}
