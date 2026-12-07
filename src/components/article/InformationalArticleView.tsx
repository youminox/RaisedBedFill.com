import Link from "next/link";
import type { ArticleDocument } from "@/lib/articles";
import { CLUSTERS, OWNER_INFO, SITE_NAME, SITE_URL } from "@/lib/site";
import { getProductsByCluster } from "@/lib/amazon";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import AdBanner from "@/components/AdBanner";

/**
 * Informational Article Template (STRICTLY NO IMAGES, NO empty <img> containers, < 150 KB).
 */
export default function InformationalArticleView({ article }: { article: ArticleDocument }) {
  const clusterMeta = CLUSTERS[article.cluster] ?? CLUSTERS["soil-and-amendments"];
  const clusterProducts = getProductsByCluster(article.cluster);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    mainEntityOfPage: canonicalUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: "en-US",
    author: { "@type": "Person", name: OWNER_INFO.name },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };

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
      <JsonLd data={faqLd} />

      <article className="bg-white pb-16 pt-8">
        <div className="wrap max-w-4xl">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: clusterMeta.shortName, href: `/category/${clusterMeta.id}/` },
              { label: article.title },
            ]}
          />

          {/* Typographic Header (Zero image containers) */}
          <header className="rounded-3xl border border-[#dbe5dc] bg-gradient-to-br from-[#eef5ef] via-white to-[#f7f5ef] p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#145232]">
              <span className="rounded-full bg-[#1d6b42]/10 px-3 py-1">{clusterMeta.badge}</span>
              <span className="text-[#52635a]">·</span>
              <span className="text-[#52635a]">Practical Guide</span>
              <span className="text-[#52635a]">·</span>
              <span className="text-[#52635a]">{article.wordCount.toLocaleString("en-US")} words</span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#112119] sm:text-4xl">
              {article.title}
            </h1>

            <p className="mt-3 text-base text-[#52635a]">{article.metaDescription}</p>

            {/* Direct Answer Box (50-60 words optimized for Featured Snippets / AI Overviews) */}
            {article.directAnswer && (
              <div className="mt-5 rounded-2xl border-l-4 border-[#1d6b42] bg-white p-4 shadow-2xs sm:p-5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#1d6b42]">
                  Quick Answer
                </p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-[#112119] sm:text-base">
                  {article.directAnswer}
                </p>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#dbe5dc] pt-4 text-xs text-[#52635a]">
              <span>
                Updated {article.updatedAt} · Reviewed for US Gardeners
              </span>
              <Link href="/#calculator" className="font-bold text-[#1d6b42] hover:underline">
                Open Soil Volume Calculator →
              </Link>
            </div>
          </header>

          <AdBanner className="my-6 min-h-[90px]" />

          {/* Main Body Sections */}
          <div className="prose-rbf mt-6">
            {article.sections.map((section, idx) => (
              <section key={idx} className="mb-8">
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
                {section.table && (
                  <div className="overflow-x-auto">
                    <table>
                      <thead>
                        <tr>
                          {section.table.headers.map((h, hIdx) => (
                            <th key={hIdx}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {idx === 1 && (
                  <AmazonAffiliateBox
                    variant="inline"
                    sectionTitle="Recommended Supply for This Step"
                    sectionSubtitle="Top-rated gear matched to this guide."
                    products={clusterProducts}
                  />
                )}
              </section>
            ))}
          </div>

          <AmazonAffiliateBox
            variant="showcase"
            sectionTitle={`Recommended ${clusterMeta.shortName} Gear`}
            sectionSubtitle={`Reliable options on Amazon for ${article.amazonProductFocus}.`}
            products={clusterProducts}
          />

          {/* FAQs */}
          <section className="my-10 rounded-3xl border border-[#dbe5dc] bg-[#f7f5ef] p-6 sm:p-8">
            <span className="eyebrow">Frequently Asked Questions</span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-[#112119]">
              Common Questions
            </h2>
            <div className="mt-5 space-y-4">
              {article.faqs.map((faq, idx) => (
                <div key={idx} className="rounded-2xl border border-[#dbe5dc] bg-white p-5">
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
                Next Steps &amp; Related Guides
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
