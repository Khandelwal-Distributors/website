// Ceiling cassette ACs for /products/cassette-ac.
//
// Sources:
// - Models and prices: Daikin Sky Air price list w.e.f. 1 October 2026 (letter of 18 Sept 2026).
//   Prices are MRP before GST, quoted on the page as "+ GST" at the client's instruction.
//   A set is indoor + outdoor + decoration panel + remote; every set total in the list was
//   checked against the sum of its parts. Star ratings are as printed in the list.
// - Ceiling heights, flow patterns, drain lift, panel and casing sizes, fresh-air and
//   branch-duct limits: Daikin cassette brochure (round flow, compact multi-flow and 3x3
//   cassette chapters) and daikinindia.com cassette pages (Dec 2026).

import { GST_RATE, KW_PER_TR, PRICE_LIST_DATE } from "./ductable";

export { GST_RATE, KW_PER_TR, PRICE_LIST_DATE };

export const CAS_IMG = "/img/cassette";

export type CassetteShape = "round" | "compact" | "oneway" | "surround";

export interface Remote {
  id: "wired" | "wireless";
  label: string;
  parts: string;
  mrp: number;
}

const WIRED: Remote = { id: "wired", label: "Wired remote", parts: "BRC1E63", mrp: 6500 };
const wireless = (receiver: string, receiverMrp: number, handset: string): Remote => ({
  id: "wireless",
  label: "Wireless remote",
  parts: `${receiver} receiver + ${handset}`,
  mrp: receiverMrp + 1000,
});
const ROUND_WIRELESS = wireless("BRC7M632F-6", 5700, "BRC91A152");

export interface CassetteFamily {
  id: string;
  name: string;
  shape: CassetteShape;
  inverter: boolean;
  heatPump: boolean;
  note: string;
  image: string;
  panel: { model: string; mrp: number; size: string };
  /** Remotes priced separately in the list; empty when the remote comes with the set. */
  remotes: Remote[];
}

const ROUND_PANEL = { model: "BYCQ125EAF6", mrp: 14000, size: "950 × 950 mm" };
const ONEWAY_PANEL = { model: "BYKQ63AHW", mrp: 33800, size: "1,390 × 595 mm" };

export const CAS_FAMILIES: CassetteFamily[] = [
  {
    id: "fcmf-cv", name: "FCMF · CV", shape: "round", inverter: true, heatPump: false,
    note: "5-star inverter round flow, cooling only: the lowest running cost in the range",
    image: `${CAS_IMG}/round-flow.webp`, panel: ROUND_PANEL, remotes: [ROUND_WIRELESS, WIRED],
  },
  {
    id: "fcfq", name: "FCFQ", shape: "round", inverter: true, heatPump: false,
    note: "3-star inverter round flow, cooling only: inverter comfort at the lowest set price",
    image: `${CAS_IMG}/round-flow.webp`, panel: ROUND_PANEL, remotes: [ROUND_WIRELESS, WIRED],
  },
  {
    id: "fca", name: "FCA", shape: "round", inverter: true, heatPump: true,
    note: "Inverter heat pump round flow: cools in summer, heats in a Bareilly winter",
    image: `${CAS_IMG}/round-flow-hp.webp`, panel: ROUND_PANEL, remotes: [ROUND_WIRELESS, WIRED],
  },
  {
    id: "fcqf", name: "FCQF", shape: "surround", inverter: false, heatPump: false,
    note: "Fixed speed 3x3 cassette, cooling only, wireless remote in the box; corner vents add surround airflow",
    image: `${CAS_IMG}/surround.webp`, panel: { model: "BYCQ48EAF6", mrp: 9700, size: "950 × 950 mm" }, remotes: [],
  },
  {
    id: "fffq", name: "FFFQ", shape: "compact", inverter: true, heatPump: false,
    note: "3-star inverter compact multi-flow that drops into a 600 × 600 mm grid ceiling tile",
    image: `${CAS_IMG}/compact.webp`, panel: { model: "BYFQ60CBW-6", mrp: 18300, size: "700 × 700 mm" },
    remotes: [wireless("BRC7M530W6", 9400, "BRC91A152")],
  },
  {
    id: "fkcaq", name: "FKCAQ / FKCF", shape: "oneway", inverter: true, heatPump: false,
    note: "1-way cassette, cooling only: a slim body for shallow ceilings, blowing one way along the room",
    image: `${CAS_IMG}/one-way.webp`, panel: ONEWAY_PANEL, remotes: [wireless("BRC63AV", 5200, "BRC91A157"), WIRED],
  },
  {
    id: "fkaq", name: "FKAQ / FKCA", shape: "oneway", inverter: true, heatPump: true,
    note: "1-way cassette with heating, for a shallow ceiling that also needs winter heat",
    image: `${CAS_IMG}/one-way.webp`, panel: ONEWAY_PANEL, remotes: [wireless("BRC63AV", 5200, "BRC91A152"), WIRED],
  },
];

