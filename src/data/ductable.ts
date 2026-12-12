// Ductable (ducted split) ACs for /products/ductable-ac.
//
// Sources:
// - Daikin models and prices: Daikin Sky Air and PA price lists w.e.f. 1 October 2026
//   (letter of 18 Sept 2026). Prices are MRP, quoted on the page as "+ GST" at the client's
//   instruction. A set is indoor + outdoor (+ remote where the list prices it separately);
//   every set total in the list was checked against the sum of its parts.
// - Rated kW and ESP: daikinindia.com ducted range pages (Dec 2026).
// - Midea models: shop catalogue snapshot (Supabase `products`, 2026-12-08). No prices given.
// Variants with an identical price and capacity (FDBF12DRV16, FDR65FRV169, FDR130FRV1692) are left out.

export type Brand = "Daikin" | "Midea";
export type StaticClass = "low" | "mid" | "high";

export const DUCT_IMG = "/img/ductable";
export const PRICE_LIST_DATE = "1 October 2026";
export const GST_RATE = 0.18;

export interface Remote {
  id: "wired" | "wireless";
  label: string;
  parts: string;
  mrp: number;
}

const WIRED: Remote = { id: "wired", label: "Wired remote", parts: "BRC1E63", mrp: 6500 };
const WIRELESS: Remote = { id: "wireless", label: "Wireless remote", parts: "BRC4M61-6 receiver + BRC4M150W16", mrp: 7500 + 3300 };

export interface DuctFamily {
  id: string;
  brand: Brand;
  name: string;
  static: StaticClass;
  inverter: boolean;
  heatPump: boolean;
  note: string;
  image?: string;
  /** Rated external static pressure, as Daikin lists it. */
  esp?: string;
  /** Remotes priced separately in the list; empty when the remote comes with the set. */
  remotes: Remote[];
}

export const DUCT_FAMILIES: DuctFamily[] = [
  {
    id: "daikin-fdbf", brand: "Daikin", name: "FDBF", static: "low", inverter: false, heatPump: false,
    note: "Slim, cooling only, for a room or two close to the unit", image: `${DUCT_IMG}/fdbmf.webp`, remotes: [],
  },
  {
    id: "daikin-fdmf-c", brand: "Daikin", name: "FDMF · C", static: "mid", inverter: false, heatPump: false,
    note: "Fixed speed, cooling only", image: `${DUCT_IMG}/fdbmf.webp`, remotes: [],
  },
  {
    id: "daikin-fdmr", brand: "Daikin", name: "FDMR", static: "mid", inverter: false, heatPump: false,
    note: "Fixed speed, cooling only, three phase, R-410A", image: `${DUCT_IMG}/fdmr.webp`, esp: "30 Pa", remotes: [],
  },
  {
    id: "daikin-fdmfq", brand: "Daikin", name: "FDMFQ", static: "mid", inverter: true, heatPump: false,
    note: "Standard inverter, cooling only", image: `${DUCT_IMG}/fdmf.webp`, esp: "50 Pa rated, settable to 150 Pa", remotes: [WIRED, WIRELESS],
  },
  {
    id: "daikin-fdmf", brand: "Daikin", name: "FDMF · B", static: "mid", inverter: true, heatPump: false,
    note: "Inverter, cooling only; single phase right up to 4 TR", image: `${DUCT_IMG}/fdmf.webp`, esp: "50 Pa rated, settable to 150 Pa", remotes: [WIRED, WIRELESS],
  },
  {
    id: "daikin-fdma", brand: "Daikin", name: "FDMA", static: "mid", inverter: true, heatPump: true,
    note: "Inverter heat pump: cools in summer, heats in winter", image: `${DUCT_IMG}/fdma.webp`, esp: "50 Pa rated, settable to 150 Pa", remotes: [WIRED],
  },
  {
    id: "daikin-fdr", brand: "Daikin", name: "FDR", static: "high", inverter: false, heatPump: false,
    note: "Fixed speed, three phase, wired remote; 10.8 and 16.7 TR run on two outdoor units", image: `${DUCT_IMG}/fdr.webp`, esp: "50–80 Pa rated", remotes: [],
  },
  {
    id: "daikin-fdkr", brand: "Daikin", name: "FDKR · BV", static: "high", inverter: true, heatPump: false,
    note: "Inverter scroll, three phase, wired remote; BMS ready", image: `${DUCT_IMG}/fdkr.webp`, esp: "50–60 Pa rated", remotes: [],
  },
  { id: "midea-mid-fixed", brand: "Midea", name: "Mid static", static: "mid", inverter: false, heatPump: false, note: "Fixed speed", remotes: [] },
  { id: "midea-mid-inv", brand: "Midea", name: "Mid static inverter", static: "mid", inverter: true, heatPump: false, note: "Inverter", remotes: [] },
  { id: "midea-high-fixed", brand: "Midea", name: "High static", static: "high", inverter: false, heatPump: false, note: "Fixed speed, three phase; twin circuit from 10 TR", remotes: [] },
  { id: "midea-high-inv", brand: "Midea", name: "High static inverter", static: "high", inverter: true, heatPump: false, note: "Inverter, three phase", remotes: [] },
];

