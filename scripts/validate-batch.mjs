#!/usr/bin/env node
/**
 * Validates generated articles in src/content/articles/<slug>.json
 * Usage:
 *   node scripts/validate-batch.mjs --slugs slug1,slug2
 *   node scripts/validate-batch.mjs --all
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");
const MAX_IMAGE_BYTES = 100 * 1024;

function countWordsInArticle(doc) {
  const parts = [];
  if (doc.title) parts.push(doc.title);
  if (doc.metaDescription) parts.push(doc.metaDescription);
  if (doc.directAnswer) parts.push(doc.directAnswer);
  for (const s of doc.sections || []) {
    if (s.heading) parts.push(s.heading);
    for (const p of s.paragraphs || []) parts.push(p);
    for (const b of s.bullets || []) parts.push(b);
    if (s.table) {
      parts.push(...(s.table.headers || []));
      for (const r of s.table.rows || []) parts.push(...r);
    }
  }
  for (const p of doc.products || []) {
    parts.push(p.name, p.bestFor, p.summary);
    parts.push(...(p.specs || []), ...(p.pros || []), ...(p.cons || []));
  }
  if (doc.quickComparisonTable) {
    parts.push(...(doc.quickComparisonTable.headers || []));
    for (const r of doc.quickComparisonTable.rows || []) parts.push(...r);
  }
  if (doc.buyersGuide) {
    parts.push(doc.buyersGuide.heading);
    parts.push(...(doc.buyersGuide.paragraphs || []), ...(doc.buyersGuide.bullets || []));
  }
  for (const f of doc.faqs || []) {
    parts.push(f.question, f.answer);
  }
  const text = parts.filter(Boolean).join(" ").trim();
  return text.split(/\s+/).filter(Boolean).length;
}

const args = process.argv.slice(2);
const checkAll = args.includes("--all");
const slugArg = args.find((a) => a.startsWith("--slugs="))?.split("=")[1]
  || (args.includes("--slugs") ? args[args.indexOf("--slugs") + 1] : null);
const checkImages = !args.includes("--skip-images");

let slugs = [];
if (checkAll) {
  if (fs.existsSync(ARTICLES_DIR)) {
    slugs = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).map((f) => f.replace(/\.json$/, ""));
  }
} else if (slugArg) {
  slugs = slugArg.split(",").map((s) => s.trim()).filter(Boolean);
} else {
  console.error("Usage: node scripts/validate-batch.mjs --slugs a,b | --all");
  process.exit(1);
}

const errors = [];
for (const slug of slugs) {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) {
    errors.push(`${slug}: missing JSON file`);
    continue;
  }
  const doc = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const wc = countWordsInArticle(doc);
  doc.wordCount = wc;
  fs.writeFileSync(filePath, JSON.stringify(doc, null, 2), "utf8");

  if (doc.type === "informational") {
    if (wc < 850) errors.push(`${slug} (informational): wordCount ${wc} < 850`);
    if (doc.imagePath) errors.push(`${slug} (informational): must NOT have imagePath`);
    const hasTable = (doc.sections || []).some((s) => s.table && s.table.rows?.length > 0);
    if (!hasTable) errors.push(`${slug} (informational): missing HTML table`);
  } else if (doc.type === "transactional") {
    if (wc < 1100) errors.push(`${slug} (transactional): wordCount ${wc} < 1100`);
    if (!doc.quickComparisonTable) errors.push(`${slug} (transactional): missing quickComparisonTable`);
    if (!doc.products || doc.products.length < 4) errors.push(`${slug} (transactional): needs >= 4 products`);
    if (checkImages) {
      const imgFile = path.join(IMAGES_DIR, `${slug}.webp`);
      if (!fs.existsSync(imgFile)) {
        errors.push(`${slug} (transactional): missing ${imgFile}`);
      } else {
        const size = fs.statSync(imgFile).size;
        if (size >= MAX_IMAGE_BYTES) {
          errors.push(`${slug} (transactional): image ${size} bytes >= ${MAX_IMAGE_BYTES}`);
        }
      }
    }
  }

  if (!doc.faqs || doc.faqs.length < 3) {
    errors.push(`${slug}: needs at least 3 FAQs`);
  }
}

if (errors.length > 0) {
  console.error(`Batch validation FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 30)) console.error(" -", e);
  process.exit(1);
}

console.log(`Batch validation PASSED for ${slugs.length} article(s).`);