export interface CassetteModel {
  /** Unique key; also the anchor id. */
  id: string;
  /** Shop page, when the shop lists the model. */
  slug?: string;
  family: string;
  model: string;
  outdoor: string;
  tr: number;
  star: number;
  phase: 1 | 3;
  /** Daikin MRP (₹, before GST). */
  mrp: { indoor: number; outdoor: number };
}

type Row = [id: string, slug: string | undefined, model: string, outdoor: string, tr: number, star: number, phase: 1 | 3, indoor: number, outdoor: number];
const rows = (family: string, list: Row[]): CassetteModel[] =>
  list.map(([id, slug, model, outdoor, tr, star, phase, indoor, out]) => ({ id, slug, family, model, outdoor, tr, star, phase, mrp: { indoor, outdoor: out } }));

export const CAS_MODELS: CassetteModel[] = [
  ...rows("fcmf-cv", [
    ["fcmf50cv16", "daikin-fcmf-cv-fcmf50cv16", "FCMF50CV16", "RZCMF50CV16", 1.51, 5, 1, 30400, 64600],
    ["fcmf71cv16", "daikin-fcmf-cv-fcmf71cv16", "FCMF71CV16", "RZCMF71CV16", 1.95, 5, 1, 36300, 68000],
    ["fcmf100cv16", "daikin-fcmf-cv-fcmf100cv16", "FCMF100CV16", "RZCMF100CV16", 2.99, 5, 1, 46800, 102100],
    ["fcmf125cv16", "daikin-fcmf-cv-fcmf125cv16", "FCMF125CV16", "RZCMF125CV16", 3.55, 5, 1, 49700, 130200],
    ["fcmf140cv169", "daikin-fcmf-cv-fcmf140cv169", "FCMF140CV169", "RZCMF140CV16", 3.98, 5, 1, 50800, 132400],
    ["fcmf125cv16-3ph", "daikin-fcmf-cv-fcmf125cv16-3-phase", "FCMF125CV16", "RZCMF125CY16", 3.55, 5, 3, 49700, 135300],
    ["fcmf140cv169-3ph", "daikin-fcmf-cv-fcmf140cv169-3-phase", "FCMF140CV169", "RZCMF140CY16", 3.98, 5, 3, 50800, 137800],
  ]),
  ...rows("fcfq", [
    ["fcfq50cv16", "daikin-fcfq-fcfq50cv16", "FCFQ50CV16", "RZCFQ50CV16", 1.42, 3, 1, 24800, 41900],
    ["fcfq71cv16", "daikin-fcfq-fcfq71cv16", "FCFQ71CV16", "RZCFQ71CV16", 2.02, 3, 1, 27200, 51900],
    ["fcfq90cv16", "daikin-fcfq-fcfq90cv16", "FCFQ90CV16", "RZCFQ90CV16", 2.56, 3, 1, 37500, 79200],
    ["fcfq100cv16", "daikin-fcfq-fcfq100cv16", "FCFQ100CV16", "RZCFQ100CV16", 2.99, 3, 1, 39600, 83000],
    ["fcfq125cv16", "daikin-fcfq-fcfq125cv16", "FCFQ125CV16", "RZCFQ125CY16", 3.55, 3, 3, 40300, 111500],
    ["fcfq140cv16", "daikin-fcfq-fcfq140cv16", "FCFQ140CV16", "RZCFQ140CY16", 3.98, 3, 3, 41400, 113400],
  ]),
  ...rows("fca", [
    ["fca50av16", "daikin-fca-fca50av16", "FCA50AV16", "RZCA50AV16", 1.42, 3, 1, 45000, 48300],
    ["fca71av16", "daikin-fca-fca71av16", "FCA71AV16", "RZCA71AV16", 2, 3, 1, 37000, 67200],
    ["fca100av16", "daikin-fca-fca100av16", "FCA100AV16", "RZCA100AV16", 2.99, 4, 1, 37100, 133400],
    ["fca125av16", "daikin-fca-fca125av16", "FCA125AV16", "RZCA125AV16", 3.55, 4, 1, 37200, 139300],
    ["fca140av16", "daikin-fca-fca140av16", "FCA140AV16", "RZCA140AV16", 3.98, 3, 1, 41000, 152500],
  ]),
  ...rows("fcqf", [
    ["fcqf18cv16", "daikin-fcqf-fcqf18cv16", "FCQF18CV16", "RGVF18CV16", 1.51, 2, 1, 34900, 40800],
    ["fcqf18arv16", "daikin-fcqf-a-fcqf18arv16", "FCQF18ARV16", "RGVF18ASV16", 1.51, 1, 1, 33200, 38800],
    ["fcqf24arv16", "daikin-fcqf-a-fcqf24arv16", "FCQF24ARV16", "RGVF24ASV16", 2, 1, 1, 34400, 47000],
    ["fcqf30arv16", "daikin-fcqf-a-fcqf30arv16", "FCQF30ARV16", "RGVF30ASV16", 2.5, 1, 1, 35400, 64600],
    ["fcqf36arv16", "daikin-fcqf-a-fcqf36arv16", "FCQF36ARV16", "RGVF36ASV16", 2.99, 1, 1, 39700, 86700],
    ["fcqf42cv16", "daikin-fcqf-fcqf42cv16", "FCQF42CV16", "RGVF42CY16", 3.55, 1, 3, 41600, 105100],
    ["fcqf48crv16", "daikin-fcqf-fcqf48crv16", "FCQF48CRV16", "RGVF48CRY16", 3.75, 1, 3, 46200, 109300],
  ]),
  ...rows("fffq", [
    ["fffq50cv16", "daikin-fffq-fffq50cv16", "FFFQ50CV16", "RZFFQ50CV16", 1.42, 3, 1, 43500, 41800],
    ["fffq60cv16", "daikin-fffq-fffq60cv16", "FFFQ60CV16", "RZFFQ60CV16", 1.8, 3, 1, 44500, 53300],
  ]),
  ...rows("fkcaq", [
    ["fkcaq50av16", "daikin-fkcaq-fkcaq50av16", "FKCAQ50AV16", "RZVFQ50ARV16", 1.42, 2, 1, 41100, 43600],
    ["fkcaq71av16", "daikin-fkcaq-fkcaq71av16", "FKCAQ71AV16", "RZVFQ71ARV16", 1.99, 2, 1, 45300, 51800],
    ["fkcf71crv16", "daikin-fkcaq-fkcf71crv16", "FKCF71CRV16", "RZFC71CRV16", 1.85, 2, 1, 45300, 51800],
  ]),
  ...rows("fkaq", [
    ["fkaq50av16", "daikin-fkaq-fkaq50av16", "FKAQ50AV16", "RZKAQ50AV16", 1.42, 2, 1, 43800, 46500],
    ["fkca71crv16", "daikin-fkaq-fkca71crv16", "FKCA71CRV16", "RZAC71CRV16", 1.91, 2, 1, 46800, 62600],
  ]),
];