export interface DuctModel {
  /** Unique key; also the anchor id. */
  id: string;
  /** Shop page, when the shop lists the model. */
  slug?: string;
  family: string;
  model: string;
  outdoor?: string;
  outdoorCount?: number;
  tr: number;
  /** Rated cooling, kW, where the maker lists it. */
  kw?: number;
  refrigerant: string;
  phase: 1 | 3;
  twin?: boolean;
  /** Daikin MRP (₹, before GST): indoor unit and outdoor unit(s) together. */
  mrp?: { indoor: number; outdoor: number };
}

type Row = [id: string, slug: string | undefined, model: string, outdoor: string, tr: number, kw: number | undefined, phase: 1 | 3, indoor: number, outdoor: number, count?: number];
const daikin = (family: string, refrigerant: string, rows: Row[]): DuctModel[] =>
  rows.map(([id, slug, model, outdoor, tr, kw, phase, indoor, out, count]) => ({
    id, slug, family, model, outdoor, tr, kw, phase, refrigerant,
    ...(count ? { outdoorCount: count, twin: true } : {}),
    mrp: { indoor, outdoor: out * (count ?? 1) },
  }));

export const DUCT_MODELS: DuctModel[] = [
  ...daikin("daikin-fdbf", "R32", [
    ["fdbf12crv16", "daikin-fdbf-fdbf12crv16", "FDBF12CRV16", "RGF12CRV16", 1, 3.52, 1, 25900, 28200],
    ["fdbf18crv16", "daikin-fdbf-fdbf18crv16", "FDBF18CRV16", "RGF18CRV16", 1.5, 5.27, 1, 26500, 30100],
    ["fdbf24crv16", "daikin-fdbf-fdbf24crv16", "FDBF24CRV16", "RGF24CRV16", 2, 7.03, 1, 26700, 47000],
  ]),
  ...daikin("daikin-fdmf-c", "R32", [
    ["fdmf30crv16", "daikin-fdmf-fdmf30crv16", "FDMF30CRV16", "RGF30CRV16", 2.5, 8.79, 1, 31200, 64800],
    ["fdmf36crv16", "daikin-fdmf-fdmf36crv16", "FDMF36CRV16", "RGF36CRV16", 3, 10.55, 1, 35800, 67900],
    ["fdmf42crv16", undefined, "FDMF42CRV16", "RGF42CRY16", 3.5, 12.31, 3, 36300, 77800],
    ["fdmf48crv16", undefined, "FDMF48CRV16", "RGF48CRY16", 4, 14.06, 3, 44500, 82300],
  ]),
  ...daikin("daikin-fdmr", "R410A", [["fdmr36erv16", undefined, "FDMR36ERV16", "RR36ERY16", 3, 10.54, 3, 28600, 62000]]),
  ...daikin("daikin-fdmfq", "R32", [
    ["fdmfq50cv16", "daikin-fdmfq-fdmfq50cv16", "FDMFQ50CV16", "RZDMFQ50CV16", 1.42, 5, 1, 41500, 39200],
    ["fdmfq71av16", "daikin-fdmfq-fdmfq71av16", "FDMFQ71AV16", "RZMFQ71AV16", 2.02, 7.1, 1, 42500, 47500],
    ["fdmfq90av16", "daikin-fdmfq-fdmfq90av16", "FDMFQ90AV16", "RZMFQ90AV16", 2.56, 9, 1, 50700, 67400],
    ["fdmfq100av16", "daikin-fdmfq-fdmfq100av16", "FDMFQ100AV16", "RZMFQ100AV16", 2.99, 10.5, 1, 53100, 84400],
    ["fdmfq125av16", undefined, "FDMFQ125AV16", "RZMFQ125AY16", 3.55, 12.5, 3, 57000, 99700],
    ["fdmfq140av16", undefined, "FDMFQ140AV16", "RZMFQ140AY16", 3.98, 14, 3, 66400, 118100],
  ]),
  ...daikin("daikin-fdmf", "R32", [
    ["fdmf50brv16", "daikin-fdmf-fdmf50brv16", "FDMF50BRV16", "RZMF50BRV16", 1.48, 5.2, 1, 38000, 48300],
    ["fdmf71brv16", "daikin-fdmf-fdmf71brv16", "FDMF71BRV16", "RZMF71BRV16", 2, 7.1, 1, 39100, 56900],
    ["fdmf90brv16", "daikin-fdmf-fdmf90brv16", "FDMF90BRV16", "RZMF90BRV16", 2.56, 9, 1, 41800, 82300],
    ["fdmf100brv16", "daikin-fdmf-fdmf100brv16", "FDMF100BRV16", "RZMF100BRV16", 2.99, 10.5, 1, 43900, 100600],
    ["fdmf125brv16", "daikin-fdmf-fdmf125brv16", "FDMF125BRV16", "RZMF125BRV16", 3.55, 12.5, 1, 52500, 112400],
    ["fdmf140brv16", "daikin-fdmf-fdmf140brv16", "FDMF140BRV16", "RZMF140BRV16", 3.98, 14, 1, 66400, 121000],
    ["fdmf125brv16-3ph", undefined, "FDMF125BRV16", "RZMF125BRY16", 3.55, 12.5, 3, 52500, 117400],
    ["fdmf140brv16-3ph", undefined, "FDMF140BRV16", "RZMF140BRY16", 3.98, 14, 3, 66400, 126300],
  ]),
  ...daikin("daikin-fdma", "R32", [
    ["fdma50av16", "daikin-fdma-fdma50av16", "FDMA50AV16", "RZA50AV16", 1.42, 5, 1, 47900, 48300],
    ["fdma71av16", "daikin-fdma-fdma71av16", "FDMA71AV16", "RZA71AV16", 2.02, 7.1, 1, 44300, 67200],
    ["fdma100av16", undefined, "FDMA100AV16", "RZA100AV16", 2.99, 10.5, 1, 51300, 133400],
    ["fdma125av16", "daikin-fdma-fdma125av16", "FDMA125AV16", "RZA125AV16", 3.55, 12.5, 1, 51900, 139300],
    ["fdma140av16", "daikin-fdma-fdma140av16", "FDMA140AV16", "RZA140AV16", 3.98, 14, 1, 64500, 152500],
  ]),
  ...daikin("daikin-fdr", "R410A", [
    ["fdr65frv16", "daikin-fdr-frv-fdr65frv16", "FDR65FRV16", "RR65FRY16", 5.5, 19.3, 3, 55000, 100800],
    ["fdr100frv16", "daikin-fdr-frv-fdr100frv16", "FDR100FRV16", "RR100FRY16", 8.5, 29.9, 3, 69200, 144000],
    ["fdr130frv162", undefined, "FDR130FRV162", "RR65FRY16", 10.8, 38, 3, 93700, 100800, 2],
    ["fdr130frv16", "daikin-fdr-frv-fdr130frv16", "FDR130FRV16", "RR130FRY16", 11, 38.7, 3, 93200, 177600],
    ["fdr200fry16", "daikin-fdr-frv-fdr200fry16", "FDR200FRY16", "RR100FRY16", 16.7, 58, 3, 130600, 144000, 2],
  ]),
  ...daikin("daikin-fdkr", "R410A", [
    ["fdkr200bv16", "daikin-fdkr-bv-fdkr200bv16", "FDKR200BV16", "RZR200BY16", 5.5, 19.35, 3, 46800, 153100],
    ["fdkr300bv16", "daikin-fdkr-bv-fdkr300bv16", "FDKR300BV16", "RZR300BY16", 8.5, 29.89, 3, 67400, 210400],
    ["fdkr400bv16", "daikin-fdkr-bv-fdkr400bv16", "FDKR400BV16", "RZR400BY16", 11, 38.69, 3, 86500, 270300],
  ]),
  // Midea: shop snapshot, no list prices.
  { id: "midea-mid-fixed-1-5", slug: "midea-fixed-speed-ductable-1-5-ton-mmsi018wy0cr3s", family: "midea-mid-fixed", model: "MMSI018WY0CR3S", tr: 1.5, kw: 5.28, refrigerant: "R32", phase: 1 },
  { id: "midea-mid-inv-1-5", slug: "midea-inverter-ductable-1-5-ton-mmsi018wy0cr3s", family: "midea-mid-inv", model: "MMSI018WY0CR3S", tr: 1.5, kw: 5.28, refrigerant: "R32", phase: 1 },
  { id: "midea-mid-inv-2", slug: "midea-inverter-ductable-2-ton-mms1024wy0cr3s", family: "midea-mid-inv", model: "MMS1024WY0CR3S", tr: 2, kw: 7.03, refrigerant: "R32", phase: 1 },
  { id: "midea-mid-fixed-2", slug: "midea-fixed-speed-ductable-2-ton-mms1024wy0cr3s", family: "midea-mid-fixed", model: "MMS1024WY0CR3S", tr: 2, kw: 7.03, refrigerant: "R32", phase: 1 },
  { id: "midea-mid-inv-3", slug: "midea-inverter-ductable-3-ton-mms1036wy0cr3t", family: "midea-mid-inv", model: "MMS1036WY0CR3T", tr: 3, kw: 10.55, refrigerant: "R32", phase: 3 },
  { id: "midea-mid-fixed-3", slug: "midea-fixed-speed-ductable-3-ton-mmsi036wy0cr3t", family: "midea-mid-fixed", model: "MMSI036WY0CR3T", tr: 3, kw: 10.55, refrigerant: "R410A", phase: 3 },
  { id: "midea-mid-fixed-3-8", slug: "midea-fixed-speed-ductable-3-8-ton-mms1048wy0cr3t", family: "midea-mid-fixed", model: "MMS1048WY0CR3T", tr: 3.8, kw: 13.36, refrigerant: "R410A", phase: 3 },
  { id: "midea-mid-inv-4", slug: "midea-inverter-ductable-4-ton-mms1048wy0cr3t", family: "midea-mid-inv", model: "MMS1048WY0CR3T", tr: 4, kw: 14.07, refrigerant: "R32", phase: 3 },
  { id: "midea-high-fixed-5", slug: "midea-non-inverter-ductable-5-ton-mhas060ws0cr4t", family: "midea-high-fixed", model: "MHAS060WS0CR4T", tr: 5, kw: 17.59, refrigerant: "R410A", phase: 3 },
  { id: "midea-high-fixed-5-5", slug: "midea-non-inverter-ductable-5-5-ton-mhas066ws0cr4t", family: "midea-high-fixed", model: "MHAS066WS0CR4T", tr: 5.5, kw: 19.34, refrigerant: "R410A", phase: 3 },
  { id: "midea-high-inv-5-5", slug: "midea-inverter-ductable-5-5-ton-mms1060wy0cr4t", family: "midea-high-inv", model: "MMS1060WY0CR4T", tr: 5.5, kw: 19.34, refrigerant: "R410A", phase: 3 },
  { id: "midea-high-fixed-7", slug: "midea-non-inverter-ductable-7-ton-mhas084ws0cr4t", family: "midea-high-fixed", model: "MHAS084WS0CR4T", tr: 7, kw: 24.62, refrigerant: "R410A", phase: 3 },
  { id: "midea-high-inv-8-5", slug: "midea-inverter-ductable-8-5-ton-mms1086wy0cr4t", family: "midea-high-inv", model: "MMS1086WY0CR4T", tr: 8.5, kw: 29.89, refrigerant: "R410A", phase: 3 },
  { id: "midea-high-fixed-8-5", slug: "midea-non-inverter-ductable-8-5-ton-mhas102ws0cr4t", family: "midea-high-fixed", model: "MHAS102WS0CR4T", tr: 8.5, kw: 29.89, refrigerant: "R410A", phase: 3 },
  { id: "midea-high-fixed-10", slug: "midea-non-inverter-ductable-10-ton-twin-mhas0120ws0cr4t", family: "midea-high-fixed", model: "MHAS0120WS0CR4T", tr: 10, kw: 35.17, refrigerant: "R410A", phase: 3, twin: true },
  { id: "midea-high-fixed-10-5", slug: "midea-non-inverter-ductable-10-5-ton-mhas0126ws0cr4t", family: "midea-high-fixed", model: "MHAS0126WS0CR4T", tr: 10.5, kw: 36.93, refrigerant: "R410A", phase: 3 },
  { id: "midea-high-fixed-11", slug: "midea-non-inverter-ductable-11-ton-twin-mhas0132ws0cr4t", family: "midea-high-fixed", model: "MHAS0132WS0CR4T", tr: 11, kw: 38.69, refrigerant: "R410A", phase: 3, twin: true },
  { id: "midea-high-fixed-14", slug: "midea-non-inverter-ductable-14-ton-twin-mhas0168ws0cr4t", family: "midea-high-fixed", model: "MHAS0168WS0CR4T", tr: 14, kw: 49.24, refrigerant: "R410A", phase: 3, twin: true },
  { id: "midea-high-fixed-16", slug: "midea-non-inverter-ductable-16-ton-twin-mhas0192ws0cr4t", family: "midea-high-fixed", model: "MHAS0192WS0CR4T", tr: 16, kw: 56.27, refrigerant: "R410A", phase: 3, twin: true },
];

