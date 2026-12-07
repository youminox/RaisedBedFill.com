import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";
import { OWNER_INFO, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact | ${SITE_NAME}`,
  description: `Contact the publisher of ${SITE_NAME} for feedback, corrections, or inquiries.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <LegalPageLayout title="Contact Us" eyebrow="Get in Touch">
      <p>
        Have a question about our raised bed soil calculator, spotted a product specification update, or need to reach the publisher of <strong>{SITE_NAME}</strong>?
      </p>
      <ul>
        <li>
          <strong>Publisher:</strong> {OWNER_INFO.name}
        </li>
        <li>
          <strong>Location:</strong> {OWNER_INFO.location}
        </li>
        <li>
          <strong>Email:</strong> <a href={`mailto:${OWNER_INFO.email}`}>{OWNER_INFO.email}</a>
        </li>
      </ul>
      <p>
        For instant help sizing a raised bed or choosing drip irrigation kits, you can also use the online gardening chat widget in the bottom-right corner of any page.
      </p>
    </LegalPageLayout>
  );
}