export const casFamilyOf = (m: CassetteModel) => CAS_FAMILIES.find((f) => f.id === m.family)!;
export const casSetMrp = (m: CassetteModel, remote?: Remote) => m.mrp.indoor + m.mrp.outdoor + casFamilyOf(m).panel.mrp + (remote?.mrp ?? 0);
export const casLowestMrp = (m: CassetteModel) => {
  const f = casFamilyOf(m);
  return Math.min(...(f.remotes.length ? f.remotes.map((r) => casSetMrp(m, r)) : [casSetMrp(m)]));
};
export const casKw = (m: CassetteModel) => Math.round(m.tr * KW_PER_TR * 10) / 10;
export const CAS_LOWEST_SET_MRP = Math.min(...CAS_MODELS.map(casLowestMrp));
export const CAS_MIN_TR = Math.min(...CAS_MODELS.map((m) => m.tr));
export const CAS_MAX_TR = Math.max(...CAS_MODELS.map((m) => m.tr));

/* ── Shapes: what each body needs from the ceiling ───────────────────────── */

export const SHAPES: Record<CassetteShape, { label: string; flow: string; body: string; void: number; panel: string; drain: string; image: string; text: string }> = {
  round: {
    label: "Round flow",
    flow: "360°, all round",
    body: "840 × 840 mm, 256 mm high up to 2 TR, 298 mm above",
    void: 298,
    panel: "950 × 950 mm",
    drain: "850 mm lift",
    image: `${CAS_IMG}/round-flow.webp`,
    text: "Air leaves all the way round the panel, corners included, so there are no dead corners and no single cold spot under the unit.",
  },
  surround: {
    label: "3x3 with corner vents",
    flow: "4-way plus 4 corner vents",
    body: "840 × 840 mm, 256 mm high up to 2 TR, 298 mm above",
    void: 298,
    panel: "950 × 950 mm",
    drain: "700 mm lift",
    image: `${CAS_IMG}/surround.webp`,
    text: "Four main louvres and four corner vents with auto swing. Fixed speed, so the lowest first cost per tonne.",
  },
  compact: {
    label: "Compact 600 × 600",
    flow: "4-way, settable to 2 or 3",
    body: "575 × 575 mm, 286 mm high",
    void: 286,
    panel: "700 × 700 mm",
    drain: "750 mm lift",
    image: `${CAS_IMG}/compact.webp`,
    text: "Sized for a grid ceiling: the body fits one 600 mm tile, so the T-bar isn't cut. The switch box is reached by dropping the grille.",
  },
  oneway: {
    label: "1-way",
    flow: "One side, along the room",
    body: "1,210 × 523 mm, 145 mm high",
    void: 166,
    panel: "1,390 × 595 mm",
    drain: "Drain pump built in",
    image: `${CAS_IMG}/one-way.webp`,
    text: "A long, slim unit that throws air one way. For a shallow ceiling, a corridor, or a unit placed along a wall.",
  },
};