export const familyOf = (m: DuctModel) => DUCT_FAMILIES.find((f) => f.id === m.family)!;
export const KW_PER_TR = 3.517;
export const MAX_TR = Math.max(...DUCT_MODELS.map((m) => m.tr));
export const MIN_TR = Math.min(...DUCT_MODELS.map((m) => m.tr));

/** Set MRP before GST: indoor + outdoor + the chosen remote (if priced separately). */
export const setMrp = (m: DuctModel, remote?: Remote) => (m.mrp ? m.mrp.indoor + m.mrp.outdoor + (remote?.mrp ?? 0) : undefined);
/** The lowest set MRP for a model (cheapest remote option). */
export const lowestMrp = (m: DuctModel) => {
  const f = familyOf(m);
  return setMrp(m, f.remotes.length ? f.remotes.reduce((a, b) => (a.mrp <= b.mrp ? a : b)) : undefined);
};
export const PRICED_MODELS = DUCT_MODELS.filter((m) => m.mrp);
export const LOWEST_SET_MRP = Math.min(...PRICED_MODELS.map((m) => lowestMrp(m)!));

/* ── Static pressure classes ──────────────────────────────────────────────── */

export const STATIC_CLASSES: Record<StaticClass, { label: string; reach: string; text: string; suits: string; image: string }> = {
  low: {
    label: "Low static",
    reach: "Same room or the next one",
    text: "A gentle fan for short ducts: a plenum and a few grilles close to the unit.",
    suits: "Bedrooms, cabins, small shops",
    image: `${DUCT_IMG}/fdbmf.webp`,
  },
  mid: {
    label: "Mid static",
    reach: "A few rooms away",
    text: "Enough push for a branched duct to several rooms through a false ceiling. Daikin's inverter models are rated at 50 Pa and can be set up to 150 Pa.",
    suits: "Villas, offices, clinics, showrooms",
    image: `${DUCT_IMG}/fdmf.webp`,
  },
  high: {
    label: "High static",
    reach: "Across a hall or a floor",
    text: "A big fan for long ducts, many bends and big halls. 5.5 TR and up, three phase.",
    suits: "Banquets, restaurants, auditoriums, sheds",
    image: `${DUCT_IMG}/fdr.webp`,
  },
};

