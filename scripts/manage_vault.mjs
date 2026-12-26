#!/usr/bin/env node
/**
 * ISR Vault CLI Manager for MiEstudioDePodcast.com
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 10
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const todayIso = new Date().toISOString().slice(0, 10);

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const cmd = process.argv[2] || "status";

if (cmd === "status") {
  const indexed = plan.filter((p) => p.seoStatus === "indexed" || p.releaseAt <= todayIso);
  const vault = plan.filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso);
  const completed = plan.filter((p) => p.status === "completed");
  const byMonth = {};
  for (const p of vault) {
    const m = p.releaseAt.slice(0, 7);
    byMonth[m] = (byMonth[m] || 0) + 1;
  }
  console.log("=== ISR VAULT STATUS (MiEstudioDePodcast.com) ===");
  console.log(`Today: ${todayIso}`);
  console.log(`Total Planned: ${plan.length} | Completed on disk: ${completed.length}`);
  console.log(`Active / Indexable Now: ${indexed.length} | In Future Vault: ${vault.length}`);
  console.log("Scheduled Vault Releases by Month:", byMonth);
  process.exit(0);
}

if (cmd === "release") {
  const idx = process.argv.indexOf("--count");
  const count = idx >= 0 ? Math.max(1, Number.parseInt(process.argv[idx + 1], 10) || 1) : 5;
  const candidates = plan
    .filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  for (const item of candidates) {
    item.seoStatus = "indexed";
    item.releaseAt = todayIso;
    const fp = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (fs.existsSync(fp)) {
      const art = JSON.parse(fs.readFileSync(fp, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = todayIso;
      art.publishedAt = todayIso;
      art.updatedAt = todayIso;
      fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }

  const compact = "[\n" + plan.map((e) => JSON.stringify(e)).join(",\n") + "\n]\n";
  fs.writeFileSync(PLAN_PATH, compact, "utf8");
  console.log(`Released ${candidates.length} vault articles to today (${todayIso}). Run node scripts/rebuild-article-index.mjs next.`);
  process.exit(0);
}

console.error("Unknown command. Use: status | release --count N");
process.exit(1);
