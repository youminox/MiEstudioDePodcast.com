#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for MiEstudioDePodcast.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `miestudiodepodcast-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs distinct visual specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/miestudiodepodcast-images";
const TOKEN = process.env.MEDP_IMG_TOKEN || "medp-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level studio desk framing with natural foreground depth",
  "50mm shallow depth-of-field close-up highlighting matte anodized metal and acoustic mesh",
  "three-quarter elevated broadcast tabletop angle with crisp bokeh background",
  "45-degree diagonal overhead flat-lay on textured warm walnut desk",
  "85mm tight editorial portrait lens focusing on precision knobs and tactile switches",
  "low-angle studio framing capturing sleek boom arm and acoustic wood slat wall",
  "horizontal editorial lifestyle view inside a cozy modern creator room",
  "clean side-profile angle emphasizing compact podcast hardware silhouette",
  "wide daylight home studio shot showing organized creator desk depth",
  "dynamic angled tabletop composition beside studio headphones and XLR cables",
];

const LIGHTINGS = [
  "soft diffused afternoon window light with gentle organic shadows",
  "warm amber practical studio lamp balanced with cool softbox key light",
  "crisp overcast daylight rendering clean metallic specular highlights",
  "subtle cinematic teal-and-warm-copper rim light against dark acoustic felt",
  "golden morning sunlight grazing natural pale oak and brushed aluminum",
  "balanced neutral softbox illumination typical of a clean video podcast set",
  "soft directional side-lighting emphasizing woven acoustic fabric and matte black hardware",
];

const SETTINGS = [
  "minimalist pale oak podcast desk with wooden acoustic slat panels behind",
  "warm dark walnut creator studio table with soft practical bookshelf lamp",
  "clean modern Spanish apartment home office studio with matte plaster wall",
  "compact two-person interview table with subtle felt desk mat and coiled XLR cables",
  "bright Scandinavian birch desk next to mirrorless camera on tabletop tripod",
  "refined smoked oak broadcast desk with soft charcoal acoustic foam in background",
  "contemporary sunlit video studio corner with indoor plant and warm curtains",
  "tidy matte slate creator workbench with precision lighting softbox off-frame",
  "editorial podcast corner with warm terracotta accent wall and brushed aluminum gear",
  "modern dark charcoal broadcast console desk with warm diffused practical lighting",
];

const PALETTES = [
  "matte obsidian, brushed copper, warm walnut, soft cream",
  "anodized graphite, warm amber rim light, pale oak, muted sandstone",
  "satin black, brushed silver aluminum, terracotta warmth, ivory",
  "deep espresso, matte titanium, honey birch, soft warm white",
  "charcoal slate, subtle broadcast crimson accent, oak wood, clean alabaster",
  "smoked walnut, metallic bronze, oatmeal linen, dark graphite",
  "matte black, muted gold speculars, warm travertine, deep charcoal",
  "anodized steel, warm tungsten glow, soft sage plant accent, natural wood",
  "cool birch wood, matte carbon black, subtle copper sheen, crisp white",
  "deep studio navy shadow, warm amber key light, matte black metal, pale wood",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniquePromptParts(item, index, usedPrompts) {
  const usedSignatures = new Set(usedPrompts.map((u) => u.signature));
  let chosen = null;

  for (let offset = 0; offset < 120; offset++) {
    const aIdx = (index + offset) % CAMERA_ANGLES.length;
    const lIdx = (index * 3 + offset + 1) % LIGHTINGS.length;
    const sIdx = (index * 5 + offset + 2) % SETTINGS.length;
    const pIdx = (index * 7 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 119) {
      chosen = {
        angle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
      break;
    }
  }

  const subject = item.uniqueVisualBrief || item.title;
  const action = "authentically staged for realistic podcast studio editorial photography";
  const prompt = `${subject}, ${action}, shot with ${chosen.angle}, ${chosen.lighting}, in a ${chosen.setting}, color palette featuring ${chosen.palette}`;
  return { ...chosen, subject, action, prompt };
}

async function compressUnder100KB(rawBuffer, outPath) {
  let width = 840;
  let height = 560;
  let quality = 78;

  for (let attempt = 0; attempt < 12; attempt++) {
    const outBuf = await sharp(rawBuffer)
      .resize(width, height, { fit: "cover", position: "centre" })
      .webp({ quality, effort: 6 })
      .toBuffer();

    if (outBuf.length < MAX_BYTES) {
      fs.writeFileSync(outPath, outBuf);
      return { bytes: outBuf.length, width, height, quality };
    }

    if (quality > 42) {
      quality -= 8;
    } else {
      width = Math.round(width * 0.9);
      height = Math.round(height * 0.9);
      quality = Math.max(36, quality - 4);
    }
  }

  throw new Error(`Could not compress image under 100 KB for ${outPath}`);
}

async function generateOne(item, index) {
  if (item.type !== "transactional" || !item.requiresImage) {
    throw new Error(`Refused: ${item.slug} is not a requiresImage transactional article.`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const sz = fs.statSync(outPath).size;
    if (sz > 0 && sz < MAX_BYTES) {
      console.log(`[SKIP] ${item.slug}.webp already exists (${(sz / 1024).toFixed(1)} KB)`);
      return;
    }
  }

  const existingCount = countExistingImagesOnDisk();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(`HARD CEILING REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images exist. Blocking API call.`);
  }

  const usedPrompts = loadUsedPrompts();
  const parts = buildUniquePromptParts(item, index, usedPrompts);

  console.log(`[GEN ${existingCount + 1}/${MAX_TOTAL_IMAGES}] Calling miestudiodepodcast-images for ${item.slug}...`);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-medp-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt: parts.prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`Image API failed for ${item.slug}: HTTP ${res.status} ${JSON.stringify(data)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const stats = await compressUnder100KB(rawBuf, outPath);

  const filtered = usedPrompts.filter((u) => u.slug !== item.slug);
  filtered.push({
    slug: item.slug,
    model: "gpt-image-2.5-flare",
    quality: "low",
    output_format: "webp",
    subject: parts.subject,
    action: parts.action,
    setting: parts.setting,
    lighting: parts.lighting,
    palette: parts.palette,
    angle: parts.angle,
    signature: parts.signature,
    bytes: stats.bytes,
    width: stats.width,
    height: stats.height,
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(filtered);

  console.log(
    `[OK] ${item.slug}.webp saved (${(stats.bytes / 1024).toFixed(1)} KB, ${stats.width}x${stats.height}, q=${stats.quality})`
  );
}

async function main() {
  const args = process.argv.slice(2);
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const requiredItems = plan.filter((p) => p.type === "transactional" && p.requiresImage);

  if (requiredItems.length > MAX_TOTAL_IMAGES) {
    throw new Error(`Plan has ${requiredItems.length} requiresImage items, exceeding hard cap ${MAX_TOTAL_IMAGES}`);
  }

  if (args.includes("--all-required")) {
    for (let i = 0; i < requiredItems.length; i++) {
      await generateOne(requiredItems[i], i);
    }
    console.log(`Done. Total WebP images on disk: ${countExistingImagesOnDisk()}/${MAX_TOTAL_IMAGES}`);
    return;
  }

  const slugIdx = args.indexOf("--slug");
  const slug = slugIdx >= 0 ? args[slugIdx + 1] : null;
  if (!slug) {
    console.error("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required");
    process.exit(1);
  }
  const idx = requiredItems.findIndex((p) => p.slug === slug);
  if (idx < 0) {
    throw new Error(`Slug ${slug} is not marked requiresImage: true in data/seo-plan.json`);
  }
  await generateOne(requiredItems[idx], idx);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