/* ── Thumb-rule sizer ─────────────────────────────────────────────────────── */
// Field rules of thumb for West UP summers, for a first estimate only. The survey replaces
// this with a heat-load calculation.

export const USES = [
  { id: "home", label: "Home / villa", sqftPerTr: 120, perPerson: 0 },
  { id: "office", label: "Office", sqftPerTr: 110, perPerson: 0 },
  { id: "showroom", label: "Showroom", sqftPerTr: 90, perPerson: 0 },
  { id: "restaurant", label: "Restaurant", sqftPerTr: 100, perPerson: 0.04 },
  { id: "banquet", label: "Banquet hall", sqftPerTr: 110, perPerson: 0.04 },
] as const;
export type UseId = (typeof USES)[number]["id"];

export const EXPOSURES = [
  { id: "top", label: "Top floor / roof above", factor: 1.15 },
  { id: "mid", label: "Floor above it", factor: 1 },
  { id: "shaded", label: "Shaded / basement", factor: 0.9 },
] as const;
export type ExposureId = (typeof EXPOSURES)[number]["id"];

/* ── Air distribution hardware ────────────────────────────────────────────── */
// Photos and product facts: Air Master (airmaster.co.in). Uses are our field practice.

export const AIR_IMG = "/img/air-distribution";

