"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { ArticleDocument } from "@/lib/articles";
import { CLUSTERS, OWNER_INFO, SITE_NAME, SITE_URL } from "@/lib/site";
import {
  type AmazonStoreRegion,
  buildAmazonSearchUrl,
  detectUserAmazonRegion,
  getProductsByCluster,
} from "@/lib/amazon";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import AdBanner from "@/components/AdBanner";

/**
 * Transactional Article Template:
 * - Above-the-fold quick comparison table
 * - Realistic .webp hero photo (< 100 KB) with explicit width/height and natural alt
 * - 4-6 detailed product reviews with specs, best-for, pros/cons & Amazon CTA buttons
 * - Buyer's guide & 3 buying FAQs
 */
export default function TransactionalArticleView({ article }: { article: ArticleDocument }) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const clusterMeta = CLUSTERS[article.cluster] ?? CLUSTERS["raised-garden-beds"];
  const clusterProducts = getProductsByCluster(article.cluster);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    mainEntityOfPage: canonicalUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: "en-US",
    ...(article.imagePath ? { image: [`${SITE_URL}${article.imagePath}`] } : {}),
    author: { "@type": "Person", name: OWNER_INFO.name },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };

  const itemListLd =
    article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((prod, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": "Product",
              name: prod.name,
              brand: { "@type": "Brand", name: prod.brand },
              description: prod.summary,
            },
          })),
        }
      : null;

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <ReadingProgress />
      <JsonLd data={articleLd} />
      {itemListLd && <JsonLd data={itemListLd} />}
      <JsonLd data={faqLd} />

      <article className="bg-white pb-16 pt-8">
        <div className="wrap max-w-5xl">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: clusterMeta.shortName, href: `/category/${clusterMeta.id}/` },
              { label: article.title },
            ]}
          />

          {/* Header + Hero Image */}
          <header className="grid gap-6 rounded-3xl border border-[#dbe5dc] bg-gradient-to-br from-[#f7f5ef] via-white to-[#eef5ef] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#145232]">
                <span className="rounded-full bg-[#1d6b42]/10 px-3 py-1">{clusterMeta.badge}</span>
                <span className="text-[#52635a]">·</span>
                <span className="text-[#b85327]">Buyer&apos;s Guide &amp; Reviews</span>
              </div>
              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#112119] sm:text-4xl">
                {article.title}
              </h1>
              <p className="mt-3 text-base text-[#52635a]">{article.metaDescription}</p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#52635a]">
                <span>Updated {article.updatedAt}</span>
                <span>·</span>
                <span>Store: <strong className="text-[#145232]">{storeName}</strong></span>
                <span>·</span>
                <Link href="/affiliate-disclosure/" className="underline hover:text-[#112119]">
                  Affiliate Disclosure
                </Link>
              </div>
            </div>

            {article.imagePath && (
              <div className="overflow-hidden rounded-2xl border border-[#dbe5dc] bg-[#eef5ef] lg:col-span-5">
                <img
                  src={article.imagePath}
                  alt={article.imageAlt || article.title}
                  width={article.imageWidth || 960}
                  height={article.imageHeight || 640}
                  className="h-auto w-full object-cover"
                  loading="eager"
                />
              </div>
            )}
          </header>

          {/* Above-the-fold Quick Comparison Table */}
          {article.quickComparisonTable && (
            <section className="my-8 rounded-3xl border border-[#dbe5dc] bg-white p-5 shadow-xs sm:p-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-display text-xl font-extrabold text-[#112119]">
                  Quick Comparison Overview
                </h2>
                <Link href="/#calculator" className="text-xs font-bold text-[#1d6b42] hover:underline">
                  Calculate Bed Soil →
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#dbe5dc] bg-[#eef5ef]">
                      {article.quickComparisonTable.headers.map((h, i) => (
                        <th key={i} className="px-3.5 py-2.5 font-display font-bold text-[#112119]">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {article.quickComparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="border-b border-[#dbe5dc] last:border-0">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-3.5 py-2.5 text-[#26362e]">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <AdBanner className="my-6 min-h-[90px]" />

          {/* Detailed Product Reviews */}
          {article.products && article.products.length > 0 && (
            <section className="my-8 space-y-6">
              <h2 className="font-display text-2xl font-extrabold text-[#112119]">
                Top Picks &amp; Detailed Reviews
              </h2>
              {article.products.map((prod, idx) => {
                const amazonUrl = buildAmazonSearchUrl(prod.amazonQueryUS, prod.amazonQueryES, region);
                return (
                  <div
                    key={idx}
                    className="rounded-3xl border border-[#dbe5dc] bg-white p-6 shadow-xs transition hover:border-[#1d6b42]/40"
                  >
                    <div className="flex flex-col gap-4 border-b border-[#dbe5dc] pb-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-[#1d6b42] px-3 py-0.5 text-xs font-bold text-white">
                            #{idx + 1} · {prod.badge}
                          </span>
                          <span className="text-xs font-semibold text-[#52635a]">{prod.brand}</span>
                          {prod.rating && (
                            <span className="text-xs font-bold text-[#b85327]">★ {prod.rating}</span>
                          )}
                        </div>
                        <h3 className="mt-2 font-display text-xl font-extrabold text-[#112119]">
                          {prod.name}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-[#145232]">
                          Best for: {prod.bestFor}
                        </p>
                      </div>
                      <a
                        href={amazonUrl}
                        target="_blank"
                        rel="noopener noreferrer sponsored nofollow"
                        className="btn btn-primary shine shrink-0 !px-5 !py-2.5 text-sm"
                      >
                        Check Price on {storeName}
                      </a>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#26362e] sm:text-base">
                      {prod.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {prod.specs.map((spec, sIdx) => (
                        <span
                          key={sIdx}
                          className="rounded-lg border border-[#dbe5dc] bg-[#f7f5ef] px-2.5 py-1 text-xs font-medium text-[#112119]"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl bg-[#eef5ef]/70 p-4">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[#145232]">
                          Pros
                        </p>
                        <ul className="mt-2 space-y-1.5 text-xs text-[#26362e] sm:text-sm">
                          {prod.pros.map((pro, pIdx) => (
                            <li key={pIdx} className="flex items-start gap-1.5">
                              <span className="font-bold text-[#1d6b42]">+</span>
                              <span>{pro}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-2xl bg-[#f7f5ef] p-4">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[#b85327]">
                          Cons
                        </p>
                        <ul className="mt-2 space-y-1.5 text-xs text-[#26362e] sm:text-sm">
                          {prod.cons.map((con, cIdx) => (
                            <li key={cIdx} className="flex items-start gap-1.5">
                              <span className="font-bold text-[#b85327]">−</span>
                              <span>{con}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </section>
          )}

          {/* Additional Analytical Sections */}
          {article.sections && article.sections.length > 0 && (
            <div className="prose-rbf my-8">
              {article.sections.map((section, idx) => (
                <section key={idx} className="mb-7">
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul>
                      {section.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          )}

          {/* Buyer's Guide */}
          {article.buyersGuide && (
            <section className="my-8 rounded-3xl border border-[#dbe5dc] bg-[#f7f5ef] p-6 sm:p-8">
              <span className="eyebrow">Buyer&apos;s Guide</span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-[#112119]">
                {article.buyersGuide.heading}
              </h2>
              <div className="prose-rbf mt-4">
                {article.buyersGuide.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                {article.buyersGuide.bullets && (
                  <ul>
                    {article.buyersGuide.bullets.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          )}

          <AmazonAffiliateBox
            variant="showcase"
            sectionTitle={`More ${clusterMeta.shortName} Essentials`}
            sectionSubtitle="Compare top-rated tools and accessories on Amazon."
            products={clusterProducts}
          />

          {/* Buying FAQs */}
          <section className="my-10 rounded-3xl border border-[#dbe5dc] bg-white p-6 sm:p-8">
            <span className="eyebrow">Buying Questions</span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-[#112119]">
              Frequently Asked Questions
            </h2>
            <div className="mt-5 space-y-4">
              {article.faqs.map((faq, idx) => (
                <div key={idx} className="rounded-2xl border border-[#dbe5dc] bg-[#f7f5ef]/60 p-5">
                  <h3 className="font-display text-base font-bold text-[#112119]">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#26362e]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Internal Cluster Links */}
          {article.internalLinks && article.internalLinks.length > 0 && (
            <section className="rounded-2xl border border-[#dbe5dc] bg-[#eef5ef]/70 p-6">
              <h2 className="font-display text-lg font-extrabold text-[#112119]">
                Related Soil &amp; Bed Guides
              </h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {article.internalLinks.map((lnk) => (
                  <li key={lnk.slug}>
                    <Link
                      href={`/${lnk.slug}/`}
                      className="block rounded-xl border border-[#dbe5dc] bg-white px-4 py-3 text-sm font-semibold text-[#145232] transition hover:border-[#1d6b42] hover:bg-[#eef5ef]"
                    >
                      {lnk.anchorText} →
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
