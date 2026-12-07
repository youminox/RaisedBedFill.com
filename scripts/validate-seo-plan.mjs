#!/usr/bin/env node
/**
 * Validates data/seo-plan.json:
 * - Exact counts: 1200 transactional + 100 informational = 1300 total
 * - Zero duplicate slugs, zero duplicate primaryKeywords, zero duplicate titles
 * - Zero informational items with requiresImage=true
 * - Valid targetTransactionalSlug references
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");

function loadPlan() {
  const raw = fs.readFileSync(PLAN_PATH, "utf8").trim();
  if (!raw) return [];
  if (raw.startsWith("[")) return JSON.parse(raw);
  return raw
    .split("\n")
    .filter(Boolean)
    .map((line, i) => {
      try {
        return JSON.parse(line);
      } catch (e) {
        throw new Error(`Invalid JSON on line ${i + 1}: ${e.message}`);
      }
    });
}

const plan = loadPlan();
const errors = [];

const transactional = plan.filter((x) => x.type === "transactional");
const informational = plan.filter((x) => x.type === "informational");

if (transactional.length !== 1200) {
  errors.push(`Expected 1200 transactional items, found ${transactional.length}`);
}
if (informational.length !== 100) {
  errors.push(`Expected 100 informational items, found ${informational.length}`);
}
if (plan.length !== 1300) {
  errors.push(`Expected 1300 total items, found ${plan.length}`);
}

const slugs = new Set();
const keywords = new Set();
const titles = new Set();
const transactionalSlugs = new Set(transactional.map((t) => t.slug));

for (const item of plan) {
  if (!item.slug || !/^[a-z0-9-]+$/.test(item.slug)) {
    errors.push(`Invalid slug: ${item.slug}`);
  }
  if (slugs.has(item.slug)) {
    errors.push(`Duplicate slug: ${item.slug}`);
  }
  slugs.add(item.slug);

  const kw = String(item.primaryKeyword || "").toLowerCase().trim();
  if (!kw) errors.push(`Missing primaryKeyword for ${item.slug}`);
  if (keywords.has(kw)) {
    errors.push(`Duplicate primaryKeyword "${kw}" on ${item.slug}`);
  }
  keywords.add(kw);

  const tt = String(item.title || "").toLowerCase().trim();
  if (!tt) errors.push(`Missing title for ${item.slug}`);
  if (titles.has(tt)) {
    errors.push(`Duplicate title "${tt}" on ${item.slug}`);
  }
  titles.add(tt);

  if (item.type === "informational") {
    if (item.requiresImage !== false) {
      errors.push(`Informational item ${item.slug} has requiresImage !== false`);
    }
    if (item.minWords !== 850) {
      errors.push(`Informational item ${item.slug} minWords must be 850`);
    }
    if (!item.targetTransactionalSlug || !transactionalSlugs.has(item.targetTransactionalSlug)) {
      errors.push(`Informational item ${item.slug} has invalid targetTransactionalSlug: ${item.targetTransactionalSlug}`);
    }
  } else if (item.type === "transactional") {
    if (item.requiresImage !== true) {
      errors.push(`Transactional item ${item.slug} has requiresImage !== true`);
    }
    if (item.minWords !== 1100) {
      errors.push(`Transactional item ${item.slug} minWords must be 1100`);
    }
    if (!item.uniqueVisualBrief) {
      errors.push(`Transactional item ${item.slug} missing uniqueVisualBrief`);
    }
  } else {
    errors.push(`Unknown type "${item.type}" on ${item.slug}`);
  }
}

if (errors.length > 0) {
  console.error(`SEO Plan Validation FAILED with ${errors.length} error(s):`);
  for (const e of errors.slice(0, 30)) console.error(" -", e);
  process.exit(1);
}

console.log(
  `SEO Plan Validated: ${transactional.length} transactional, ${informational.length} informational, ${plan.length} total, 0 duplicates, 0 cannibalization collisions.`
);
