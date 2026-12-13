#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const rootIdx = args.indexOf("--root");
const root = rootIdx >= 0 ? args[rootIdx + 1] : process.cwd();
const minIdx = args.indexOf("--min");
const minScore = minIdx >= 0 ? Number(args[minIdx + 1]) : 0;

const toolsSrc = fs.readFileSync(path.join(root, "src/lib/tools.ts"), "utf8");
const entries = [...toolsSrc.matchAll(/\{\s*path:\s*"([^"]+)",\s*name:\s*"([^"]+)",[\s\S]*?status:\s*"(live|soon)"/g)];
const live = entries.filter((m) => m[3] === "live").map((m) => ({ path: m[1], name: m[2] }));

const i18n = fs.readFileSync(path.join(root, "src/lib/i18n.ts"), "utf8");
const locBlock = i18n.match(/LOCALIZED_TOOLS = \[([^\]]+)\]/s)?.[1] ?? "";
const localized = new Set([...locBlock.matchAll(/"([^"]+)"/g)].map((m) => m[1]));

let depthSrc = "";
const depthPath = path.join(root, "src/lib/tool-depth.ts");
if (fs.existsSync(depthPath)) depthSrc = fs.readFileSync(depthPath, "utf8");

function packSlice(toolPath) {
  if (!depthSrc) return "";
  const key = `"${toolPath}":`;
  const start = depthSrc.indexOf(key);
  if (start < 0) return "";
  const braceStart = depthSrc.indexOf("{", start + key.length);
  let depth = 0;
  for (let i = braceStart; i < depthSrc.length; i++) {
    const ch = depthSrc[i];
    if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) return depthSrc.slice(start, i + 1);
    }
  }
  return "";
}

function score(toolPath) {
  const pagePath = path.join(root, "src/app/(en)", toolPath.replace(/^\//, ""), "page.tsx");
  const page = fs.existsSync(pagePath) ? fs.readFileSync(pagePath, "utf8") : "";
  const pack = packSlice(toolPath);
  const text = page + "\n" + pack;
  const lines = text.split("\n").length;
  const faqPage = (page.match(/^\s+q:/gm) || []).length;
  const faqPack = (pack.match(/\bq:\s*"/g) || []).length;
  const faqTotal = faqPage + faqPack;
  const ex = (text.match(/mkbhd|@veritasium|worked example|Press the|Here'?s what the result/gi) || []).length;
  const tables = (text.match(/<table>|head:\s*\[/g) || []).length;
  const docs = (text.match(/developers\.google\.com|support\.google\.com/g) || []).length;
  const packComplete = pack && faqTotal >= 18 && ex >= 3 && tables >= 2 && docs >= 5 ? 15 : 0;
  const s =
    (Math.min(lines, 400) / 400) * 20 +
    (Math.min(faqTotal, 18) / 18) * 25 +
    (Math.min(ex, 3) / 3) * 20 +
    (Math.min(tables, 2) / 2) * 10 +
    (Math.min(docs, 5) / 5) * 10 +
    (localized.has(toolPath) ? 10 : 0) +
    packComplete;
  return { score: Math.round(s * 10) / 10, lines, faq: faqTotal, ex, tables, docs, i18n: localized.has(toolPath), packComplete };
}

const rows = live.map((t) => ({ ...t, ...score(t.path) })).sort((a, b) => a.score - b.score);
console.log(`#  Score  Ln FAQ Ex Tb Doc Pk i18n  Tool`);
for (const [i, r] of rows.entries()) {
  const flag = minScore && r.score < minScore ? " <--" : "";
  console.log(`${String(i + 1).padStart(2)} ${r.score.toFixed(1).padStart(5)} ${String(r.lines).padStart(4)} ${String(r.faq).padStart(3)} ${String(r.ex).padStart(2)} ${String(r.tables).padStart(2)} ${String(r.docs).padStart(3)} ${String(r.packComplete).padStart(2)} ${r.i18n ? "yes" : " no"}  ${r.name}${flag}`);
}
if (minScore) {
  const below = rows.filter((r) => r.score < minScore);
  console.log(`\nBelow ${minScore}: ${below.length}/${rows.length}`);
  process.exit(below.length ? 1 : 0);
}
