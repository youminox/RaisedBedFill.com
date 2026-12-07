import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";
import { OWNER_INFO, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Legal Notice | ${SITE_NAME}`,
  description: `Legal ownership and publisher information for ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <LegalPageLayout title="Legal Notice" eyebrow="Publisher Information">
      <h2>Website Owner</h2>
      <ul>
        <li>
          <strong>Website:</strong> {SITE_NAME} ({SITE_URL})
        </li>
        <li>
          <strong>Owner / Publisher:</strong> {OWNER_INFO.name}
        </li>
        <li>
          <strong>Domicile:</strong> {OWNER_INFO.location}
        </li>
        <li>
          <strong>Email:</strong> <a href={`mailto:${OWNER_INFO.email}`}>{OWNER_INFO.email}</a>
        </li>
      </ul>
      <h2>Intellectual Property</h2>
      <p>
        All original calculators, comparison tables, text, and visual assets published on {SITE_NAME} are protected by applicable copyright laws. Brand names and product trademarks referenced in reviews belong to their respective owners.
      </p>
    </LegalPageLayout>
  );
}
