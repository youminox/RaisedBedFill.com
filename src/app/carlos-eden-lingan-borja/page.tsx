import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { OWNER_INFO, SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_NAME}`,
  description: `Official ownership statement, publishing governance, business background, and direct contact for CARLOS EDEN LINGAN BORJA (Charlie Lingan), founder of ${SITE_NAME}.`,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "profile",
    url: PAGE_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_NAME}`,
    description: `Meet CARLOS EDEN LINGAN BORJA (Charlie Lingan), legal owner and editorial director of ${SITE_NAME}.`,
    siteName: SITE_NAME,
    locale: "en_US",
  },
};

const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${PAGE_URL}#profilepage`,
  url: PAGE_URL,
  name: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_NAME}`,
  inLanguage: "en-US",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  mainEntity: {
    "@type": "Person",
    "@id": `${PAGE_URL}#person`,
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Founder, Legal Owner & Editorial Director",
    worksFor: { "@id": `${SITE_URL}/#org` },
  },
};

export default function OwnerProfilePage() {
  return (
    <div className="bg-white pb-20 pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />

      <div className="wrap">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Carlos Eden Lingan Borja" },
          ]}
        />

        {/* Hero Band (Variant 2: Dark forest header banner + split editorial body) */}
        <section className="relative overflow-hidden rounded-3xl bg-[#0b1711] px-6 py-10 text-white sm:px-10 sm:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#7cc643]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#1d6b42]/30 blur-3xl"
          />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#7cc643]/35 bg-[#7cc643]/10 px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#a7e46c]">
                <span className="h-2 w-2 rounded-full bg-[#7cc643]" />
                Official Publisher &amp; Ownership Disclosure
              </span>
              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
                Carlos Eden Lingan Borja (Charlie Lingan) — Owner of RaisedBedFill.com
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
                Full transparency about who builds, funds, and oversees the raised garden bed soil calculators, galvanized steel and Western red cedar material reviews, and bulk soil cost comparisons published across RaisedBedFill.com.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
                <p className="font-display text-xs font-bold uppercase tracking-wider text-[#7cc643]">
                  Verified Site Ownership
                </p>
                <dl className="mt-3 space-y-2.5 text-sm">
                  <div className="flex flex-col border-b border-white/10 pb-2">
                    <dt className="text-xs text-white/55">Legal Owner</dt>
                    <dd className="font-semibold text-white">{OWNER_INFO.name}</dd>
                  </div>
                  <div className="flex flex-col border-b border-white/10 pb-2">
                    <dt className="text-xs text-white/55">Public Alias</dt>
                    <dd className="font-semibold text-white">Charlie Lingan</dd>
                  </div>
                  <div className="flex flex-col border-b border-white/10 pb-2">
                    <dt className="text-xs text-white/55">Role on RaisedBedFill.com</dt>
                    <dd className="text-white/90">Founder, Legal Owner &amp; Editorial Director</dd>
                  </div>
                  <div className="flex flex-col">
                    <dt className="text-xs text-white/55">Official Contact</dt>
                    <dd>
                      <a
                        href="mailto:info@charlielingan.com"
                        className="font-semibold text-[#a7e46c] underline decoration-[#7cc643]/50 underline-offset-2 hover:text-white"
                      >
                        info@charlielingan.com
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Main 2-Column Editorial Layout (Variant 2) */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Primary Narrative Column */}
          <div className="space-y-8 lg:col-span-8">
            {/* Section 1: Purpose tailored to RaisedBedFill.com */}
            <section className="rounded-3xl border border-[#dbe5dc] bg-[#f7f5ef] p-6 sm:p-8">
              <span className="eyebrow">Gardening Math &amp; Gear Research</span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#112119]">
                Why RaisedBedFill.com Was Built for Accurate Raised Bed Volume &amp; Material Planning
              </h2>
              <p className="mt-4 leading-relaxed text-[#26362e]">
                Backyard gardeners routinely underestimate how much compost, topsoil, and aeration mix it takes to fill a deep raised garden bed—and end up making extra trips to the nursery or overpaying for individual 1.5-cubic-foot bags when a single bulk yard delivery would have cost half as much. RaisedBedFill.com was created to replace guesswork with transparent interior-dimension volume math, bag-versus-bulk cost comparisons, and straightforward soil mix ratios.
              </p>
              <p className="mt-4 leading-relaxed text-[#26362e]">
                Beyond fill calculations, our guides examine galvanized steel, Western red cedar, composite, and elevated planter beds alongside drip irrigation kits, pest netting, soil-moving carts, and trellises. Every comparison table and specification breakdown focuses on real durability, soil depth compatibility, and honest trade-offs so growers can pick dependable equipment that saves both time and budget across multiple growing seasons.
              </p>
            </section>

            {/* Section 2: Identity & E-E-A-T / AdSense / Amazon Compliance */}
            <section className="rounded-3xl border border-[#dbe5dc] bg-white p-6 sm:p-8">
              <span className="eyebrow">Ownership &amp; Accountability</span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#112119]">
                Official Ownership &amp; Publishing Standards Behind RaisedBedFill.com
              </h2>
              <p className="mt-4 leading-relaxed text-[#26362e]">
                RaisedBedFill.com is independently owned and operated by{" "}
                <strong>CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan</strong>, who serves as the founder, legal owner, and editorial director responsible for the calculators, product comparisons, and site policies. Publishing a dedicated owner profile ensures that every reader, advertiser, and search partner can immediately verify the individual accountable for the content.
              </p>
              <p className="mt-4 leading-relaxed text-[#26362e]">
                This transparency directly aligns with <strong>Google AdSense</strong> publisher policies, the{" "}
                <strong>Amazon Associates Operating Agreement</strong>, and Google{" "}
                <strong>E-E-A-T</strong> (Experience, Expertise, Authoritativeness, and Trustworthiness) guidelines. Monetization through display advertising and Amazon referral links never dictates which galvanized bed, cedar kit, or soil amendment earns a top recommendation on RaisedBedFill.com.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/affiliate-disclosure/"
                  className="inline-flex items-center rounded-full border border-[#dbe5dc] bg-[#eef5ef] px-4 py-2 font-display text-xs font-bold text-[#145232] transition-colors hover:border-[#1d6b42] hover:bg-[#1d6b42] hover:text-white"
                >
                  Amazon Affiliate Disclosure
                </Link>
                <Link
                  href="/legal-notice/"
                  className="inline-flex items-center rounded-full border border-[#dbe5dc] bg-[#eef5ef] px-4 py-2 font-display text-xs font-bold text-[#145232] transition-colors hover:border-[#1d6b42] hover:bg-[#1d6b42] hover:text-white"
                >
                  Legal Notice
                </Link>
                <Link
                  href="/privacy-policy/"
                  className="inline-flex items-center rounded-full border border-[#dbe5dc] bg-[#eef5ef] px-4 py-2 font-display text-xs font-bold text-[#145232] transition-colors hover:border-[#1d6b42] hover:bg-[#1d6b42] hover:text-white"
                >
                  Privacy Policy
                </Link>
              </div>
            </section>

            {/* Section 3: Personal Website Reference (SINGLE dofollow external link) */}
            <section className="rounded-3xl border border-[#dbe5dc] bg-[#eef5ef] p-6 sm:p-8">
              <span className="eyebrow">Founder Portal</span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#112119]">
                Charlie Lingan&apos;s Broader Publishing Work Beyond RaisedBedFill.com
              </h2>
              <p className="mt-4 leading-relaxed text-[#26362e]">
                RaisedBedFill.com is one part of a broader portfolio of utility calculators, consumer research portals, and independent editorial publications managed under a unified commitment to clear methodology and reader-first documentation. Gardeners, partners, or reviewers who wish to inspect the founder&apos;s wider digital background and ongoing publishing projects can{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-semibold text-[#145232] underline decoration-[#1d6b42] decoration-2 underline-offset-4 transition-colors hover:text-[#b85327]"
                >
                  learn more about Charlie Lingan
                </a>{" "}
                directly on his official personal website.
              </p>
            </section>
          </div>

          {/* Right Sidebar: Business Trajectory Card & Direct Contact */}
          <aside className="space-y-6 lg:col-span-4">
            {/* Business Trajectory Credential Card */}
            <section className="rounded-3xl border border-[#dbe5dc] bg-white p-6 shadow-sm">
              <span className="eyebrow">Business Trajectory</span>
              <h2 className="mt-2 font-display text-xl font-bold text-[#112119]">
                Digital Ventures &amp; Brand Experience Supporting RaisedBedFill.com
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#52635a]">
                As a digital entrepreneur and builder of established brands, Charlie Lingan brings operational rigor, product-evaluation discipline, and structured web architecture to RaisedBedFill.com. His commercial background spans several recognized business initiatives:
              </p>

              <ul className="mt-5 space-y-3">
                <li className="rounded-2xl border border-[#dbe5dc] bg-[#f7f5ef] p-4">
                  <p className="font-display text-sm font-bold text-[#112119]">You Minox</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#52635a]">
                    Digital commerce and specialized brand-building experience centered on clear customer education and measurable online growth.
                  </p>
                </li>
                <li className="rounded-2xl border border-[#dbe5dc] bg-[#f7f5ef] p-4">
                  <p className="font-display text-sm font-bold text-[#112119]">Venzzio</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#52635a]">
                    Product positioning and direct-to-consumer digital operations focused on trustworthy merchandising and user experience.
                  </p>
                </li>
                <li className="rounded-2xl border border-[#dbe5dc] bg-[#f7f5ef] p-4">
                  <p className="font-display text-sm font-bold text-[#112119]">Proflimsa</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#52635a]">
                    Established operational and commercial management track record emphasizing reliability, specification accuracy, and long-term client trust.
                  </p>
                </li>
              </ul>
            </section>

            {/* Direct Contact Card */}
            <section className="rounded-3xl border border-[#1d6b42]/25 bg-gradient-to-br from-[#145232] to-[#0b1711] p-6 text-white">
              <span className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-[#7cc643]">
                <span className="h-2 w-2 rounded-full bg-[#7cc643]" />
                Direct Communication
              </span>
              <h2 className="mt-2 font-display text-xl font-bold text-white">
                Direct Publisher Contact for RaisedBedFill.com Inquiries &amp; Corrections
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Have a question about our raised bed soil formulas, noticed a changed planter dimension, or want to discuss an editorial correction or commercial inquiry? Reach Carlos Eden Lingan Borja directly by email:
              </p>

              <a
                href="mailto:info@charlielingan.com"
                className="btn btn-lime mt-5 w-full text-sm"
              >
                info@charlielingan.com
              </a>

              <p className="mt-4 text-xs text-white/60">
                Location: {OWNER_INFO.location} · Responses cover editorial feedback, calculator accuracy checks, and official publisher matters.
              </p>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