/* ── Flow patterns and the ceiling height each can cool (round flow) ─────── */

export type FlowId = "all" | "4" | "3" | "2";
export const FLOWS: { id: FlowId; label: string; use: string }[] = [
  { id: "all", label: "All round", use: "Factory setting. Middle of an open room." },
  { id: "4", label: "4-way", use: "Corners sealed. A square room with furniture near the corners." },
  { id: "3", label: "3-way", use: "One side sealed. Unit near a wall, or a beam on one side." },
  { id: "2", label: "2-way", use: "Two sides sealed. A corridor or a long, narrow room." },
];

/**
 * Highest ceiling (m) each pattern reaches, at the standard setting and the two
 * high-ceiling settings made from the remote. Daikin round-flow brochure.
 */
export const CEILING_LIMITS: Record<"small" | "large", Record<FlowId, [number, number, number | null]>> = {
  small: { all: [2.7, 3.0, 3.5], "4": [3.1, 3.4, 4.0], "3": [3.0, 3.3, 3.5], "2": [3.5, 3.8, null] },
  large: { all: [3.2, 3.6, 4.2], "4": [3.4, 3.9, 4.2], "3": [3.6, 4.0, 4.2], "2": [4.2, 4.2, null] },
};
/** "small" is the 50–71 class (up to about 2 TR), "large" the 100–140 class. */
export const sizeClass = (tr: number): "small" | "large" => (tr <= 2.1 ? "small" : "large");

/* ── Rough sizing, refined by a heat-load survey ─────────────────────────── */

export const ROOM_USES = [
  { id: "office", label: "Office / clinic", sqftPerTr: 110 },
  { id: "classroom", label: "Classroom", sqftPerTr: 90 },
  { id: "showroom", label: "Showroom / shop", sqftPerTr: 90 },
  { id: "restaurant", label: "Restaurant / café", sqftPerTr: 75 },
] as const;
export type RoomUseId = (typeof ROOM_USES)[number]["id"];
export const SQFT_PER_M2 = 10.764;
/** One cassette covers about this much floor before the far corners go warm. */
export const MAX_M2_PER_UNIT = 45;

/* ── Under the panel: options and limits ─────────────────────────────────── */

