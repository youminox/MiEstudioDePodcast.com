#!/usr/bin/env node
/**
 * Rebuilds lightweight data/article-index.json (DTOs) from src/content/articles/*.json
 * and syncs "completed" status in data/seo-plan.json.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const PUBLIC_DIR = path.join(ROOT, "public");

function countWordsInArticle(a) {
  const parts = [];
  if (a.title) parts.push(a.title);
  if (a.directAnswer) parts.push(a.directAnswer);
  if (a.comparisonTable) {
    parts.push(...(a.comparisonTable.headers || []));
    for (const r of a.comparisonTable.rows || []) parts.push(...r);
  }
  for (const p of a.products || []) {
    parts.push(p.name, p.bestFor, p.analysis, ...(p.keySpecs || []), ...(p.pros || []), ...(p.cons || []));
  }
  for (const s of a.sections || []) {
    parts.push(s.heading, ...(s.paragraphs || []), ...(s.bullets || []));
    if (s.callout) parts.push(s.callout.label, s.callout.text);
    if (s.table) {
      parts.push(...(s.table.headers || []));
      for (const r of s.table.rows || []) parts.push(...r);
    }
  }
  if (a.buyersGuide) {
    parts.push(a.buyersGuide.heading, ...(a.buyersGuide.paragraphs || []));
  }
  for (const f of a.faqs || []) {
    parts.push(f.question, f.answer);
  }
  const text = parts
    .filter(Boolean)
    .join(" ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text ? text.split(" ").length : 0;
}

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const planMap = new Map(plan.map((p) => [p.slug, p]));

fs.mkdirSync(ARTICLES_DIR, { recursive: true });
const files = fs
  .readdirSync(ARTICLES_DIR)
  .filter((f) => f.endsWith(".json"))
  .sort();

const indexEntries = [];
const completedSlugs = new Set();

for (const file of files) {
  const fp = path.join(ARTICLES_DIR, file);
  const raw = JSON.parse(fs.readFileSync(fp, "utf8"));
  const planEntry = planMap.get(raw.slug);
  const wc = countWordsInArticle(raw);

  // Sync canonical metadata from plan
  if (planEntry) {
    raw.id = planEntry.id;
    raw.type = planEntry.type;
    raw.transactionalSubtype = planEntry.transactionalSubtype;
    raw.cluster = planEntry.cluster;
    raw.seoStatus = planEntry.seoStatus;
    raw.releaseAt = planEntry.releaseAt;
    raw.publishedAt = planEntry.releaseAt;
    raw.updatedAt = planEntry.releaseAt;
    raw.requiresImage = planEntry.requiresImage;
    if (planEntry.requiresImage) {
      const imgRel = `/images/articles/${raw.slug}.webp`;
      const imgAbs = path.join(PUBLIC_DIR, "images", "articles", `${raw.slug}.webp`);
      if (fs.existsSync(imgAbs) && fs.statSync(imgAbs).size < 100 * 1024) {
        raw.image = imgRel;
        raw.imageWidth = 840;
        raw.imageHeight = 560;
        raw.imageAlt = raw.imageAlt || `${raw.title} — equipamiento de estudio de podcast`;
      } else {
        raw.image = null;
      }
    } else {
      raw.image = null;
      raw.imageAlt = null;
      raw.imageWidth = null;
      raw.imageHeight = null;
    }
    if (!raw.relatedSlugs || raw.relatedSlugs.length === 0) {
      raw.relatedSlugs = planEntry.relatedClusterSlugs;
    }
  }

  raw.wordCount = wc;
  raw.readTime = `${Math.max(4, Math.ceil(wc / 210))} min de lectura`;
  fs.writeFileSync(fp, JSON.stringify(raw, null, 2) + "\n", "utf8");

  const minReq = raw.type === "transactional" ? 1100 : 850;
  if (wc >= minReq) {
    completedSlugs.add(raw.slug);
  }

  indexEntries.push({
    slug: raw.slug,
    type: raw.type,
    transactionalSubtype: raw.transactionalSubtype ?? null,
    cluster: raw.cluster,
    title: raw.title,
    metaDescription: raw.metaDescription,
    primaryKeyword: raw.primaryKeyword,
    wordCount: raw.wordCount,
    requiresImage: Boolean(raw.requiresImage && raw.image),
    image: raw.image || null,
    imageWidth: raw.image ? raw.imageWidth || 840 : null,
    imageHeight: raw.image ? raw.imageHeight || 560 : null,
    imageAlt: raw.image ? raw.imageAlt || raw.title : null,
    readTime: raw.readTime,
    seoStatus: raw.seoStatus,
    releaseAt: raw.releaseAt,
    publishedAt: raw.publishedAt,
    updatedAt: raw.updatedAt,
  });
}

for (const p of plan) {
  p.status = completedSlugs.has(p.slug) ? "completed" : "pending";
}

const compactPlan = "[\n" + plan.map((e) => JSON.stringify(e)).join(",\n") + "\n]\n";
fs.writeFileSync(PLAN_PATH, compactPlan, "utf8");
fs.writeFileSync(INDEX_PATH, JSON.stringify(indexEntries, null, 2) + "\n", "utf8");

console.log(`Rebuilt article-index.json (${indexEntries.length} files). Completed in plan: ${completedSlugs.size}/${plan.length}`);