export interface Hardware {
  id: string;
  name: string;
  image: string;
  model?: string;
  text: string;
  where: string;
}

export const HARDWARE_GROUPS: { id: string; label: string; lead: string; items: Hardware[] }[] = [
  {
    id: "supply",
    label: "Supply",
    lead: "Where the cold air comes out. Chosen for the ceiling, the throw and the look.",
    items: [
      { id: "sq4", name: "Square ceiling diffuser", image: `${AIR_IMG}/sq4.webp`, text: "Four-way throw from one square face that sits in a ceiling tile or gypsum cut-out.", where: "Offices, clinics, classrooms" },
      { id: "slot", name: "Linear slot diffuser", image: `${AIR_IMG}/slot.webp`, text: "One or more narrow slots that run along the ceiling line and almost disappear.", where: "Showrooms, lobbies, homes with designer ceilings" },
      { id: "lbg", name: "Linear bar grille", image: `${AIR_IMG}/lbg.webp`, model: "ALBG", text: "Extruded aluminium with fixed aerofoil bars at 0–45°. Supply or return, in walls, bulkheads or ceilings.", where: "Jewellery showrooms, bulkheads, cove ceilings" },
      { id: "ddg", name: "Double deflection grille", image: `${AIR_IMG}/ddg.webp`, text: "Two sets of adjustable blades, so the air can be aimed up, down and sideways.", where: "Side-wall supply, bulkheads, shops" },
      { id: "round", name: "Round diffuser", image: `${AIR_IMG}/round.webp`, text: "Concentric cones spread the air in a full circle from a round neck.", where: "Exposed ducts, halls, factories" },
      { id: "swirl", name: "Swirl diffuser", image: `${AIR_IMG}/swirl.webp`, text: "Radial vanes spin the air so it mixes fast, which lets it work from a high ceiling.", where: "Double-height lobbies, atriums" },
    ],
  },
  {
    id: "throw",
    label: "Long throw",
    lead: "For spaces too tall or too wide for ceiling diffusers: the air is thrown across the room.",
    items: [
      { id: "nozzle", name: "Jet nozzle, eye-ball type", image: `${AIR_IMG}/nozzle.webp`, text: "A swivelling nozzle that throws a tight jet a long way, aimed by hand during balancing.", where: "Banquet halls, auditoriums, gyms" },
      { id: "drum", name: "Drum louvre", image: `${AIR_IMG}/drum.webp`, text: "A rotating drum of blades mounted on the duct side, aimed up or down for long horizontal throw.", where: "Halls with exposed ducts, sheds, warehouses" },
      { id: "jetdiff", name: "Jet diffuser", image: `${AIR_IMG}/jetdiff.webp`, text: "Adjustable cones switch between a long jet for cooling and a wide spread for heating.", where: "High ceilings with winter heating" },
    ],
  },
  {
    id: "return",
    label: "Return & fresh air",
    lead: "Air has to get back to the unit, or the room pressurises and the far end stays warm.",
    items: [
      { id: "egg", name: "Egg crate grille", image: `${AIR_IMG}/egg.webp`, text: "An open aluminium grid with very little resistance, the usual face for return air.", where: "Return air in the false ceiling" },
      { id: "fal", name: "Fresh air louvre", image: `${AIR_IMG}/fal.webp`, text: "Weather louvre on an outside wall that lets fresh air in and keeps rain out.", where: "Fresh-air intake to the unit or an AHU" },
    ],
  },
  {
    id: "ceiling",
    label: "Inside the ceiling",
    lead: "The parts you never see, and the ones that decide whether the system is quiet and balanced.",
    items: [
      { id: "plenum", name: "Plenum box", image: `${AIR_IMG}/plenum.webp`, model: "APB-R", text: "Galvanised steel box (24, 22 or 20 gauge) behind a diffuser, with a spigot for the duct and optional insulation and damper.", where: "Behind every slot and linear diffuser" },
      { id: "vcd", name: "Volume control damper", image: `${AIR_IMG}/vcd.webp`, model: "AVCD-AL", text: "Low-leakage aluminium damper with opposed aerofoil blades, set during balancing so each branch gets its share.", where: "On each duct branch" },
      { id: "attn", name: "Sound attenuator", image: `${AIR_IMG}/attn.webp`, text: "Galvanised casing with acoustic baffles that soaks up fan noise before it reaches the room.", where: "Bedrooms, boardrooms, auditoriums" },
      { id: "access", name: "Access door", image: `${AIR_IMG}/access.webp`, model: "AAD-AL", text: "Aluminium frame and door with a spring latch, set into the false ceiling under the unit and dampers.", where: "Under every ductable, for service" },
    ],
  },
];

