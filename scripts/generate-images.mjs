#!/usr/bin/env node
/**
 * Generates realistic < 100 KB WebP images ONLY for transactional articles
 * via Supabase Edge Function `raisedbedfill-images` (gpt-image-2.5-flare, quality: "low", output_format: "webp").
 *
 * Supports concurrent workers (--concurrency=4) with serialized used-image-prompts.json updates.
 * Strictly skips any item with type !== "transactional" or requiresImage !== true.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";

const ROOT = process.cwd();
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/raisedbedfill-images";
const TOKEN = "rbf-img-2026";
const MAX_BYTES = 100 * 1024;

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const ANGLES = [
  "35mm eye-level backyard editorial framing",
  "45-degree diagonal view across the raised garden bed corner",
  "50mm medium close-up with shallow depth of field",
  "24mm wide suburban US backyard garden composition",
  "elevated patio-step perspective looking down at soil texture and beds",
  "low-angle shot along the cedar or steel bed wall toward morning greenery",
  "clean overhead 75-degree flat-lay on a cedar potting bench",
  "side-profile documentary shot showing irrigation lines and mulch",
  "35mm natural framing from a gravel garden walkway",
  "85mm tight detail shot focusing on hardware, soil, and foliage",
];

const LIGHTING = [
  "crisp early-morning sunrise light with soft dew highlights",
  "bright neutral US late-spring daylight",
  "warm golden-hour afternoon sunlight",
  "soft diffused overcast sky with rich natural soil contrast",
  "dappled afternoon shade under backyard oak trees",
  "clear morning shade beside a sunlit vegetable patch",
  "late-afternoon sun casting long warm shadows across mulch paths",
];

const SETTINGS = [
  "in a tidy Midwest suburban backyard lawn",
  "in a sunlit Pacific Northwest cedar-fenced garden",
  "in a dry Southwest gravel courtyard with drip lines",
  "in a classic Northeast brick-patio vegetable garden",
  "in a Southern US backyard beside a wooden potting shed",
  "in a Colorado mountain-view backyard with woodchip pathways",
  "in a sunny California backyard patio garden",
];

const PALETTES = [
  "rich dark compost earth, fresh emerald foliage, warm cedar wood",
  "matte charcoal steel, deep loam brown, vibrant sprout green",
  "sun-bleached pine pathways, dark peat soil, terracotta accents",
  "galvanized silver metal, dark organic mulch, bright brass fittings",
  "deep olive green metal, warm straw mulch, dark humus",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    return JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
  } catch {
    return [];
  }
}

function saveUsedPrompts(records) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(records, null, 2), "utf8");
}

function loadSeoPlan() {
  const raw = fs.readFileSync(SEO_PLAN_PATH, "utf8").trim();
  if (!raw) return [];
  return raw.split("\n").filter(Boolean).map((line) => JSON.parse(line));
}

async function compressUnder100KB(inputBuffer, outPath) {
  const widths = [960, 840, 720, 640];
  const qualities = [76, 66, 56, 46, 38];

  for (const w of widths) {
    for (const q of qualities) {
      const buf = await sharp(inputBuffer)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: q, effort: 5 })
        .toBuffer();
      if (buf.length < MAX_BYTES) {
        fs.writeFileSync(outPath, buf);
        const meta = await sharp(buf).metadata();
        return { bytes: buf.length, width: meta.width || w, height: meta.height || Math.round((w * 2) / 3) };
      }
    }
  }
  throw new Error(`Could not compress image under ${MAX_BYTES} bytes`);
}

function pickUniqueVisual(item, index, usedHashes) {
  const angle = ANGLES[index % ANGLES.length];
  const light = LIGHTING[(index * 3 + 1) % LIGHTING.length];
  const setting = SETTINGS[(index * 5 + 2) % SETTINGS.length];
  const palette = PALETTES[(index * 7 + 3) % PALETTES.length];
  const subject = item.uniqueVisualBrief || item.amazonProductFocus || item.title;
  const action = `practical backyard setup featuring ${item.amazonProductFocus || item.primaryKeyword}`;

  let prompt = `${subject}, ${action}, ${setting}, ${light}, ${angle}, color palette of ${palette}`;
  let promptHash = crypto.createHash("sha256").update(prompt).digest("hex").slice(0, 16);

  if (usedHashes.has(promptHash)) {
    prompt = `${prompt} (angle variant ${index})`;
    promptHash = crypto.createHash("sha256").update(prompt).digest("hex").slice(0, 16);
  }
  usedHashes.add(promptHash);
  return { subject, action, setting, lighting: light, palette, cameraAngle: angle, prompt, promptHash };
}

async function fetchWithRetry(slug, prompt, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-rbf-token": TOKEN,
      },
      body: JSON.stringify({ slug, prompt, size: "landscape" }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data?.ok && data?.b64) {
      return data;
    }
    const errText = JSON.stringify(data);
    if (res.status === 429 || res.status >= 500) {
      await new Promise((r) => setTimeout(r, attempt * 2000));
      continue;
    }
    throw new Error(`Image API failed for ${slug} (${res.status}): ${errText}`);
  }
  throw new Error(`Image API exhausted retries for ${slug}`);
}

async function main() {
  const args = process.argv.slice(2);
  const slugArg = args.find((a) => a.startsWith("--slugs="))?.split("=")[1]
    || (args.includes("--slugs") ? args[args.indexOf("--slugs") + 1] : null);
  const concArg = args.find((a) => a.startsWith("--concurrency="))?.split("=")[1];
  const concurrency = Math.max(1, Math.min(8, Number(concArg || 5)));
  const targetSlugs = slugArg ? new Set(slugArg.split(",").map((s) => s.trim()).filter(Boolean)) : null;

  const plan = loadSeoPlan();
  const used = loadUsedPrompts();
  const usedBySlug = new Map(used.map((u) => [u.slug, u]));
  const usedHashes = new Set(used.map((u) => u.promptHash));

  const candidates = plan.filter((item) => {
    if (targetSlugs && !targetSlugs.has(item.slug)) return false;
    if (item.type !== "transactional" || item.requiresImage !== true) return false;
    return true;
  });

  let generated = 0;
  let skippedExisting = 0;
  let cursor = 0;

  async function worker() {
    while (true) {
      const idx = cursor++;
      if (idx >= candidates.length) break;
      const item = candidates[idx];
      const outPath = path.join(OUT_DIR, `${item.slug}.webp`);

      if (fs.existsSync(outPath) && fs.statSync(outPath).size < MAX_BYTES && fs.statSync(outPath).size > 1500) {
        skippedExisting++;
        continue;
      }

      const visual = pickUniqueVisual(item, used.length + idx, usedHashes);
      const data = await fetchWithRetry(item.slug, visual.prompt);
      const rawBuf = Buffer.from(data.b64, "base64");
      const { bytes, width, height } = await compressUnder100KB(rawBuf, outPath);

      const articlePath = path.join(ROOT, "src", "content", "articles", `${item.slug}.json`);
      if (fs.existsSync(articlePath)) {
        const doc = JSON.parse(fs.readFileSync(articlePath, "utf8"));
        doc.imagePath = `/images/articles/${item.slug}.webp`;
        doc.imageWidth = width;
        doc.imageHeight = height;
        if (!doc.imageAlt) {
          doc.imageAlt = `${item.title} in a US backyard raised garden bed`;
        }
        fs.writeFileSync(articlePath, JSON.stringify(doc, null, 2), "utf8");
      }

      if (!usedBySlug.has(item.slug)) {
        const record = {
          slug: item.slug,
          subject: visual.subject,
          action: visual.action,
          setting: visual.setting,
          lighting: visual.lighting,
          palette: visual.palette,
          cameraAngle: visual.cameraAngle,
          promptHash: visual.promptHash,
          bytes,
          createdAt: new Date().toISOString(),
        };
        used.push(record);
        usedBySlug.set(item.slug, record);
      }

      generated++;
      console.log(`[OK] ${item.slug}.webp -> ${(bytes / 1024).toFixed(1)} KB (${width}x${height})`);
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  saveUsedPrompts(used);
  console.log(`Images done. Generated: ${generated}, Skipped existing: ${skippedExisting}`);
}

main().catch((err) => {
  console.error("ERROR:", err.message || err);
  process.exit(1);
});
