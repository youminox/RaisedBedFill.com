"use client";

import { useEffect, useState } from "react";
import {
  AmazonProductRecommendation,
  AmazonStoreRegion,
  buildAmazonUrl,
  detectUserAmazonRegion,
} from "@/lib/amazon";

interface AmazonAffiliateBoxProps {
  variant?: "inline" | "showcase";
  sectionTitle: string;
  sectionSubtitle: string;
  products: [
    AmazonProductRecommendation,
    AmazonProductRecommendation,
    AmazonProductRecommendation,
  ];
}

export default function AmazonAffiliateBox({
  variant = "showcase",
  sectionTitle,
  sectionSubtitle,
  products,
}: AmazonAffiliateBoxProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const primaryProduct = products[0];
  const storeLabel = region === "ES" ? "Amazon.es" : "Amazon.com";

  if (variant === "inline") {
    const url = buildAmazonUrl(primaryProduct, region);
    return (
      <aside
        aria-label="Recommended gardening product on Amazon"
        className="my-7 rounded-2xl border border-[#dbe5dc] bg-gradient-to-br from-[#eef5ef] via-white to-[#f7f5ef] p-5 shadow-xs"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1d6b42]/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#145232]">
              {primaryProduct.badge} · {primaryProduct.brand}
            </span>
            <h3 className="font-display text-lg font-bold text-[#112119]">{primaryProduct.title}</h3>
            <p className="text-sm text-[#52635a]">{primaryProduct.subtitle}</p>
          </div>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer sponsored nofollow"
            className="btn btn-primary shine shrink-0 !px-5 !py-2.5 text-sm"
          >
            {primaryProduct.ctaLabel} ({storeLabel})
          </a>
        </div>
      </aside>
    );
  }

  return (
    <section
      aria-label={sectionTitle}
      className="my-9 rounded-3xl border border-[#dbe5dc] bg-[#f7f5ef] p-6 sm:p-8"
    >
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow">Verified Gear Picks</span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-[#112119]">{sectionTitle}</h2>
          <p className="mt-1 text-sm text-[#52635a]">{sectionSubtitle}</p>
        </div>
        <span className="text-xs font-medium text-[#52635a]">
          Store: <strong className="text-[#145232]">{storeLabel}</strong> · Affiliate Link
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {products.map((product) => {
          const url = buildAmazonUrl(product, region);
          return (
            <div
              key={product.id}
              className="spot flex flex-col justify-between rounded-2xl border border-[#dbe5dc] bg-white p-5 shadow-xs transition hover:border-[#1d6b42]/40 hover:shadow-md"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#eef5ef] px-2.5 py-0.5 text-[11px] font-bold text-[#145232]">
                    {product.badge}
                  </span>
                  <span className="text-[11px] font-semibold text-[#52635a]">{product.brand}</span>
                </div>
                <h3 className="font-display text-base font-bold leading-snug text-[#112119]">
                  {product.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52635a]">{product.subtitle}</p>
                <ul className="mt-3 space-y-1.5 text-xs text-[#26362e]">
                  {product.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7cc643]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="btn btn-primary shine mt-5 w-full !py-2.5 text-xs"
              >
                {product.ctaLabel}
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