/* ── What a ductable job includes (from our own itemised quotations) ──────── */

export const QUOTE_SCOPE = [
  { item: "Daikin ductable set", detail: "Indoor, outdoor and remote at the list price shown here" },
  { item: "Installation and commissioning", detail: "Per machine, including testing" },
  { item: "GI ducting, factory fabricated", detail: "Tata, Jindal or SAIL sheet; vanes and collars measured in. About 4 m² of duct per TR" },
  { item: "Acoustic lining", detail: "Open-cell lining near the unit to cut fan noise" },
  { item: "Duct insulation", detail: "XLPE: Aeroflex, A-Flex or Armacell" },
  { item: "Grilles and diffusers", detail: "Powder-coated aluminium, by area" },
  { item: "Volume control dampers and canvas connection", detail: "For balancing and to stop vibration reaching the duct" },
  { item: "Refrigerant piping", detail: "Insulated copper, by running metre" },
  { item: "Indoor–outdoor cabling", detail: "4-core: Polycab, Havells or V-Guard" },
];
export const DUCT_M2_PER_TR = 4;

/* ── AHU on a ductable outdoor unit ───────────────────────────────────────── */
// Citizen Industries (Daikin group since 2021) AHU catalogue, Type D (DIDW): mixing chamber,
// pre-filter, cooling coil, heating coil, DIDW fan; 43 mm double-skin panels. Dimensions in mm.

