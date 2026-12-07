import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CLUSTERS, SITE_NAME, SITE_URL } from "@/lib/site";
import { getAllArticlesMeta } from "@/lib/articles";
import { getProductsByCluster } from "@/lib/amazon";
import Breadcrumbs from "@/components/Breadcrumbs";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";

export function generateStaticParams() {
  return Object.keys(CLUSTERS).map((cluster) => ({ cluster }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = CLUSTERS[cluster];
  if (!meta) return {};
  const canonical = `${SITE_URL}/category/${meta.id}/`;
  return {
    title: `${meta.name} Guides & Reviews | ${SITE_NAME}`,
    description: meta.description,
    alternates: { canonical },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const meta = CLUSTERS[cluster];
  if (!meta) notFound();

  const items = getAllArticlesMeta().filter((a) => a.cluster === cluster);
  const informational = items.filter((a) => a.type === "informational");
  const transactional = items.filter((a) => a.type === "transactional");
  const products = getProductsByCluster(cluster);

  return (
    <div className="bg-white pb-16 pt-8">
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: meta.name }]} />

        <header className="rounded-3xl border border-[#dbe5dc] bg-gradient-to-br from-[#eef5ef] via-white to-[#f7f5ef] p-7 sm:p-10">
          <span className="eyebrow">{meta.badge}</span>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#112119] sm:text-4xl">
            {meta.name}
          </h1>
          <p className="mt-3 max-w-3xl text-base text-[#52635a]">{meta.description}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-xs font-bold text-[#145232]">
            <span>{informational.length} Practical Guides</span>
            <span>·</span>
            <span>{transactional.length} Product Reviews &amp; Comparisons</span>
          </div>
        </header>

        <AmazonAffiliateBox
          variant="showcase"
          sectionTitle={`Top ${meta.shortName} Picks on Amazon`}
          sectionSubtitle={`Verified gear for ${meta.name.toLowerCase()}.`}
          products={products}
        />

        {informational.length > 0 && (
          <section className="my-10">
            <h2 className="font-display text-2xl font-extrabold text-[#112119]">
              How-To Guides &amp; Volume Calculators
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {informational.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  className="spot rounded-2xl border border-[#dbe5dc] bg-[#f7f5ef]/60 p-5 transition hover:border-[#1d6b42] hover:bg-white"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1d6b42]">
                    Guide · {art.wordCount} words
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#112119]">{art.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-[#52635a]">{art.metaDescription}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {transactional.length > 0 && (
          <section className="my-10">
            <h2 className="font-display text-2xl font-extrabold text-[#112119]">
              Product Reviews &amp; Comparisons ({transactional.length})
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {transactional.slice(0, 60).map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  className="spot rounded-2xl border border-[#dbe5dc] bg-white p-5 transition hover:border-[#1d6b42] hover:shadow-sm"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#b85327]">
                    Buyer&apos;s Review
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-[#112119]">{art.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-[#52635a]">{art.metaDescription}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
