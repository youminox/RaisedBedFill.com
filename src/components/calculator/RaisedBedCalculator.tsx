"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CATALOG,
  type AmazonStoreRegion,
  buildAmazonUrl,
  detectUserAmazonRegion,
} from "@/lib/amazon";

type BedShape = "rectangle" | "l-shape" | "round";
type BagSizeKey = "0.75" | "1.0" | "1.5" | "2.0" | "3.0" | "50qt";

const BAG_OPTIONS: Record<BagSizeKey, { label: string; cuFt: number; defaultPrice: number }> = {
  "0.75": { label: "0.75 cu ft (21 qt) Bag", cuFt: 0.75, defaultPrice: 5.97 },
  "1.0": { label: "1.0 cu ft (28 qt) Bag", cuFt: 1.0, defaultPrice: 7.49 },
  "1.5": { label: "1.5 cu ft (42 qt) Bag", cuFt: 1.5, defaultPrice: 9.98 },
  "2.0": { label: "2.0 cu ft (56 qt) Bag", cuFt: 2.0, defaultPrice: 11.98 },
  "3.0": { label: "3.0 cu ft (85 qt) Bag", cuFt: 3.0, defaultPrice: 16.49 },
  "50qt": { label: "50 Quart (1.94 cu ft) Bag", cuFt: 1.94, defaultPrice: 12.97 },
};

const PRESETS = [
  { label: "4×8 ft · 12\" deep", lengthFt: 8, widthFt: 4, depthIn: 12 },
  { label: "4×8 ft · 17\" deep", lengthFt: 8, widthFt: 4, depthIn: 17 },
  { label: "4×4 ft · 12\" deep", lengthFt: 4, widthFt: 4, depthIn: 12 },
  { label: "2×6 ft · 15\" deep", lengthFt: 6, widthFt: 2, depthIn: 15 },
  { label: "3×6 ft · 18\" deep", lengthFt: 6, widthFt: 3, depthIn: 18 },
];

