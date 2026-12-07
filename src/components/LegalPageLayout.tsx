import type { ReactNode } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function LegalPageLayout({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-white pb-16 pt-8">
      <div className="wrap max-w-3xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: title }]} />
        <header className="mb-8 rounded-3xl border border-[#dbe5dc] bg-[#f7f5ef] p-6 sm:p-8">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#112119]">{title}</h1>
        </header>
        <div className="prose-rbf">{children}</div>
      </div>
    </div>
  );
}
