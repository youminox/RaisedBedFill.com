import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllArticleSlugs, getArticleBySlug } from "@/lib/articles";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import InformationalArticleView from "@/components/article/InformationalArticleView";
import TransactionalArticleView from "@/components/article/TransactionalArticleView";

export const dynamicParams = true;

export function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const canonical = `${SITE_URL}/${article.slug}/`;
  const hasImage = article.type === "transactional" && Boolean(article.imagePath);

  return {
    title: `${article.title} | ${SITE_NAME}`,
    description: article.metaDescription,
    alternates: { canonical },
    openGraph: {
      type: "article",
      locale: "en_US",
      siteName: SITE_NAME,
      title: article.title,
      description: article.metaDescription,
      url: canonical,
      ...(hasImage && article.imagePath
        ? {
            images: [
              {
                url: `${SITE_URL}${article.imagePath}`,
                width: article.imageWidth || 960,
                height: article.imageHeight || 640,
                alt: article.imageAlt || article.title,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  if (article.type === "transactional") {
    return <TransactionalArticleView article={article} />;
  }

  return <InformationalArticleView article={article} />;
}
