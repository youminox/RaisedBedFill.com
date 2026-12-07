import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";
import { OWNER_INFO, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Amazon Affiliate Disclosure | ${SITE_NAME}`,
  description: `Official Amazon Associates and advertising disclosure for ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <LegalPageLayout title="Amazon Affiliate Disclosure" eyebrow="FTC & Associates Compliance">
      <p>
        <strong>{SITE_NAME}</strong> is owned and operated by <strong>{OWNER_INFO.name}</strong>, domiciled in{" "}
        <strong>{OWNER_INFO.location}</strong> (contact:{" "}
        <a href={`mailto:${OWNER_INFO.email}`}>{OWNER_INFO.email}</a>).
      </p>
      <h2>Amazon Associates Program Statement</h2>
      <p>
        As an Amazon Associate, <strong>{SITE_NAME}</strong> earns from qualifying purchases. When you click on product links to Amazon.com or Amazon.es from our soil volume calculator, product comparison tables, or gardening guides and make a purchase, we may receive a small affiliate commission at zero additional cost to you.
      </p>
      <h2>Editorial Independence &amp; Advertising</h2>
      <p>
        Our soil calculations, product comparisons, and gear recommendations are written independently to help US raised-bed gardeners choose accurate quantities and reliable supplies. {SITE_NAME} also displays third-party advertisements served by Google AdSense to help keep our calculator and educational guides free.
      </p>
    </LegalPageLayout>
  );
}
