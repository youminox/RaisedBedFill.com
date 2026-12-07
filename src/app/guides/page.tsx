import type { Metadata } from "next";
import Link from "next/link";
import { CLUSTERS, SITE_NAME, SITE_URL } from "@/lib/site";
import { getAllArticlesMeta } from "@/lib/articles";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: `All Raised Bed Guides & Gear Reviews | ${SITE_NAME}`,
  description:
    "Browse all raised garden bed soil guides, volume calculators, drip irrigation tutorials, and product comparisons on RaisedBedFill.com.",
  alternates: { canonical: `${SITE_URL}/guides/` },
};

export default function GuidesIndexPage() {
  const all = getAllArticlesMeta();

  return (
    <div className="bg-white pb-16 pt-8">
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "All Guides" }]} />

        <header className="mb-8 rounded-3xl border border-[#dbe5dc] bg-[#f7f5ef] p-7">
          <span className="eyebrow">Content Directory</span>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#112119]">
            All Guides &amp; Product Reviews ({all.length})
          </h1>
          <p className="mt-2 text-sm text-[#52635a]">
            Organized by topic cluster for US raised garden bed owners.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {Object.values(CLUSTERS).map((c) => (
              <Link
                key={c.id}
                href={`/category/${c.id}/`}
                className="rounded-full border border-[#dbe5dc] bg-white px-3.5 py-1.5 text-xs font-bold text-[#145232] hover:border-[#1d6b42]"
              >
                {c.shortName}
              </Link>
            ))}
          </div>
        </header>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {all.slice(0, 150).map((art) => (
            <Link
              key={art.slug}
              href={`/${art.slug}/`}
              className="rounded-2xl border border-[#dbe5dc] bg-white p-4 transition hover:border-[#1d6b42]"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#1d6b42]">
                {CLUSTERS[art.cluster]?.shortName || art.cluster} ·{" "}
                {art.type === "transactional" ? "Review" : "Guide"}
              </span>
              <h2 className="mt-1 font-display text-base font-bold text-[#112119]">{art.title}</h2>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
