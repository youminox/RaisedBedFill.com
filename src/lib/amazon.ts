export const AMAZON_TAG_US = "raisedbedfill.com-20";
export const AMAZON_TAG_ES = "raisedbedfill-21";

export type AmazonStoreRegion = "US" | "ES";

export type AmazonCategoryType =
  | "bed"
  | "soil"
  | "irrigation"
  | "netting"
  | "tools"
  | "trellis"
  | "testing";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  brand: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType: AmazonCategoryType;
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - United States & Americas (US default): amazon.com with tag=raisedbedfill.com-20
 * - Spain & Europe (ES): amazon.es with tag=raisedbedfill-21
 */
export function buildAmazonUrl(
  product: AmazonProductRecommendation,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function buildAmazonSearchUrl(
  queryUS: string,
  queryES: string,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${encodeURIComponent(queryES)}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(queryUS)}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the user is browsing from Spain/Europe or the US/Americas.
 * SSR default is "US" because RaisedBedFill.com targets US gardeners first.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();

    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CATALOG: Record<string, AmazonProductRecommendation> = {
  // 1. RAISED GARDEN BEDS
  VEGO_17_IN_1: {
    id: "vego-17-9in1",
    badge: "Best Overall Metal Bed",
    brand: "Vego Garden",
    title: "Vego Garden 17\" Tall 9-in-1 Modular Metal Raised Bed",
    subtitle: "Aluzinc coated steel panels with 20+ year outdoor lifespan and 9 layout configurations.",
    features: [
      "17-inch fill depth ideal for tomatoes, peppers, and deep root crops",
      "Food-safe USDA-compliant Aluzinc steel resists rust 3x-7x longer than galvanized",
      "Includes rubber safety edging and stainless steel hardware",
    ],
    categoryType: "bed",
    queryUS: "Vego Garden 17 inch 9 in 1 metal raised garden bed",
    queryES: "Vego Garden bancal elevado metalico",
    ctaLabel: "Check Price on Amazon",
  },
  OLLE_GALVANIZED_17: {
    id: "olle-galvanized-17",
    badge: "Best Value Steel Bed",
    brand: "Olle Gardens",
    title: "Olle 12-in-1 Galvanized Steel Raised Garden Bed (17\" Deep)",
    subtitle: "Heavy-duty corrugated Aluzinc panels with bracing rods for 4x8 ft and 2x10 ft builds.",
    features: [
      "12 modular shapes including 4x8, 2x10, and 3x9 footprints",
      "0.6mm thick coated steel with anti-bowing crossbars",
      "Fast bolt-together assembly in under 45 minutes",
    ],
    categoryType: "bed",
    queryUS: "Olle Galvanized Raised Garden Bed 17 inch",
    queryES: "bancal elevado acero galvanizado",
    ctaLabel: "View on Amazon",
  },
  GREENES_CEDAR_4X8: {
    id: "greenes-cedar-4x8",
    badge: "Best Cedar Wood Bed",
    brand: "Greenes Fence",
    title: "Greenes Fence 4x8 ft North American Cedar Raised Garden Bed",
    subtitle: "Tool-free dovetail interlocking untreated cedar boards for natural backyard beds.",
    features: [
      "Rot-resistant solid North American cedar with zero chemical treatments",
      "Dovetail corner joints slide together without screws or power tools",
      "Stackable design lets you upgrade from 10.5\" to 21\" depth",
    ],
    categoryType: "bed",
    queryUS: "Greenes Fence 4x8 cedar raised garden bed",
    queryES: "huerto urbano madera cedro 120x240",
    ctaLabel: "Check Price on Amazon",
  },
  KETER_ELEVATED_PLANTER: {
    id: "keter-elevated",
    badge: "Best Elevated Ergonomic Bed",
    brand: "Keter",
    title: "Keter Easy Grow Elevated Raised Garden Bed with Water Gauge",
    subtitle: "Waist-high resin planter with built-in self-watering reservoir and drainage tap.",
    features: [
      "31.7-inch ergonomic height eliminates bending and kneeling",
      "Built-in water level indicator prevents overwatering",
      "Needs only ~4.2 cu ft of potting mix to fill completely",
    ],
    categoryType: "bed",
    queryUS: "Keter Easy Grow elevated raised garden bed",
    queryES: "mesa de cultivo elevada Keter",
    ctaLabel: "Check Price on Amazon",
  },

  // 2. SOIL & AMENDMENTS
  MIRACLE_GRO_RAISED_BED: {
    id: "miracle-gro-raised-bed",
    badge: "Most Popular Bagged Mix",
    brand: "Miracle-Gro",
    title: "Miracle-Gro Raised Bed Soil (1.5 Cu. Ft. Bags)",
    subtitle: "Pre-blended outdoor raised bed mix formulated for faster drainage than dense topsoil.",
    features: [
      "Feeds vegetables, herbs, and flowers up to 3 months",
      "Lightweight blend prevents compaction inside 12\"–24\" beds",
      "1.5 cu ft bag size makes exact calculator math simple",
    ],
    categoryType: "soil",
    queryUS: "Miracle-Gro Raised Bed Soil 1.5 cu ft",
    queryES: "sustrato huerto urbano 50 litros",
    ctaLabel: "Check Price on Amazon",
  },
  ESPOMA_ORGANIC_RAISED_BED: {
    id: "espoma-organic-mix",
    badge: "Best Organic Bagged Mix",
    brand: "Espoma",
    title: "Espoma Organic Raised Bed Mix with Myco-tone",
    subtitle: "OMRI-listed organic blend of peat moss, composted forest humus, and mycorrhizae.",
    features: [
      "Zero synthetic fertilizers or sewage sludge",
      "Enriched with earthworm castings, kelp meal, and alfalfa",
      "Promotes deep root branching in newly filled beds",
    ],
    categoryType: "soil",
    queryUS: "Espoma Organic Raised Bed Mix 1.5 cu ft",
    queryES: "sustrato ecologico huerto elevado",
    ctaLabel: "Check Price on Amazon",
  },
  PLANTONIX_COCO_COIR: {
    id: "plantonix-coco-coir",
    badge: "Best Moisture-Retaining Base",
    brand: "Plantonix",
    title: "Plantonix Coco Bliss Compressed Coco Coir Bricks (5-Pack)",
    subtitle: "Sustainable peat-free base for DIY Mel's Mix that expands up to 9 gallons per brick.",
    features: [
      "Low EC (< 0.6 mS/cm) triple-washed organic coconut coir",
      "Holds 8x its weight in water while keeping air pockets open",
      "Compact bricks ship cheaply compared to heavy soil bags",
    ],
    categoryType: "soil",
    queryUS: "Plantonix Coco Bliss coco coir bricks 5 pack",
    queryES: "fibra de coco prensada bloque huerto",
    ctaLabel: "Check Price on Amazon",
  },
  COARSE_VERMICULITE_BAG: {
    id: "coarse-vermiculite",
    badge: "Essential Mel's Mix Ingredient",
    brand: "Plant!t / Viagrow",
    title: "Coarse Horticultural Vermiculite (4 Cu. Ft. Bulk Bag)",
    subtitle: "Aeration and moisture-holding mineral amendment for Square Foot Gardening raised beds.",
    features: [
      "Coarse grade #3/#4 resists crushing under deep soil weight",
      "Ideal for the classic 1/3 compost, 1/3 coir/peat, 1/3 vermiculite ratio",
      "Sterile, pH-neutral, and lasts multiple seasons",
    ],
    categoryType: "soil",
    queryUS: "coarse horticultural vermiculite 4 cu ft",
    queryES: "vermiculita huerto urbano saco grande",
    ctaLabel: "Check Price on Amazon",
  },

  // 3. DRIP IRRIGATION
  RAIN_BIRD_RAISED_BED_KIT: {
    id: "rain-bird-kit",
    badge: "Best Raised Bed Drip Kit",
    brand: "Rain Bird",
    title: "Rain Bird Raised Bed Garden Drip Irrigation Watering Kit",
    subtitle: "Complete faucet-to-bed 1/2\" mainline + 1/4\" emitter tubing kit with 25 PSI regulator.",
    features: [
      "Waters up to two 4x8 ft raised beds evenly with 0.8 GPH emitters",
      "Includes 25 PSI pressure regulator and backflow preventer",
      "Reduces water usage up to 65% compared to hand watering",
    ],
    categoryType: "irrigation",
    queryUS: "Rain Bird raised bed drip irrigation kit",
    queryES: "kit riego por goteo Rain Bird huerto",
    ctaLabel: "Check Price on Amazon",
  },
  ORBIT_BHYVE_TIMER: {
    id: "orbit-bhyve-timer",
    badge: "Best Smart Hose Timer",
    brand: "Orbit",
    title: "Orbit B-hyve Smart Wi-Fi Hose Faucet Timer with Hub",
    subtitle: "Weather-sensing automatic watering timer that skips cycles when rain is forecast.",
    features: [
      "App control from anywhere with smart weather delay",
      "Brass swivel inlet prevents cross-threading and leaks",
      "Pairs seamlessly with 1/2\" raised bed drip manifolds",
    ],
    categoryType: "irrigation",
    queryUS: "Orbit B-hyve smart wifi hose faucet timer",
    queryES: "programador riego wifi Orbit",
    ctaLabel: "Check Price on Amazon",
  },
  CARPATHEN_DRIP_KIT: {
    id: "carpathen-drip",
    badge: "Best Multi-Bed Expansion Kit",
    brand: "Carpathen",
    title: "Carpathen 225 ft Drip Irrigation Kit for 4+ Raised Beds",
    subtitle: "High-capacity tubing, brass splitter, and adjustable emitters for multi-bed gardens.",
    features: [
      "225 ft combined 1/2\" and 1/4\" UV-resistant tubing",
      "Quick-connect push fittings eliminate boiling water tricks",
      "Covers 4 to 6 standard 4x8 raised beds from one spigot",
    ],
    categoryType: "irrigation",
    queryUS: "Carpathen drip irrigation kit raised beds",
    queryES: "kit riego por goteo automatico huerto",
    ctaLabel: "Check Price on Amazon",
  },

  // 4. PROTECTIVE NETTING & HOOPS
  GARDEN_HOOPS_INSECT_MESH: {
    id: "hoops-insect-mesh",
    badge: "Best Pest & Frost Cover Kit",
    brand: "Agfabric / Garden Tailor",
    title: "Fiberglass Garden Hoops + Ultra-Fine Insect Mesh Netting Kit",
    subtitle: "Rust-proof bendable hoops and 0.8mm insect barrier for 4 ft wide raised beds.",
    features: [
      "Blocks cabbage moths, aphids, flea beetles, and birds without sprays",
      "Allows 85% sunlight and rain/drip water to pass through",
      "Includes 36 clips and 30+ rust-free fiberglass rods",
    ],
    categoryType: "netting",
    queryUS: "raised bed garden hoops and insect netting kit",
    queryES: "arcos tunel huerto malla anti insectos",
    ctaLabel: "Check Price on Amazon",
  },
  HARDWARE_CLOTH_GOPHER: {
    id: "hardware-cloth-gopher",
    badge: "Essential Burrowing Pest Barrier",
    brand: "Fencer Wire",
    title: "1/2-Inch 19-Gauge Galvanized Hardware Cloth Roll (48\" x 50 ft)",
    subtitle: "Heavy-duty welded wire mesh stapled under raised beds to stop gophers, voles, and moles.",
    features: [
      "48-inch width covers a 4x8 ft bed base with zero center seams",
      "1/2\" openings let earthworms pass while blocking rodents",
      "Hot-dip galvanized after welding for underground rust resistance",
    ],
    categoryType: "netting",
    queryUS: "1/2 inch hardware cloth 48 inch x 50 ft galvanized",
    queryES: "malla metalica galvanizada 13mm anti topos",
    ctaLabel: "Check Price on Amazon",
  },
  SHADE_CLOTH_40: {
    id: "shade-cloth-40",
    badge: "Best Summer Heat Shield",
    brand: "Agfabric",
    title: "40% UV-Stabilized Garden Shade Cloth with Grommets (10x20 ft)",
    subtitle: "Protects lettuce, spinach, and tomatoes from sunscald in zones 7–10.",
    features: [
      "40% shade factor drops bed soil temps by 8–12°F in peak summer",
      "Reinforced taped edges and brass grommets every 2 feet",
      "Breathable HDPE knit resists tearing in high winds",
    ],
    categoryType: "netting",
    queryUS: "40% garden shade cloth with grommets vegetables",
    queryES: "malla de sombreo 40% huerto",
    ctaLabel: "Check Price on Amazon",
  },

  // 5. TOOLS & SOIL MOVING
  GORILLA_CARTS_7CUFT: {
    id: "gorilla-carts-7cuft",
    badge: "Best Soil Hauling Cart",
    brand: "Gorilla Carts",
    title: "Gorilla Carts 7 Cu. Ft. Poly Yard Dump Cart (1,200 lb Capacity)",
    subtitle: "Patented quick-release dump frame moves bulk soil from driveway to raised beds effortlessly.",
    features: [
      "7 cu ft poly tub holds ~4 dump loads per cubic yard of bulk soil",
      "No-flat/pneumatic 13\" turf tires roll smoothly over lawn and mulch",
      "Rust-proof poly bed hoses clean in 30 seconds",
    ],
    categoryType: "tools",
    queryUS: "Gorilla Carts 7 cu ft poly yard dump cart",
    queryES: "carro jardineria volquete Gorilla Carts",
    ctaLabel: "Check Price on Amazon",
  },
  FISKARS_TRANSFER_SHOVEL: {
    id: "fiskars-transfer-shovel",
    badge: "Best Soil Loading Shovel",
    brand: "Fiskars",
    title: "Fiskars Long-Handle Steel Transfer & Scoop Shovel",
    subtitle: "Flat-edged scoop blade moves loose compost, mulch, and bulk topsoil faster than pointed spades.",
    features: [
      "Welded boron-steel blade won't flex under wet compost loads",
      "48-inch ergonomic handle reduces lower-back strain",
      "Large D-grip or teardrop shaft works with garden gloves",
    ],
    categoryType: "tools",
    queryUS: "Fiskars steel transfer shovel garden",
    queryES: "pala cuadrada jardin acero Fiskars",
    ctaLabel: "Check Price on Amazon",
  },
  MEADOW_CREATURE_BROADFORK: {
    id: "meadow-creature-broadfork",
    badge: "Best No-Till Aerator",
    brand: "Meadow Creature / Treadlite",
    title: "All-Steel 14\" Broadfork for Deep Raised Bed Aeration",
    subtitle: "Loosens compacted raised bed soil down to 12 inches without inverting soil microbes.",
    features: [
      "12-inch forged steel tines aerate deep root zones",
      "Preserves beneficial fungal networks and earthworm channels",
      "Ideal for annual spring bed prep before topping with compost",
    ],
    categoryType: "tools",
    queryUS: "steel garden broadfork raised bed",
    queryES: "horca de doble mango huerto",
    ctaLabel: "Check Price on Amazon",
  },

  // 6. TRELLISES & SUPPORTS
  ARCH_TRELLIS_BED: {
    id: "arch-trellis",
    badge: "Best Archway Trellis",
    brand: "Vego / Ohuhu",
    title: "Heavy-Duty Steel Garden Arch Trellis for Raised Beds",
    subtitle: "Span two parallel raised beds for climbing cucumbers, pole beans, and squash.",
    features: [
      "Plastic-coated steel core resists rust and hot summer sun",
      "7-foot clearance lets you walk comfortably underneath to harvest",
      "Increases airflow and cuts powdery mildew on vining crops",
    ],
    categoryType: "trellis",
    queryUS: "raised bed arch trellis cucumber heavy duty",
    queryES: "arco tutor huerto elevado trepadoras",
    ctaLabel: "Check Price on Amazon",
  },
  SQUARE_TOMATO_CAGES: {
    id: "square-tomato-cages",
    badge: "Best Heavy-Duty Cages",
    brand: "K-Brands / Gardener's Supply",
    title: "Foldable Square Galvanized Tomato Trellis Cages (48\"–60\" Tall)",
    subtitle: "Rigid square grid cages that won't collapse under 20+ lb indeterminate tomato vines.",
    features: [
      "4-gauge steel wire outlasts flimsy conical wire cages by years",
      "Folds flat for compact shed storage over winter",
      "Square footprint fits Grid/Square Foot Gardening spacing cleanly",
    ],
    categoryType: "trellis",
    queryUS: "heavy duty square tomato cages 60 inch",
    queryES: "jaula tutores tomates acero resistente",
    ctaLabel: "Check Price on Amazon",
  },

  // 7. TESTING & MAINTENANCE
  LUSTER_LEAF_SOIL_TEST: {
    id: "luster-leaf-test",
    badge: "Best Soil pH & NPK Kit",
    brand: "Luster Leaf",
    title: "Luster Leaf Rapitest Soil Test Kit (40 Tests: pH, N, P, K)",
    subtitle: "Color-coded capsule reagent kit to verify nutrient levels in new bulk or bagged soil.",
    features: [
      "Includes 10 tests each for pH, Nitrogen, Phosphorus, and Potassium",
      "Far more accurate than cheap analog two-prong meters",
      "Includes US vegetable pH preference chart for 450+ plants",
    ],
    categoryType: "testing",
    queryUS: "Luster Leaf Rapitest 1601 soil test kit",
    queryES: "kit analisis suelo pH NPK jardin",
    ctaLabel: "Check Price on Amazon",
  },
  REOTEMP_SOIL_THERMOMETER: {
    id: "reotemp-thermometer",
    badge: "Best Compost & Soil Probe",
    brand: "Reotemp",
    title: "Reotemp 16\" Backyard Compost & Raised Bed Soil Thermometer",
    subtitle: "Check 4\"–12\" soil warmth before planting warm-season crops or testing bulk compost.",
    features: [
      "Hermetically sealed glass dial won't fog up outdoors",
      "Color-coded active/hot compost zones from 0°F to 200°F",
      "Heavy-duty 1/4\" stainless stem reaches deep bed centers",
    ],
    categoryType: "testing",
    queryUS: "Reotemp soil compost thermometer stainless",
    queryES: "termometro compost suelo acero inoxidable",
    ctaLabel: "Check Price on Amazon",
  },
};

export function getProductsByCluster(clusterId: string): [
  AmazonProductRecommendation,
  AmazonProductRecommendation,
  AmazonProductRecommendation,
] {
  switch (clusterId) {
    case "raised-garden-beds":
      return [CATALOG.VEGO_17_IN_1, CATALOG.OLLE_GALVANIZED_17, CATALOG.GREENES_CEDAR_4X8];
    case "soil-and-amendments":
      return [CATALOG.MIRACLE_GRO_RAISED_BED, CATALOG.ESPOMA_ORGANIC_RAISED_BED, CATALOG.PLANTONIX_COCO_COIR];
    case "drip-irrigation":
      return [CATALOG.RAIN_BIRD_RAISED_BED_KIT, CATALOG.ORBIT_BHYVE_TIMER, CATALOG.CARPATHEN_DRIP_KIT];
    case "netting-and-protection":
      return [CATALOG.GARDEN_HOOPS_INSECT_MESH, CATALOG.HARDWARE_CLOTH_GOPHER, CATALOG.SHADE_CLOTH_40];
    case "tools-and-soil-moving":
      return [CATALOG.GORILLA_CARTS_7CUFT, CATALOG.FISKARS_TRANSFER_SHOVEL, CATALOG.MEADOW_CREATURE_BROADFORK];
    case "trellises-and-supports":
      return [CATALOG.ARCH_TRELLIS_BED, CATALOG.SQUARE_TOMATO_CAGES, CATALOG.GARDEN_HOOPS_INSECT_MESH];
    case "testing-and-maintenance":
      return [CATALOG.LUSTER_LEAF_SOIL_TEST, CATALOG.REOTEMP_SOIL_THERMOMETER, CATALOG.ESPOMA_ORGANIC_RAISED_BED];
    default:
      return [CATALOG.VEGO_17_IN_1, CATALOG.MIRACLE_GRO_RAISED_BED, CATALOG.RAIN_BIRD_RAISED_BED_KIT];
  }
}
