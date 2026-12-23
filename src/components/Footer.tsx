import Link from "next/link";
import { CLUSTERS, SITE_NAME } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-[#dbe5dc] bg-[#0b1711] text-white">
      <div className="wrap py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="font-display text-xl font-extrabold tracking-tight text-white">
              RaisedBed<span className="text-[#7cc643]">Fill</span>.com
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-white/70">
              US-focused raised garden bed soil volume calculator, bagged vs. bulk delivery cost planner, and independent gear reviews.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-white/80">
              This website is owned by{" "}
              <Link
                href="/carlos-eden-lingan-borja/"
                className="font-semibold text-[#7cc643] underline decoration-[#7cc643]/60 underline-offset-2 transition-colors hover:text-white"
              >
                CARLOS EDEN LINGAN BORJA
              </Link>
              .
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#7cc643]">
              Topic Clusters
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-white/75">
              {Object.values(CLUSTERS).slice(0, 4).map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="hover:text-white transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#7cc643]">
              Tools &amp; Gear
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-white/75">
              {Object.values(CLUSTERS).slice(4).map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="hover:text-white transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/guides/" className="hover:text-white transition-colors">
                  All Guides &amp; Reviews
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#7cc643]">
              Legal &amp; Disclosures
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-white/75">
              <li>
                <Link href="/affiliate-disclosure/" className="hover:text-white transition-colors">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal-notice/" className="hover:text-white transition-colors">
                  Legal Notice
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-[11px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <p>
            As an Amazon Associate, {SITE_NAME} earns from qualifying purchases.
          </p>
        </div>
      </div>
    </footer>
  );
}
