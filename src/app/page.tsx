import Link from "next/link";
import { CLUSTERS, SITE_NAME, SITE_URL } from "@/lib/site";
import { getAllArticlesMeta } from "@/lib/articles";
import { CATALOG } from "@/lib/amazon";
import RaisedBedCalculator from "@/components/calculator/RaisedBedCalculator";
import SplitHeading from "@/components/SplitHeading";
import ClientEffects from "@/components/ClientEffects";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import AdBanner from "@/components/AdBanner";
import { JsonLd } from "@/components/Breadcrumbs";

export default function HomePage() {
  const allMeta = getAllArticlesMeta();
  const transactionalPool = allMeta.filter((a) => a.type === "transactional" && a.imagePath);
  const featuredTransactional: typeof transactionalPool = [];
  const seenClusters = new Set<string>();

  for (const art of transactionalPool) {
    if (!seenClusters.has(art.cluster)) {
      seenClusters.add(art.cluster);
      featuredTransactional.push(art);
    }
    if (featuredTransactional.length >= 7) break;
  }
  for (const art of transactionalPool) {
    if (featuredTransactional.length >= 9) break;
    if (!featuredTransactional.some((x) => x.slug === art.slug)) {
      featuredTransactional.push(art);
    }
  }

  const articles = allMeta.filter((a) => a.type === "informational").slice(0, 9);

  const webAppLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "RaisedBedFill.com Soil Volume & Cost Calculator",
    url: `${SITE_URL}/#calculator`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "All",
    description:
      "Calculate exact cubic feet, cubic yards, soil bag counts, and bagged vs. bulk delivery cost using interior raised garden bed dimensions.",
  };

  return (
    <>
      <JsonLd data={webAppLd} />
      <ClientEffects stickyCalculatorBar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#eef5ef] via-[#f7f5ef] to-white pb-12 pt-12 sm:pt-16">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">US Raised Garden Bed Soil Planner</span>
            <SplitHeading
              as="h1"
              text="Know Exactly How Much Soil to Buy for Your"
              accent={{ text: "Raised Bed", className: "text-[#1d6b42]" }}
              className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#112119] sm:text-5xl lg:text-[3.4rem]"
            />
            <p className="mt-4 text-base leading-relaxed text-[#52635a] sm:text-lg">
              Use your bed&apos;s <strong>interior measurements</strong> and fill depth to calculate cubic feet, cubic yards, exact bag counts by bag size, and whether bagged soil or bulk yard delivery saves more money.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a href="#calculator" data-magnetic className="btn btn-primary shine">
                Calculate Soil Volume
              </a>
              <Link href="/guides/" data-magnetic className="btn btn-ghost">
                Browse Gardening Guides
              </Link>
            </div>
          </div>

          {/* KEY STATS BAR */}
          <div
            data-reveal
            className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3 rounded-2xl border border-[#dbe5dc] bg-white/90 p-4 shadow-xs sm:grid-cols-4 sm:gap-6 sm:p-5"
          >
            <div className="text-center">
              <p className="font-display text-2xl font-extrabold text-[#1d6b42]">27 cu ft</p>
              <p className="text-xs font-medium text-[#52635a]">Equals 1 Cubic Yard</p>
            </div>
            <div className="text-center">
              <p className="font-display text-2xl font-extrabold text-[#112119]">+10–15%</p>
              <p className="text-xs font-medium text-[#52635a]">First-Season Settling</p>
            </div>
            <div className="text-center">
              <p className="font-display text-2xl font-extrabold text-[#b85327]">~1.5 cu yd</p>
              <p className="text-xs font-medium text-[#52635a]">Bulk Break-Even Point</p>
            </div>
            <div className="text-center">
              <p className="font-display text-2xl font-extrabold text-[#1d6b42]">100% US</p>
              <p className="text-xs font-medium text-[#52635a]">Bag Sizes &amp; Pricing</p>
            </div>
          </div>

          {/* FLAGSHIP CALCULATOR */}
          <div className="mt-10" data-reveal>
            <RaisedBedCalculator />
          </div>
        </div>
      </section>

      <div className="wrap my-4">
        <AdBanner />
      </div>

      {/* FEATURED TRANSACTIONAL REVIEWS WITH PHOTOS */}
      {featuredTransactional.length > 0 && (
        <section className="bg-white py-14">
          <div className="wrap">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between" data-reveal>
              <div>
                <span className="eyebrow">Tested &amp; Compared</span>
                <h2 className="mt-1 font-display text-3xl font-extrabold text-[#112119]">
                  Featured Raised Bed &amp; Gear Reviews
                </h2>
                <p className="mt-1 text-sm text-[#52635a]">
                  Side-by-side comparisons of metal &amp; cedar beds, soil blends, drip kits, netting, and soil-moving carts.
                </p>
              </div>
              <Link href="/guides/" className="text-sm font-bold text-[#1d6b42] hover:underline">
                View All 1,200 Reviews →
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredTransactional.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  data-reveal
                  className="spot group flex flex-col overflow-hidden rounded-3xl border border-[#dbe5dc] bg-white shadow-xs transition hover:border-[#1d6b42] hover:shadow-md"
                >
                  {art.imagePath && (
                    <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#eef5ef]">
                      <img
                        src={art.imagePath}
                        alt={art.title}
                        width={960}
                        height={640}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#b85327]">
                        {CLUSTERS[art.cluster]?.shortName || art.cluster} · Buyer&apos;s Guide
                      </span>
                      <h3 className="mt-1.5 font-display text-lg font-extrabold leading-snug text-[#112119] group-hover:text-[#1d6b42]">
                        {art.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#52635a]">
                        {art.metaDescription}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center text-xs font-bold text-[#145232]">
                      Read Review &amp; Compare →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* LAYERED FILLING STORY */}
      <section className="bg-[#f7f5ef] py-16">
        <div className="wrap">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <span className="eyebrow">Smart Bed Filling</span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#112119] sm:text-4xl">
              How to Layer Deep Raised Beds Without Overspending
            </h2>
            <p className="mt-3 text-sm text-[#52635a] sm:text-base">
              Filling an 18-inch or 24-inch bed from top to bottom with bagged potting mix can cost hundreds of dollars. Use a structured base to cut soil volume by 30–40%.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                step: "Layer 1 · Base (Bottom 4–8\")",
                title: "Hardware Cloth & Woody Debris",
                body: "Staple 1/2-inch galvanized hardware cloth underneath to block gophers, then add untreated hardwood logs, branches, and cardboard to displace expensive soil volume.",
              },
              {
                step: "Layer 2 · Core (Middle 6–10\")",
                title: "Coarse Compost & Topsoil Blend",
                body: "Use bulk screened topsoil mixed 50/50 with aged leaf or mushroom compost. This structural layer holds moisture and anchors deep tomato and pepper roots.",
              },
              {
                step: "Layer 3 · Top 6\" Planting Zone",
                title: "Aerated Raised Bed Mix",
                body: "Finish the top 6 inches with a light, crumbly blend of compost, coco coir or peat moss, and coarse vermiculite so seeds germinate evenly without crusting.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                data-reveal
                className="spot rounded-3xl border border-[#dbe5dc] bg-white p-6 shadow-xs"
              >
                <span className="inline-block rounded-full bg-[#eef5ef] px-3 py-1 text-xs font-bold text-[#145232]">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-xl font-extrabold text-[#112119]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52635a]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOPIC CLUSTERS */}
      <section className="bg-white py-16">
        <div className="wrap">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between" data-reveal>
            <div>
              <span className="eyebrow">Explore by Topic</span>
              <h2 className="mt-1 font-display text-3xl font-extrabold text-[#112119]">
                Complete Raised Bed Planning Library
              </h2>
            </div>
            <Link href="/guides/" className="text-sm font-bold text-[#1d6b42] hover:underline">
              View All Guides &amp; Reviews →
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Object.values(CLUSTERS).map((cluster) => (
              <Link
                key={cluster.id}
                href={`/category/${cluster.id}/`}
                data-reveal
                className="spot group rounded-2xl border border-[#dbe5dc] bg-[#f7f5ef]/60 p-6 transition hover:border-[#1d6b42] hover:bg-white hover:shadow-md"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-[#1d6b42]">
                  {cluster.badge}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-extrabold text-[#112119] group-hover:text-[#1d6b42]">
                  {cluster.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52635a]">{cluster.description}</p>
                <span className="mt-4 inline-block text-xs font-bold text-[#145232]">
                  Explore {cluster.shortName} →
                </span>
              </Link>
            ))}
          </div>

          <AmazonAffiliateBox
            variant="showcase"
            sectionTitle="Top-Rated Raised Bed Essentials on Amazon"
            sectionSubtitle={`Curated multi-brand picks for ${SITE_NAME} readers across the US.`}
            products={[
              CATALOG.VEGO_17_IN_1,
              CATALOG.RAIN_BIRD_RAISED_BED_KIT,
              CATALOG.GARDEN_HOOPS_INSECT_MESH,
            ]}
          />
        </div>
      </section>

      {/* FEATURED GUIDES */}
      {articles.length > 0 && (
        <section className="border-t border-[#dbe5dc] bg-[#f7f5ef] py-14">
          <div className="wrap">
            <div className="mb-7 flex items-end justify-between">
              <div>
                <span className="eyebrow">Latest Guides &amp; Reviews</span>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-[#112119]">
                  Recently Published Resources
                </h2>
              </div>
              <Link href="/guides/" className="text-sm font-bold text-[#1d6b42] hover:underline">
                Browse All →
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  className="spot flex flex-col justify-between rounded-2xl border border-[#dbe5dc] bg-white p-5 transition hover:border-[#1d6b42] hover:shadow-sm"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#1d6b42]">
                      {CLUSTERS[art.cluster]?.shortName || art.cluster} ·{" "}
                      {art.type === "transactional" ? "Review" : "Guide"}
                    </span>
                    <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[#112119]">
                      {art.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs text-[#52635a]">{art.metaDescription}</p>
                  </div>
                  <span className="mt-4 text-xs font-bold text-[#145232]">Read More →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
