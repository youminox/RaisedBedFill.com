#!/usr/bin/env node
/**
 * Builds data/seo-plan.json (1200 transactional + 100 informational = 1300 entries, 1 line per JSON object).
 * Every slug, primaryKeyword, and title is strictly unique with distinct search intent.
 */
import fs from "node:fs";
import path from "node:path";

const OUT_PATH = path.join(process.cwd(), "data", "seo-plan.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function titleCase(str) {
  return str
    .split(" ")
    .map((w) => (w.length ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

// 100 UNIQUE INFORMATIONAL TOPICS (exact cluster counts: 18, 24, 14, 12, 10, 10, 12 = 100)
const INFO_TOPICS = {
  "raised-garden-beds": [
    ["how deep should a raised garden bed be for tomatoes", "Depth requirements (12-24 inches) for indeterminate and determinate tomato root systems"],
    ["how deep should a raised bed be for carrots and root crops", "Soil depth needed for straight carrots, parsnips, beets, and potatoes"],
    ["galvanized steel vs cedar raised garden beds lifespan", "Comparing rot resistance, soil heating, and 15-year cost between steel and cedar"],
    ["do metal raised garden beds overheat soil in summer", "Soil temperature measurements in galvanized metal beds across hot US zones"],
    ["is pressure treated wood safe for vegetable raised beds", "Modern ACQ and micronized copper lumber safety for edible gardens"],
    ["best width for a raised garden bed to reach center", "Ergonomic reach geometry (3 ft vs 4 ft widths) for adult gardeners"],
    ["how to level ground for a raised garden bed on a slope", "Step-by-step terracing and leveling for sloped backyards"],
    ["should you put cardboard under a raised garden bed", "Sheet mulching over lawn grass without blocking drainage or worms"],
    ["how far apart should raised garden beds be spaced", "Pathway width rules for wheelbarrows, mowers, and ADA access"],
    ["open bottom vs closed bottom raised garden beds", "Drainage, root depth, and patio protection tradeoffs"],
    ["how to anchor a raised garden bed against bowing", "Cross-bracing and corner stake techniques for 17-32 inch tall beds"],
    ["north south vs east west raised bed orientation", "Sun exposure math for tall crops shading shorter greens"],
    ["how to build a raised bed on concrete patio or deck", "Drainage mats, liner membranes, and weight load limits on decks"],
    ["cedar vs redwood vs pine for raised garden beds", "Natural rot resistance, board thickness, and cost per linear foot"],
    ["how tall should an elevated raised bed be for seniors", "Waist-high ergonomics (30-36 inches) for standing or wheelchair gardening"],
    ["do raised garden beds attract termites or carpenter ants", "Wood-to-soil contact risks and perimeter gravel buffers"],
    ["how to line the inside of a wooden raised bed safely", "Food-safe pond liner vs landscape fabric vs bare cedar"],
    ["when to replace or rebuild wooden raised garden beds", "Signs of structural rot and low-disturbance board replacement"],
  ],
  "soil-and-amendments": [
    ["how much soil for a 4x8 raised garden bed", "Exact cubic feet, cubic yards, and bag counts at 8, 12, 17, and 24 inch depths"],
    ["how much soil for a 4x4 raised garden bed", "Bagged soil math for 4x4 square foot gardening beds"],
    ["how much soil for a 2x6 raised garden bed", "Volume and bag breakdown for narrow 2x6 patio and side-yard beds"],
    ["how much soil for a 3x6 raised garden bed", "Cubic feet and 1.5 cu ft bag count at standard depths"],
    ["bagged soil vs bulk delivery cost breakdown", "Exact cubic yard break-even math including delivery fees"],
    ["how to calculate soil for an l shaped raised bed", "Splitting L-shaped interior dimensions into two rectangles without double-counting"],
    ["how to calculate soil for a round galvanized stock tank", "Pi r squared cylinder formula for round metal raised beds"],
    ["what is mels mix recipe for raised garden beds", "1/3 compost, 1/3 peat or coco coir, 1/3 coarse vermiculite by volume"],
    ["hugelkultur layers for deep raised garden beds", "Using logs, branches, and leaves to cut soil volume by 35 percent"],
    ["how much does raised bed soil settle after watering", "Planning for 10 to 15 percent first-season settling"],
    ["topsoil vs raised bed soil vs potting mix", "Drainage, bulk density, and aeration differences for outdoor beds"],
    ["coco coir vs peat moss in raised bed mixes", "Water retention, pH neutrality, and rewetting behavior"],
    ["perlite vs vermiculite for raised garden beds", "When to prioritize drainage vs moisture retention in sandy or clay climates"],
    ["how much compost to add to a raised bed each spring", "Annual 1 to 2 inch top-dressing math without excess phosphorus"],
    ["how many bags of soil in a cubic yard", "Converting 0.75, 1, 1.5, 2, and 3 cu ft bags to 27 cu ft bulk yards"],
    ["what weighs more wet topsoil or raised bed mix", "Weight per cubic foot for decks, pickup trucks, and dump carts"],
    ["how to fix hydrophobic raised bed soil that repels water", "Rehydrating dry peat-heavy mixes with yucca or slow drip cycles"],
    ["can you use mushroom compost in raised beds", "Soluble salts, pH effects, and mixing ratios with pine bark fines"],
    ["how to lighten heavy clay topsoil for raised beds", "Safe blending ratios with coarse sand, pine fines, and compost"],
    ["best soil mix ratio for raised bed blueberries", "Lowering pH to 4.5-5.5 with elemental sulfur and pine bark"],
    ["how to fill a 32 inch tall metal raised bed cheaply", "Multi-layer bottom fill materials that avoid nitrogen tie-up"],
    ["do you need landscape fabric at the bottom of a raised bed", "Why weed fabric hurts drainage and when hardware cloth is better"],
    ["how to sterilize or refresh old raised bed soil", "Solarization, compost top-dressing, and crop rotation"],
    ["how many 50 quart bags of soil equal one cubic yard", "Exact conversion from dry quarts to cubic feet and cubic yards"],
  ],
  "drip-irrigation": [
    ["how to set up drip irrigation in a raised garden bed", "Faucet-to-bed assembly with backflow preventer, 25 PSI regulator, and filter"],
    ["drip emitter spacing for raised bed vegetables", "6 inch vs 12 inch emitter spacing for sandy vs loamy soil"],
    ["how long to run drip irrigation on raised beds", "Calculating minutes per cycle from GPH flow rate and bed area"],
    ["soaker hose vs drip tape vs emitter tubing", "Uniformity, clogging resistance, and lifespan in raised beds"],
    ["how to water multiple raised beds from one spigot", "Manifold sizing, max GPH per 1/2 inch mainline, and zone splitting"],
    ["gravity fed drip irrigation from a rain barrel", "PSI per foot of elevation and low-pressure emitter selection"],
    ["how to winterize raised bed drip irrigation lines", "Blowing out lines and storing battery timers before hard freezes"],
    ["best time of day to water raised garden beds", "Early morning evaporation savings and fungal disease prevention"],
    ["how to prevent drip emitters from clogging with hard water", "150-mesh screen filters and vinegar flushing"],
    ["how much water does a 4x8 raised bed need per week", "1 inch per week gallon calculation (approx 20 gallons per bed)"],
    ["drip irrigation layout for square foot gardening", "Grid tubing spacing for dense 12-inch planting squares"],
    ["how to add a pressure regulator to a garden hose", "Why 15-25 PSI prevents blown fittings on 1/4 inch drip lines"],
    ["overhead sprinkler vs drip irrigation in raised beds", "Water waste, weed germination, and tomato blight comparison"],
    ["how to bury or mulch over drip irrigation tubing", "Protecting polyethylene lines from UV degradation with straw mulch"],
  ],
  "netting-and-protection": [
    ["how to keep gophers and voles out of raised beds", "Installing 1/2 inch galvanized hardware cloth beneath bed frames"],
    ["what mesh size stops cabbage moths and flea beetles", "Comparing 0.8mm insect netting vs standard 3/4 inch bird netting"],
    ["how to build pvc or fiberglass hoops over a raised bed", "Calculating hoop arc length for 4 ft wide beds"],
    ["what percentage shade cloth for vegetables in summer", "30% vs 40% vs 50% shade cloth for tomatoes, peppers, and lettuce"],
    ["how tall should a deer fence be around raised beds", "8 ft perimeter fencing vs double-fence deterrent math"],
    ["frost blanket weight guide for raised garden beds", "0.5 oz vs 1.5 oz spunbond row cover temperature protection"],
    ["how to protect raised beds from squirrels and chipmunks", "Hinged hardware cloth lids and physical barrier spacing"],
    ["when to remove insect netting for bee pollination", "Timing cover removal for squash, cucumbers, and fruiting crops"],
    ["how to keep cats out of newly filled raised beds", "humane grid covers and temporary netting during seed germination"],
    ["how to secure shade cloth against high wind", "Grommet clips, sandbags, and hoop-clamp spacing"],
    ["copper tape vs beer traps for slugs in raised beds", "Moisture management and physical barrier effectiveness"],
    ["how to turn a raised bed into a cold frame", "Polycarbonate lid angles and venting on sunny winter days"],
  ],
  "tools-and-soil-moving": [
    ["how many wheelbarrow loads in a cubic yard of soil", "Estimating 4 to 9 trips depending on 3 cu ft vs 6 cu ft tub capacity"],
    ["dump cart vs wheelbarrow for filling raised beds", "Stability on uneven lawns and dumping height comparison"],
    ["best shovel type for moving bulk soil and compost", "Transfer scoop vs round-point digging spade efficiency"],
    ["how to use a broadfork in a raised garden bed", "No-till deep aeration without disrupting soil horizons"],
    ["how to screen homemade compost for seed starting", "1/4 inch vs 1/2 inch hardware cloth sifter framing"],
    ["how to transport bulk soil from driveway to backyard", "Tarp staging, ramp boards, and ergonomic cart loading"],
    ["pneumatic vs flat free tires on garden dump carts", "Rolling resistance on soft turf vs puncture maintenance"],
    ["essential hand tools for raised bed gardening", "Hori-hori knife, hand trowel, and soil scoop comparison"],
    ["how to clean and oil carbon steel garden tools", "Preventing rust after working in wet compost"],
    ["ergonomic kneeling vs seated gardening for raised beds", "Reducing knee and lower-back strain during planting"],
  ],
  "trellises-and-supports": [
    ["how to build a cattle panel arch trellis between raised beds", "16 ft panel bending math for 3 to 4 ft wide pathways"],
    ["how deep to anchor trellis posts in a raised bed", "18-24 inch post depth and bracket attachment to wood or steel"],
    ["a frame trellis vs vertical cattle panel for cucumbers", "Airflow, harvest access, and shadow casting on neighboring beds"],
    ["best trellis spacing for indeterminate tomatoes", "Single-stem pruning vs Florida weave vs heavy square cages"],
    ["how to attach a trellis to a metal raised garden bed", "Using exterior conduit straps or freestanding U-posts"],
    ["which vegetables benefit most from vertical trellising", "Pole beans, vining squash, melons, and indeterminate tomatoes"],
    ["how to support heavy melons on a raised bed trellis", "Mesh hammocks and sling attachment points"],
    ["wind load tips for tall raised bed trellises", "T-post anchoring and cross-bracing in open yards"],
    ["string trellis vs wire grid for snap peas", "UV durability and end-of-season vine cleanup"],
    ["how to position trellises so they dont shade other crops", "Placing tall trellises on the north side of east-west beds"],
  ],
  "testing-and-maintenance": [
    ["ideal soil ph for raised bed vegetable gardens", "Target 6.0 to 6.8 pH range and nutrient availability chart"],
    ["how to test raised bed soil ph and npk accurately", "Capsule reagent kits vs digital probes vs university lab tests"],
    ["when is raised bed soil warm enough to plant tomatoes", "Using a soil thermometer at 4 inch depth (60°F+ threshold)"],
    ["how to use an in bed worm composter tower", "Vermicomposting kitchen scraps directly inside a 4x8 raised bed"],
    ["food safe sealers for wooden raised garden beds", "Raw linseed oil, beeswax, and water-based non-toxic sealers"],
    ["how to fix nitrogen deficiency in new raised beds", "Spotting lower-leaf yellowing from uncomposted wood chips"],
    ["how to lower high ph in raised garden bed soil", "Elemental sulfur application rates per 100 square feet"],
    ["end of season raised bed winterization checklist", "Cover crops, leaf mulch, and cutting back diseased foliage"],
    ["how to check moisture depth in raised beds", "Finger test vs tensiometer vs long-stem moisture probe"],
    ["how to add earthworms to a new raised garden bed", "Why red wigglers vs nightcrawlers behave differently in beds"],
    ["how to prevent blossom end rot in raised bed tomatoes", "Consistent drip moisture vs calcium availability"],
    ["annual raised bed soil maintenance schedule", "Spring compost top-dress, summer mulch, and fall testing"],
  ],
};

// TRANSACTIONAL GENERATORS (exact cluster counts: 300, 180, 180, 160, 160, 110, 110 = 1200)
function generateTransactionalForCluster(cluster, count) {
  const items = [];
  const usedKeys = new Set();

  const add = (kw, title, focus, brief) => {
    if (items.length >= count) return;
    const norm = kw.toLowerCase().trim();
    const slug = slugify(norm);
    if (usedKeys.has(norm) || usedKeys.has(slug)) return;
    usedKeys.add(norm);
    usedKeys.add(slug);
    items.push({
      cluster,
      slug,
      primaryKeyword: norm,
      title,
      amazonProductFocus: focus,
      uniqueVisualBrief: brief,
    });
  };

  if (cluster === "raised-garden-beds") {
    const sizes = ["4x8", "4x4", "2x6", "2x8", "3x6", "2x4", "3x8", "6x3", "8x2", "l shaped", "u shaped", "round"];
    const depths = ["12 inch", "15 inch", "17 inch", "18 inch", "24 inch", "30 inch", "32 inch"];
    const materials = ["galvanized steel", "aluzinc metal", "western red cedar", "composite", "corrugated metal", "elevated wood", "resin planter", "self watering"];
    const brands = ["vego garden", "birdies", "olle", "greenes fence", "keter", "land guard", "best choice products", "vegtrug"];
    const useCases = ["for tomatoes", "for patios", "for beginners", "for seniors", "for balconies", "for slopes", "for small yards", "for root vegetables", "for herbs", "for urban gardens"];

    for (const m of materials) {
      for (const s of sizes) {
        add(
          `best ${s} ${m} raised garden bed`,
          `Best ${titleCase(s)} ${titleCase(m)} Raised Garden Beds (Tested & Compared)`,
          `${s} ${m} raised garden beds`,
          `A ${s} ${m} raised garden bed filled with rich dark soil in a residential US backyard`
        );
      }
    }
    for (const b of brands) {
      for (const d of depths) {
        add(
          `${b} ${d} raised garden bed review`,
          `${titleCase(b)} ${titleCase(d)} Raised Garden Bed Review & Soil Volume Guide`,
          `${b} ${d} raised garden beds`,
          `Close-up of a ${b} ${d} raised garden bed assembled with fresh compost mix`
        );
      }
    }
    for (const u of useCases) {
      for (const m of materials) {
        add(
          `best ${m} raised garden bed ${u}`,
          `Best ${titleCase(m)} Raised Garden Beds ${titleCase(u)}`,
          `${m} raised beds ${u}`,
          `A ${m} raised garden bed planted ${u} in a sunny US garden`
        );
      }
    }
    for (let i = 0; i < brands.length; i++) {
      for (let j = i + 1; j < brands.length; j++) {
        add(
          `${brands[i]} vs ${brands[j]} raised garden bed`,
          `${titleCase(brands[i])} vs. ${titleCase(brands[j])} Raised Garden Beds: Which Lasts Longer?`,
          `${brands[i]} and ${brands[j]} raised beds`,
          `Side-by-side backyard comparison of modular raised garden beds with flourishing vegetables`
        );
      }
    }
    for (const d of depths) {
      for (const s of sizes) {
        add(
          `best ${d} deep ${s} raised bed kit`,
          `Best ${titleCase(d)} Deep ${titleCase(s)} Raised Bed Kits & Soil Estimates`,
          `${d} deep ${s} raised bed kits`,
          `A deep ${d} ${s} raised garden bed filled to the rim with aerated vegetable soil`
        );
      }
    }
  } else if (cluster === "soil-and-amendments") {
    const products = ["raised bed soil", "organic vegetable compost", "coco coir bricks", "coarse vermiculite", "horticultural perlite", "earthworm castings", "peat moss", "pine bark fines", "mushroom compost", "mycorrhizal inoculant", "kelp meal fertilizer", "bone meal", "blood meal", "azomite rock dust", "greensand", "dolomite lime", "elemental sulfur", "alfalfa meal"];
    const contexts = ["for tomatoes", "for raised beds", "for square foot gardening", "for carrots and root crops", "for peppers", "for leafy greens", "for herbs", "for strawberries", "for blueberries", "for new metal beds", "for cedar beds", "for heavy clay", "for sandy climates", "for organic gardening", "in bulk bags"];
    for (const p of products) {
      for (const c of contexts) {
        add(
          `best ${p} ${c}`,
          `Best ${titleCase(p)} ${titleCase(c)} (Reviews & Mixing Ratios)`,
          `${p} ${c}`,
          `Rich dark ${p} being poured and blended inside a wooden raised garden bed`
        );
      }
    }
  } else if (cluster === "drip-irrigation") {
    const systems = ["drip irrigation kit", "wi fi hose timer", "soaker hose", "drip tape kit", "pressure regulator 25 psi", "1/4 inch emitter tubing", "1/2 inch poly mainline", "micro bubbler kit", "gravity fed drip kit", "battery water timer", "dual zone hose splitter", "inline drip filter", "rain barrel pump kit", "drip stake emitters", "push to connect drip fittings"];
    const targets = ["for 4x8 raised beds", "for multiple raised beds", "for vegetable gardens", "for tomatoes", "for greenhouse beds", "for patios", "for elevated planters", "for square foot gardens", "for hard water", "for low water pressure", "for 2 bed setups", "for 4 bed setups", "for 6 bed setups", "for automatic watering"];
    for (const sys of systems) {
      for (const t of targets) {
        add(
          `best ${sys} ${t}`,
          `Best ${titleCase(sys)} ${titleCase(t)} (Flow & Fit Guide)`,
          `${sys} ${t}`,
          `Neatly installed ${sys} running across dark mulched soil in a backyard raised bed`
        );
      }
    }
  } else if (cluster === "netting-and-protection") {
    const gear = ["insect netting", "bird netting", "fiberglass garden hoops", "hardware cloth gopher mesh", "40 percent shade cloth", "30 percent shade cloth", "50 percent shade cloth", "frost blanket row cover", "deer fence kit", "squirrel barrier cage", "cold frame cover", "garden fabric clips", "copper slug tape", "hail protection netting", "fleece plant cover", "galvanized wire cloche"];
    const uses = ["for 4x8 raised beds", "for cabbage moths", "for strawberries", "for tomatoes", "for lettuce in summer", "for winter greens", "for burrowing pests", "for 2x6 raised beds", "for 4x4 raised beds", "for windy backyards", "for organic gardens", "for seed beds"];
    for (const g of gear) {
      for (const u of uses) {
        add(
          `best ${g} ${u}`,
          `Best ${titleCase(g)} ${titleCase(u)} (Mesh & Fit Review)`,
          `${g} ${u}`,
          `Clean backyard raised bed fitted with ${g} protecting thriving vegetable rows`
        );
      }
    }
  } else if (cluster === "tools-and-soil-moving") {
    const tools = ["garden dump cart", "wheelbarrow", "transfer scoop shovel", "broadfork", "compost sifter", "hori hori knife", "stainless hand trowel", "garden kneeler seat", "long handle cultivator", "soil scoop", "foldable yard wagon", "flat free cart tires", "bow rake", "soil tamper", "potting bench", "canvas garden tarp"];
    const specs = ["for moving bulk soil", "for filling raised beds", "for 1200 lb loads", "for small backyards", "for seniors", "for heavy wet compost", "for uneven lawns", "for tight pathways", "for no till beds", "for spring bed prep", "for gravel paths", "for organic gardens"];
    for (const tl of tools) {
      for (const sp of specs) {
        add(
          `best ${tl} ${sp}`,
          `Best ${titleCase(tl)} ${titleCase(sp)} (Durability & Load Review)`,
          `${tl} ${sp}`,
          `A ${tl} loaded with rich dark garden compost beside a newly built raised bed`
        );
      }
    }
  } else if (cluster === "trellises-and-supports") {
    const trellises = ["arch trellis", "a frame cucumber trellis", "square tomato cage", "garden obelisk", "nylon trellis netting", "t post wire trellis", "expandable cedar trellis", "foldable pea trellis", "melon sling hammock", "tomato plant clips", "raised bed trellis brackets", "bamboo stake bundle", "arched cattle panel"];
    const crops = ["for raised beds", "for indeterminate tomatoes", "for cucumbers", "for pole beans", "for snap peas", "for squash and melons", "for 4x8 beds", "for metal raised beds", "for narrow 2x6 beds", "for windy gardens"];
    for (const tr of trellises) {
      for (const cr of crops) {
        add(
          `best ${tr} ${cr}`,
          `Best ${titleCase(tr)} ${titleCase(cr)} (Height & Stability Guide)`,
          `${tr} ${cr}`,
          `Sturdy ${tr} installed over a productive raised garden bed with climbing vines`
        );
      }
    }
  } else if (cluster === "testing-and-maintenance") {
    const gear = ["soil ph meter", "npk soil test kit", "soil moisture meter", "compost thermometer", "in bed worm composter", "tumbling composter", "food safe wood sealer", "raw linseed oil", "rain gauge", "digital soil thermometer", "water hardness test strips", "organic compost starter", "soil sample probe"];
    const contexts = ["for raised beds", "for vegetable gardens", "for testing bulk soil", "for cedar bed frames", "for accurate ph readings", "for tomatoes", "for blueberries", "for indoor seed starting", "for backyard composting", "for spring planting"];
    for (const gr of gear) {
      for (const cx of contexts) {
        add(
          `best ${gr} ${cx}`,
          `Best ${titleCase(gr)} ${titleCase(cx)} (Accuracy & Value Review)`,
          `${gr} ${cx}`,
          `Practical close-up of a ${gr} being used in dark moist raised bed soil`
        );
      }
    }
  }

  if (items.length < count) {
    throw new Error(`Cluster ${cluster} generated only ${items.length}/${count} transactional items`);
  }
  return items.slice(0, count);
}

const CLUSTER_QUOTAS = [
  ["raised-garden-beds", 300, 18],
  ["soil-and-amendments", 180, 24],
  ["drip-irrigation", 180, 14],
  ["netting-and-protection", 160, 12],
  ["tools-and-soil-moving", 160, 10],
  ["trellises-and-supports", 110, 10],
  ["testing-and-maintenance", 110, 12],
];

const allEntries = [];
let seq = 1;

for (const [cluster, transCount, infoCount] of CLUSTER_QUOTAS) {
  const transItems = generateTransactionalForCluster(cluster, transCount);
  const infoTopics = INFO_TOPICS[cluster];
  if (infoTopics.length !== infoCount) {
    throw new Error(`Cluster ${cluster} info count mismatch: ${infoTopics.length} vs ${infoCount}`);
  }

  for (const t of transItems) {
    allEntries.push({
      id: `rbf-${String(seq++).padStart(4, "0")}`,
      type: "transactional",
      cluster,
      slug: t.slug,
      primaryKeyword: t.primaryKeyword,
      searchIntentSummary: `Commercial buyer guide comparing top-rated ${t.amazonProductFocus} with specs, pros/cons, and Amazon links.`,
      title: t.title,
      targetTransactionalSlug: t.slug,
      amazonProductFocus: t.amazonProductFocus,
      targetWords: "1200-1800",
      minWords: 1100,
      requiresImage: true,
      uniqueVisualBrief: t.uniqueVisualBrief,
      status: "pending",
    });
  }

  for (let i = 0; i < infoTopics.length; i++) {
    const [kw, intent] = infoTopics[i];
    const targetTrans = transItems[i % transItems.length].slug;
    allEntries.push({
      id: `rbf-${String(seq++).padStart(4, "0")}`,
      type: "informational",
      cluster,
      slug: slugify(kw),
      primaryKeyword: kw.toLowerCase(),
      searchIntentSummary: intent,
      title: titleCase(kw),
      targetTransactionalSlug: targetTrans,
      amazonProductFocus: transItems[i % transItems.length].amazonProductFocus,
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
      status: "pending",
    });
  }
}

// Write 1 compact JSON object per line
const lines = allEntries.map((obj) => JSON.stringify(obj)).join("\n") + "\n";
fs.writeFileSync(OUT_PATH, lines, "utf8");
console.log(`Wrote ${allEntries.length} entries to ${OUT_PATH}`);
