import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";
import { OWNER_INFO, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms of Service | ${SITE_NAME}`,
  description: `Terms of Service for using the calculator and guides on ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <LegalPageLayout title="Terms of Service" eyebrow="Usage Terms">
      <p>
        By accessing <strong>{SITE_NAME}</strong> ({SITE_URL}), operated by{" "}
        <strong>{OWNER_INFO.name}</strong>, domiciled in <strong>{OWNER_INFO.location}</strong> (
        <a href={`mailto:${OWNER_INFO.email}`}>{OWNER_INFO.email}</a>), you agree to these Terms of Service.
      </p>
      <h2>Informational &amp; Estimation Purpose</h2>
      <p>
        All soil volume calculations, bag counts, bulk yard estimates, and gardening guides are provided for general planning purposes. Actual soil quantities may vary due to moisture content, bag compaction, uneven ground, or supplier rounding. Always confirm bulk yard pricing and delivery minimums directly with your local landscape supplier.
      </p>
      <h2>External Retailers</h2>
      <p>
        Product prices, availability, and specifications on Amazon.com or Amazon.es are subject to change without notice. Purchases made through outbound links are governed by the retailer&apos;s own terms and return policies.
      </p>
    </LegalPageLayout>
  );
}
