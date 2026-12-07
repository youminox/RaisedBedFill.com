import Link from "next/link";
import { SITE_URL } from "@/lib/site";

export interface Crumb {
  label: string;
  href?: string;
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: `${SITE_URL}${item.href}` } : {}),
    })),
  };

  return (
    <>
      <JsonLd data={ld} />
      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#52635a]">
        {items.map((item, idx) => (
          <span key={idx} className="inline-flex items-center gap-1.5">
            {idx > 0 && <span aria-hidden="true" className="text-[#9cb0a1]">/</span>}
            {item.href ? (
              <Link href={item.href} className="hover:text-[#1d6b42] transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-[#112119] font-semibold">{item.label}</span>
            )}
          </span>
        ))}
      </nav>
    </>
  );
}