export const PANEL_PARTS = [
  { id: "drain", title: "Drain pump", text: "Built in. Lifts condensate up to 850 mm above the unit on round flow (750 mm compact, 700 mm 3x3), so the drain line can run level over a long ceiling. A clear drain socket shows water is moving." },
  { id: "fresh", title: "Fresh-air intake", text: "A kit on the casing takes a duct of up to 4 m from outside. On the 3x3 keep fresh air within 20% of the unit's airflow, or it stops cooling properly." },
  { id: "branch", title: "Branch duct", text: "A round duct connects straight to the casing and carries some air to a cabin or a second room next door." },
  { id: "spacer", title: "Panel spacer", text: "A 40 mm frame that drops the panel when the gap between the false ceiling and the slab is a little short." },
  { id: "filter", title: "Long-life filter", text: "Optional ultra long-life filter: about four years (10,000 hours) in a normal shop or office before it needs attention." },
  { id: "sensor", title: "Sensor at the remote", text: "A wired remote has its own thermometer, so the unit can control to the temperature where people sit, not at the ceiling." },
] as const;

export const CASSETTE_QUOTE_SCOPE = [
  { item: "Indoor, outdoor, panel and remote", detail: "From the price list below, at MRP + GST or our offer price." },
  { item: "Copper piping", detail: "Insulated liquid and gas lines, per running metre; 7.5 m is the standard length." },
  { item: "Drain line", detail: "PVC drain with insulation, sloped to a drain point." },
  { item: "Power cabling", detail: "Indoor to outdoor interconnecting cable and the supply to the outdoor unit." },
  { item: "Outdoor stand", detail: "MS angle stand or wall bracket with anti-vibration pads." },
  { item: "False-ceiling cut and support", detail: "Threaded rods from the slab; the ceiling opening is cut to the panel template." },
  { item: "Installation and commissioning", detail: "Vacuum, gas pressure and temperature checks, louvre and ceiling-height settings." },
];

export const CASSETTE_FAQS = [
  {
    q: "What does a Daikin cassette AC cost?",
    a: `On Daikin's list from ${PRICE_LIST_DATE}, a complete set (indoor, outdoor, panel and remote) starts at about ₹81,700 + GST for a 1.5 TR fixed-speed cassette and ₹87,200 + GST for a 1.5 TR inverter. A 4 TR 5-star inverter set is ₹2.04 to 2.09 lakh + GST, depending on supply and remote. Piping, drain, cabling and the stand are extra and depend on the site.`,
  },
  {
    q: "How deep should the false ceiling be for a cassette?",
    a: "A round-flow cassette is 256 mm high up to about 2 TR and 298 mm above that, so leave about 300 mm and 350 mm between the slab and the false ceiling. The compact 600 × 600 cassette is 286 mm. A 1-way cassette is only 145 mm high, for ceilings that can't spare more.",
  },
  {
    q: "How high a ceiling can a cassette cool?",
    a: "At the factory setting, a small round-flow cassette suits ceilings up to 2.7 m and a large one up to 3.2 m. Two high-ceiling settings, made from the remote, take that to 3.5 m and 4.2 m. Above about 4.2 m, a ductable with jet nozzles or a floor-standing unit does the job better.",
  },
  {
    q: "Cassette or ductable?",
    a: "A cassette cools the room it sits in: no ducts, quick to fit, and each one has its own thermostat. A ductable sits out of sight and sends air to several grilles, even in different rooms, but needs ducting and a deeper ceiling. For one open hall, cassettes are usually cheaper; for a run of cabins, a ductable or VRV.",
  },
  {
    q: "Inverter or fixed-speed cassette?",
    a: "Inverter, if the AC runs more than a few hours a day. It slows down instead of switching off and on, holds the temperature closer, and uses less power at part load, which is most of the time. A fixed-speed cassette costs less to buy and is fine for a room used only now and then.",
  },
  {
    q: "Can a cassette bring in fresh air?",
    a: "Yes. A fresh-air kit on the casing takes a duct from outside, up to about 4 m long. Keep it to a small share of the airflow; for real ventilation, an HRV or a treated fresh-air unit is the right tool.",
  },
  {
    q: "Does a cassette need a drain pipe to the outside?",
    a: "It needs a drain, but not necessarily a falling one from the unit. The built-in pump lifts water up to 850 mm on round-flow models, so the drain can rise into the ceiling void and then run to the nearest drain point.",
  },
];
