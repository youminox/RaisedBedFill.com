import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";
import { OWNER_INFO, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${SITE_NAME}`,
  description: `Privacy Policy for ${SITE_NAME} covering cookies, Google AdSense, Amazon Associates, and online chat.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout title="Privacy Policy" eyebrow="Data & Privacy">
      <p>
        This Privacy Policy explains how <strong>{SITE_NAME}</strong>, owned and operated by{" "}
        <strong>{OWNER_INFO.name}</strong> ({OWNER_INFO.location}, email:{" "}
        <a href={`mailto:${OWNER_INFO.email}`}>{OWNER_INFO.email}</a>), collects and uses information when you visit {SITE_URL}.
      </p>
      <h2>Information We Collect</h2>
      <ul>
        <li>
          <strong>Calculator Inputs:</strong> Bed dimensions and pricing values entered in our Raised Bed Soil Calculator run locally in your browser and are not sold to third parties.
        </li>
        <li>
          <strong>Online Gardening Chat:</strong> Messages you send in the {SITE_NAME} chat widget are stored securely to provide AI-assisted answers and improve support quality. Do not submit sensitive personal, financial, or health data in chat.
        </li>
        <li>
          <strong>Advertising &amp; Cookies (Google AdSense):</strong> Third-party vendors, including Google, use cookies to serve ads based on prior visits to this website or other websites. You may opt out of personalized advertising by visiting Google Ads Settings.
        </li>
        <li>
          <strong>Affiliate Links:</strong> Outbound links to Amazon.com (tag <code>raisedbedfill.com-20</code>) and Amazon.es (tag <code>raisedbedfill-21</code>) may set referral cookies on Amazon&apos;s domain under Amazon&apos;s Privacy Notice.
        </li>
      </ul>
      <h2>Your Rights &amp; Contact</h2>
      <p>
        To request deletion of chat transcripts or ask privacy questions, contact{" "}
        <a href={`mailto:${OWNER_INFO.email}`}>{OWNER_INFO.email}</a>.
      </p>
    </LegalPageLayout>
  );
}