export const CITIZEN_TYPE_D: { cmh: number; l: number; w: number; h: number }[] = [
  { cmh: 1700, l: 2136, w: 886, h: 786 },
  { cmh: 2550, l: 2136, w: 886, h: 786 },
  { cmh: 3400, l: 2186, w: 936, h: 786 },
  { cmh: 5100, l: 2286, w: 1086, h: 936 },
  { cmh: 6800, l: 2336, w: 1356, h: 936 },
  { cmh: 10200, l: 2536, w: 1386, h: 1236 },
  { cmh: 13600, l: 2636, w: 1586, h: 1386 },
  { cmh: 17000, l: 2736, w: 1681, h: 1586 },
];

/** Fixed-speed Daikin condensing units that can run a DX coil, with their outdoor-unit MRP. */
export const AHU_OUTDOORS = [
  { model: "RR36ERY16", tr: 3, mrp: 62000 },
  { model: "RR65FRY16", tr: 5.5, mrp: 100800 },
  { model: "RR100FRY16", tr: 8.5, mrp: 144000 },
  { model: "RR130FRY16", tr: 11, mrp: 177600 },
];
export const CFM_PER_TR = 400;
export const CMH_PER_CFM = 1.699;

/* ── FAQ ──────────────────────────────────────────────────────────────────── */

