import fs from "node:fs";
import path from "node:path";

export type ArticleType = "informational" | "transactional";

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface TransactionalProductItem {
  name: string;
  brand: string;
  badge: string;
  bestFor: string;
  specs: string[];
  summary: string;
  pros: string[];
  cons: string[];
  amazonQueryUS: string;
  amazonQueryES: string;
  rating?: string;
}

export interface ArticleInternalLink {
  slug: string;
  title: string;
  anchorText: string;
}

export interface ArticleDocument {
  id: string;
  slug: string;
  type: ArticleType;
  cluster: string;
  primaryKeyword: string;
  title: string;
  metaDescription: string;
  publishedAt: string;
  updatedAt: string;
  wordCount: number;
  directAnswer?: string;
  imagePath?: string | null;
  imageAlt?: string | null;
  imageWidth?: number;
  imageHeight?: number;
  targetTransactionalSlug?: string;
  amazonProductFocus: string;
  quickComparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  products?: TransactionalProductItem[];
  sections: ArticleSection[];
  buyersGuide?: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  };
  faqs: ArticleFaq[];
  internalLinks: ArticleInternalLink[];
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

export function getAllArticleSlugs(): string[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""))
    .sort();
}

export function getArticleBySlug(slug: string): ArticleDocument | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    const raw = fs.readFileSync(filePath, "utf8");
    return JSON.parse(raw) as ArticleDocument;
  } catch {
    return null;
  }
}

export function getAllArticlesMeta(): Array<
  Pick<
    ArticleDocument,
    "id" | "slug" | "type" | "cluster" | "title" | "metaDescription" | "primaryKeyword" | "updatedAt" | "imagePath" | "wordCount"
  >
> {
  const slugs = getAllArticleSlugs();
  const list: Array<
    Pick<
      ArticleDocument,
      "id" | "slug" | "type" | "cluster" | "title" | "metaDescription" | "primaryKeyword" | "updatedAt" | "imagePath" | "wordCount"
    >
  > = [];

  for (const slug of slugs) {
    const doc = getArticleBySlug(slug);
    if (!doc) continue;
    list.push({
      id: doc.id,
      slug: doc.slug,
      type: doc.type,
      cluster: doc.cluster,
      title: doc.title,
      metaDescription: doc.metaDescription,
      primaryKeyword: doc.primaryKeyword,
      updatedAt: doc.updatedAt,
      imagePath: doc.type === "transactional" ? doc.imagePath ?? null : null,
      wordCount: doc.wordCount,
    });
  }
  return list;
}