export default function RaisedBedCalculator() {
  const [shape, setShape] = useState<BedShape>("rectangle");
  const [lengthFt, setLengthFt] = useState<number>(8);
  const [widthFt, setWidthFt] = useState<number>(4);
  const [lLegLengthFt, setLLegLengthFt] = useState<number>(4);
  const [lLegWidthFt, setLLegWidthFt] = useState<number>(3);
  const [diameterFt, setDiameterFt] = useState<number>(4);
  const [depthIn, setDepthIn] = useState<number>(12);
  const [bedCount, setBedCount] = useState<number>(1);
  const [settlingPct, setSettlingPct] = useState<number>(10);
  const [hugelPct, setHugelPct] = useState<number>(0);

  const [bagKey, setBagKey] = useState<BagSizeKey>("1.5");
  const [bagPrice, setBagPrice] = useState<number>(BAG_OPTIONS["1.5"].defaultPrice);
  const [bulkPricePerYd, setBulkPricePerYd] = useState<number>(52);
  const [bulkDeliveryFee, setBulkDeliveryFee] = useState<number>(75);
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const handleBagChange = (key: BagSizeKey) => {
    setBagKey(key);
    setBagPrice(BAG_OPTIONS[key].defaultPrice);
  };

  const results = useMemo(() => {
    const safeDepthFt = Math.max(0.1, depthIn / 12);
    const count = Math.max(1, bedCount);
    let areaSqFt = 0;

    if (shape === "rectangle") {
      areaSqFt = Math.max(0.5, lengthFt) * Math.max(0.5, widthFt);
    } else if (shape === "l-shape") {
      const mainArm = Math.max(0.5, lengthFt) * Math.max(0.5, widthFt);
      const sideArm = Math.max(0.5, lLegLengthFt) * Math.max(0.5, lLegWidthFt);
      areaSqFt = mainArm + sideArm;
    } else {
      const r = Math.max(0.5, diameterFt) / 2;
      areaSqFt = Math.PI * r * r;
    }

    const baseCuFt = areaSqFt * safeDepthFt * count;
    const afterHugel = baseCuFt * (1 - Math.min(60, Math.max(0, hugelPct)) / 100);
    const totalCuFt = afterHugel * (1 + Math.min(25, Math.max(0, settlingPct)) / 100);
    const totalCuYd = totalCuFt / 27;
    const totalQuarts = totalCuFt * 25.714;

    const bagSpec = BAG_OPTIONS[bagKey];
    const bagsNeeded = Math.ceil(totalCuFt / bagSpec.cuFt);
    const baggedTotalCost = bagsNeeded * Math.max(0, bagPrice);

    const billableYards = Math.max(0.5, Math.ceil(totalCuYd * 4) / 4);
    const bulkTotalCost = billableYards * Math.max(0, bulkPricePerYd) + Math.max(0, bulkDeliveryFee);
    const savings = baggedTotalCost - bulkTotalCost;

    return {
      areaSqFt,
      totalCuFt,
      totalCuYd,
      totalQuarts,
      bagsNeeded,
      baggedTotalCost,
      billableYards,
      bulkTotalCost,
      savings,
      cheaperMethod: savings > 0 ? "bulk" : "bagged",
    };
  }, [
    shape,
    lengthFt,
    widthFt,
    lLegLengthFt,
    lLegWidthFt,
    diameterFt,
    depthIn,
    bedCount,
    settlingPct,
    hugelPct,
    bagKey,
    bagPrice,
    bulkPricePerYd,
    bulkDeliveryFee,
  ]);

  const soilAmazonUrl = buildAmazonUrl(CATALOG.MIRACLE_GRO_RAISED_BED, region);
  const cartAmazonUrl = buildAmazonUrl(CATALOG.GORILLA_CARTS_7CUFT, region);

  return (
    <div
      id="calculator"
      className="rounded-3xl border border-[#dbe5dc] bg-white p-5 shadow-[0_24px_60px_-28px_rgba(17,33,25,0.22)] sm:p-8"
    >
      <div className="mb-6 flex flex-col gap-3 border-b border-[#dbe5dc] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="eyebrow">Interior Measurement Calculator</span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-[#112119] sm:text-3xl">
            Raised Bed Soil Volume &amp; Cost Estimator
          </h2>
          <p className="mt-1 text-sm text-[#52635a]">
            Enter your bed&apos;s <strong>interior dimensions</strong> and fill depth to get exact bag counts and compare against bulk yard delivery.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setShape("rectangle");
                setLengthFt(p.lengthFt);
                setWidthFt(p.widthFt);
                setDepthIn(p.depthIn);
              }}
              className="rounded-full border border-[#dbe5dc] bg-[#f7f5ef] px-3 py-1 text-xs font-semibold text-[#145232] transition hover:border-[#1d6b42] hover:bg-[#eef5ef]"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* LEFT: INPUTS */}
        <div className="space-y-5 lg:col-span-7">
          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#52635a]">
              1. Bed Shape
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: "rectangle", label: "Rectangular" },
                  { id: "l-shape", label: "L-Shaped" },
                  { id: "round", label: "Round / Oval" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setShape(opt.id)}
                  className={`rounded-xl border px-3 py-2.5 text-sm font-bold transition ${
                    shape === opt.id
                      ? "border-[#1d6b42] bg-[#eef5ef] text-[#145232] shadow-xs"
                      : "border-[#dbe5dc] bg-white text-[#52635a] hover:bg-[#f7f5ef]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interior dimensions */}
          <div className="grid gap-4 sm:grid-cols-2">
            {shape === "round" ? (
              <div>
                <label htmlFor="calc-diameter" className="mb-1 block text-xs font-bold text-[#112119]">
                  Interior Diameter (feet)
                </label>
                <input
                  id="calc-diameter"
                  type="number"
                  min={1}
                  max={30}
                  step={0.5}
                  value={diameterFt}
                  onChange={(e) => setDiameterFt(Number(e.target.value) || 1)}
                  className="w-full rounded-xl border border-[#dbe5dc] bg-[#f7f5ef] px-3.5 py-2.5 text-sm font-semibold text-[#112119]"
                />
              </div>
            ) : (
              <>
                <div>
                  <label htmlFor="calc-length" className="mb-1 block text-xs font-bold text-[#112119]">
                    {shape === "l-shape" ? "Main Section Length (ft)" : "Interior Length (ft)"}
                  </label>
                  <input
                    id="calc-length"
                    type="number"
                    min={1}
                    max={50}
                    step={0.5}
                    value={lengthFt}
                    onChange={(e) => setLengthFt(Number(e.target.value) || 1)}
                    className="w-full rounded-xl border border-[#dbe5dc] bg-[#f7f5ef] px-3.5 py-2.5 text-sm font-semibold text-[#112119]"
                  />
                </div>
                <div>
                  <label htmlFor="calc-width" className="mb-1 block text-xs font-bold text-[#112119]">
                    {shape === "l-shape" ? "Main Section Width (ft)" : "Interior Width (ft)"}
                  </label>
                  <input
                    id="calc-width"
                    type="number"
                    min={1}
                    max={20}
                    step={0.5}
                    value={widthFt}
                    onChange={(e) => setWidthFt(Number(e.target.value) || 1)}
                    className="w-full rounded-xl border border-[#dbe5dc] bg-[#f7f5ef] px-3.5 py-2.5 text-sm font-semibold text-[#112119]"
                  />
                </div>
              </>
            )}

            {shape === "l-shape" && (
              <>
                <div>
                  <label htmlFor="calc-l-len" className="mb-1 block text-xs font-bold text-[#112119]">
                    Return Wing Length (ft)
                  </label>
                  <input
                    id="calc-l-len"
                    type="number"
                    min={1}
                    max={30}
                    step={0.5}
                    value={lLegLengthFt}
                    onChange={(e) => setLLegLengthFt(Number(e.target.value) || 1)}
                    className="w-full rounded-xl border border-[#dbe5dc] bg-[#f7f5ef] px-3.5 py-2.5 text-sm font-semibold text-[#112119]"
                  />
                </div>
                <div>
                  <label htmlFor="calc-l-wid" className="mb-1 block text-xs font-bold text-[#112119]">
                    Return Wing Width (ft)
                  </label>
                  <input
                    id="calc-l-wid"
                    type="number"
                    min={1}
                    max={12}
                    step={0.5}
                    value={lLegWidthFt}
                    onChange={(e) => setLLegWidthFt(Number(e.target.value) || 1)}
                    className="w-full rounded-xl border border-[#dbe5dc] bg-[#f7f5ef] px-3.5 py-2.5 text-sm font-semibold text-[#112119]"
                  />
                </div>
              </>
            )}

            <div>
              <label htmlFor="calc-depth" className="mb-1 block text-xs font-bold text-[#112119]">
                Soil Fill Depth (inches)
              </label>
              <input
                id="calc-depth"
                type="number"
                min={3}
                max={48}
                step={1}
                value={depthIn}
                onChange={(e) => setDepthIn(Number(e.target.value) || 3)}
                className="w-full rounded-xl border border-[#dbe5dc] bg-[#f7f5ef] px-3.5 py-2.5 text-sm font-semibold text-[#112119]"
              />
            </div>

            <div>
              <label htmlFor="calc-beds" className="mb-1 block text-xs font-bold text-[#112119]">
                Number of Beds
              </label>
              <input
                id="calc-beds"
                type="number"
                min={1}
                max={50}
                step={1}
                value={bedCount}
                onChange={(e) => setBedCount(Number(e.target.value) || 1)}
                className="w-full rounded-xl border border-[#dbe5dc] bg-[#f7f5ef] px-3.5 py-2.5 text-sm font-semibold text-[#112119]"
              />
            </div>
          </div>

          {/* Settling & Hugelkultur */}
          <div className="grid gap-4 rounded-2xl border border-[#dbe5dc] bg-[#f7f5ef]/70 p-4 sm:grid-cols-2">
            <div>
              <div className="mb-1 flex justify-between text-xs font-bold text-[#112119]">
                <label htmlFor="calc-settle">Settling Buffer</label>
                <span className="text-[#1d6b42]">+{settlingPct}%</span>
              </div>
              <input
                id="calc-settle"
                type="range"
                min={0}
                max={20}
                step={5}
                value={settlingPct}
                onChange={(e) => setSettlingPct(Number(e.target.value))}
                className="w-full accent-[#1d6b42]"
              />
              <p className="mt-1 text-[11px] text-[#52635a]">Fresh compost &amp; raised bed soil settles 10–15%.</p>
            </div>
            <div>
              <div className="mb-1 flex justify-between text-xs font-bold text-[#112119]">
                <label htmlFor="calc-hugel">Hügelkultur Base Fill</label>
                <span className="text-[#b85327]">-{hugelPct}% soil</span>
              </div>
              <input
                id="calc-hugel"
                type="range"
                min={0}
                max={50}
                step={5}
                value={hugelPct}
                onChange={(e) => setHugelPct(Number(e.target.value))}
                className="w-full accent-[#b85327]"
              />
              <p className="mt-1 text-[11px] text-[#52635a]">Logs/branches in deep beds cut soil needed.</p>
            </div>
          </div>

          {/* Bagged vs Bulk Pricing */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="calc-bag-size" className="mb-1 block text-xs font-bold text-[#112119]">
                Bag Size
              </label>
              <select
                id="calc-bag-size"
                value={bagKey}
                onChange={(e) => handleBagChange(e.target.value as BagSizeKey)}
                className="w-full rounded-xl border border-[#dbe5dc] bg-white px-3 py-2.5 text-sm font-semibold text-[#112119]"
              >
                {Object.entries(BAG_OPTIONS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="calc-bag-price" className="mb-1 block text-xs font-bold text-[#112119]">
                Price / Bag ($)
              </label>
              <input
                id="calc-bag-price"
                type="number"
                min={1}
                max={60}
                step={0.25}
                value={bagPrice}
                onChange={(e) => setBagPrice(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-[#dbe5dc] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#112119]"
              />
            </div>
            <div>
              <label htmlFor="calc-bulk-yd" className="mb-1 block text-xs font-bold text-[#112119]">
                Bulk $/Cu Yd + Delivery ($)
              </label>
              <div className="flex gap-1.5">
                <input
                  id="calc-bulk-yd"
                  type="number"
                  min={15}
                  max={250}
                  value={bulkPricePerYd}
                  onChange={(e) => setBulkPricePerYd(Number(e.target.value) || 0)}
                  aria-label="Bulk price per cubic yard"
                  className="w-1/2 rounded-xl border border-[#dbe5dc] bg-white px-2.5 py-2.5 text-sm font-semibold text-[#112119]"
                />
                <input
                  type="number"
                  min={0}
                  max={300}
                  value={bulkDeliveryFee}
                  onChange={(e) => setBulkDeliveryFee(Number(e.target.value) || 0)}
                  aria-label="Bulk delivery fee"
                  className="w-1/2 rounded-xl border border-[#dbe5dc] bg-white px-2.5 py-2.5 text-sm font-semibold text-[#112119]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: LIVE RESULTS */}
        <div className="flex flex-col justify-between rounded-2xl bg-[#112119] p-6 text-white lg:col-span-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#7cc643]">
              Estimated Soil Required
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2 border-b border-white/15 pb-5">
              <div>
                <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  {results.totalCuFt.toFixed(1)}
                </p>
                <p className="text-xs text-white/70">Cubic Feet</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-[#7cc643] sm:text-3xl">
                  {results.totalCuYd.toFixed(2)}
                </p>
                <p className="text-xs text-white/70">Cubic Yards</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  {Math.round(results.totalQuarts).toLocaleString("en-US")}
                </p>
                <p className="text-xs text-white/70">Dry Quarts</p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <div
                className={`rounded-xl border p-4 ${
                  results.cheaperMethod === "bagged"
                    ? "border-[#7cc643] bg-[#7cc643]/15"
                    : "border-white/15 bg-white/5"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-white/80">
                    Bagged Soil ({BAG_OPTIONS[bagKey].cuFt} cu ft)
                  </span>
                  {results.cheaperMethod === "bagged" && (
                    <span className="rounded-full bg-[#7cc643] px-2 py-0.5 text-[10px] font-extrabold text-[#102607]">
                      BEST VALUE
                    </span>
                  )}
                </div>
                <div className="mt-1.5 flex items-baseline justify-between">
                  <span className="font-display text-2xl font-extrabold">
                    {results.bagsNeeded} bags
                  </span>
                  <span className="font-display text-xl font-bold text-[#a7e46c]">
                    ${results.baggedTotalCost.toFixed(2)}
                  </span>
                </div>
              </div>

              <div
                className={`rounded-xl border p-4 ${
                  results.cheaperMethod === "bulk"
                    ? "border-[#7cc643] bg-[#7cc643]/15"
                    : "border-white/15 bg-white/5"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-white/80">
                    Bulk Delivery ({results.billableYards.toFixed(2)} cu yd)
                  </span>
                  {results.cheaperMethod === "bulk" && (
                    <span className="rounded-full bg-[#7cc643] px-2 py-0.5 text-[10px] font-extrabold text-[#102607]">
                      SAVES ${results.savings.toFixed(0)}
                    </span>
                  )}
                </div>
                <div className="mt-1.5 flex items-baseline justify-between">
                  <span className="text-xs text-white/75">
                    Includes ${bulkDeliveryFee} delivery
                  </span>
                  <span className="font-display text-xl font-bold text-[#a7e46c]">
                    ${results.bulkTotalCost.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
            <a
              href={soilAmazonUrl}
              target="_blank"
              rel="noopener noreferrer sponsored nofollow"
              className="btn btn-lime shine w-full !py-3 text-sm"
            >
              Shop Raised Bed Soil on Amazon
            </a>
            <a
              href={cartAmazonUrl}
              target="_blank"
              rel="noopener noreferrer sponsored nofollow"
              className="btn btn-glass w-full !py-2.5 text-xs"
            >
              Moving Bulk Soil? See Dump Carts on Amazon
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
