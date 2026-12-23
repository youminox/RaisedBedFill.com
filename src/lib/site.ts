export const SITE_NAME = "RaisedBedFill.com";
export const SITE_URL = "https://raisedbedfill.com";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const GSC_VERIFICATION = "google07464c8c60a81e7a";

export const OWNER_INFO = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  description: string;
  badge: string;
}

export const CLUSTERS: Record<string, ClusterMeta> = {
  "raised-garden-beds": {
    id: "raised-garden-beds",
    name: "Raised Garden Beds",
    shortName: "Garden Beds",
    description:
      "In-depth reviews and size comparisons for galvanized steel, Western red cedar, composite, and elevated raised garden beds.",
    badge: "Beds & Materials",
  },
  "soil-and-amendments": {
    id: "soil-and-amendments",
    name: "Raised Bed Soil & Amendments",
    shortName: "Soil & Mixes",
    description:
      "Volume math, bagged vs. bulk delivery cost breakdowns, Mel's Mix ratios, compost, vermiculite, perlite, and organic amendments.",
    badge: "Soil & Volume",
  },
  "drip-irrigation": {
    id: "drip-irrigation",
    name: "Drip Irrigation & Watering",
    shortName: "Drip Irrigation",
    description:
      "Drip irrigation kits, emitter spacing, Wi-Fi hose timers, pressure regulators, and gravity-fed watering for raised beds.",
    badge: "Watering Kits",
  },
  "netting-and-protection": {
    id: "netting-and-protection",
    name: "Pest Netting, Shade & Hoops",
    shortName: "Protection",
    description:
      "Insect mesh, bird netting, hardware cloth gopher barriers, shade cloth, frost blankets, and hoop-house kits.",
    badge: "Pest & Weather",
  },
  "tools-and-soil-moving": {
    id: "tools-and-soil-moving",
    name: "Soil Moving & Garden Tools",
    shortName: "Tools & Carts",
    description:
      "Dump carts, wheelbarrows, transfer shovels, broadforks, soil sieves, and ergonomic tools built for filling and turning beds.",
    badge: "Filling Gear",
  },
  "trellises-and-supports": {
    id: "trellises-and-supports",
    name: "Trellises & Vertical Supports",
    shortName: "Trellises",
    description:
      "Arched cattle-panel trellises, A-frame cucumber supports, heavy-duty tomato cages, obelisks, and netting.",
    badge: "Vertical Growth",
  },
  "testing-and-maintenance": {
    id: "testing-and-maintenance",
    name: "Soil Testing & Bed Maintenance",
    shortName: "Testing & Care",
    description:
      "pH meters, NPK soil test kits, composters, worm towers, wood sealers, and seasonal soil renewal guides.",
    badge: "Soil Health",
  },
};

export const organizationLd = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  name: SITE_NAME,
  url: SITE_URL,
  email: OWNER_INFO.email,
  founder: {
    "@type": "Person",
    name: OWNER_INFO.name,
  },
};