export const DUCTABLE_FAQS = [
  {
    q: "What is a ductable AC?",
    a: "A split AC whose indoor unit hides above the false ceiling and pushes air through ducts to grilles in one or more rooms. You see only the grilles; the outdoor unit sits on the roof or a ledge as usual.",
  },
  {
    q: "What does a Daikin ductable cost?",
    a: `At Daikin's list price from ${PRICE_LIST_DATE}, a set (indoor, outdoor and remote) starts at ₹54,100 + GST for a 1 TR FDBF and goes to ₹4,18,600 + GST for the 16.7 TR FDR. Ducting, grilles, piping and installation are extra and depend on the duct run, so we quote them after the site survey.`,
  },
  {
    q: "What do low, mid and high static mean?",
    a: "Static pressure is how hard the indoor fan can push against the ducts, bends, filters and grilles. Low static suits short ducts in the same room, mid static a branched duct to several rooms, and high static long runs and big halls.",
  },
  {
    q: "Ductable or VRV?",
    a: "A ductable gives one temperature for everything it serves, which suits a hall, a showroom or open office. When many rooms each need their own temperature and on/off, a VRV with an indoor unit per room is the better fit, and it saves more at part load.",
  },
  {
    q: "Can an AHU run on a ductable outdoor unit?",
    a: "Yes. When a space needs more fresh air, finer filters or a bigger fan than a ductable indoor unit has, we fit a DX air handling unit and run it on Daikin RR condensing units, one or two per AHU. For inverter control we use a VRV outdoor unit with an AHU kit instead.",
  },
  {
    q: "Inverter or fixed-speed ductable?",
    a: "Inverter models slow down instead of switching on and off, so they hold temperature more closely and use less power when the space isn't full. Fixed-speed units cost less to buy and suit spaces that run flat out when in use, like banquet halls.",
  },
  {
    q: "How much false-ceiling space does a ductable need?",
    a: "Enough for the indoor unit, the ducts, insulation and a slope for the drain, plus an access door for servicing. It depends on the model and the duct route, so we measure it on the site survey before you finalise the ceiling height.",
  },
];
