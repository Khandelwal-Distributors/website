// Commercial kitchen, bakery, bar and supermarket refrigeration for /products/commercial-kitchen-refrigeration.
// Source: Elanpro brochure, April 2025 (pp. 7-28 and 35-41). Prices are in src/data/rates.ts.
// Holding cabinets, HR 150U, HF 135U and the wet-waste fridges are on Elanpro's October 2026 list but not in
// the brochure, so they carry no measurements. HF 135U is described two ways there: the page says to ask.
// The brochure's photos and heights for the SCS and SPS counters contradict each other: heights are left out.
import type { RangeGroup, RangeItem } from "@/lib/range";
import { RATES } from "@/data/rates";

export const KT_IMG = "/img/kitchen";
export type Dims = [number, number, number];

export interface Machine {
  id: string;
  model: string;
  /** What it is, in a few words. */
  kind: string;
  img?: string;
  dims?: Dims;
  litres?: number;
  specs: [string, string][];
}

const id = (model: string) => `elanpro-${model}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
const m = (model: string, kind: string, img: string | undefined, dims: Dims | undefined, litres: number | undefined, specs: [string, string][] = []): Machine => ({ id: id(model), model, kind, img: img && `${KT_IMG}/${img}.webp`, dims, litres, specs });

const COLD = "2 to 8 °C";
const FROZEN = "−16 to −22 °C";
const temps = { C: COLD, F: FROZEN, CF: "One side each" } as const;
const kinds = { C: "Chiller", F: "Freezer", CF: "Half chiller, half freezer" } as const;

/* ── Reach-ins ───────────────────────────────────────────────────────────── */

const ri = (model: string, type: keyof typeof temps, doors: number, litres: number, dims: Dims, steel: string, cooling: string, room: number, img?: string) =>
  m(model, kinds[type], img, dims, litres, [["Doors", `${doors}`], ["Temperature", temps[type]], ["Steel", steel], ["Cooling", cooling], ["Rated for a room at", `${room} °C`]]);

export const REACH_IN: { id: string; name: string; text: string; img: string; list: Machine[] }[] = [
  {
    id: "platinum", name: "Platinum", img: "egn-1500", text: "SS 304 inside and out with 100 mm insulation. For kitchens that wash down every night and open the doors all day.",
    list: [
      ri("EGN 700 C2", "C", 2, 650, [740, 875, 2090], "SS 304", "Frost free", 43, "egn-700"),
      ri("EGN 700 F2", "F", 2, 650, [740, 875, 2090], "SS 304", "Frost free", 43, "egn-700"),
      ri("EGN 1500 C4", "C", 4, 1300, [1420, 875, 2090], "SS 304", "Frost free", 43, "egn-1500"),
      ri("EGN 1500 F4", "F", 4, 1300, [1420, 875, 2090], "SS 304", "Frost free", 43, "egn-1500"),
    ],
  },
  {
    id: "classic", name: "Classic", img: "cgn-1200", text: "SS 430, frost free and rated for the same 43 °C kitchen. The one most restaurants need. The CF models give you a chiller and a freezer in one cabinet.",
    list: [
      ri("CGN 600 C2", "C", 2, 600, [680, 810, 2000], "SS 430", "Frost free", 43),
      ri("CGN 600 F2", "F", 2, 600, [680, 810, 2000], "SS 430", "Frost free", 43),
      ri("CGN 600 CF", "CF", 2, 600, [680, 810, 2000], "SS 430", "Frost free", 43),
      ri("CGN 1200 C4", "C", 4, 1200, [1340, 810, 2000], "SS 430", "Frost free", 43, "cgn-1200"),
      ri("CGN 1200 F4", "F", 4, 1200, [1340, 810, 2000], "SS 430", "Frost free", 43, "cgn-1200"),
      m("CGN 1200 CF", kinds.CF, "cgn-1200", [1340, 845, 2000], 1200, [["Doors", "4"], ["Temperature", temps.CF], ["Steel", "SS 430"], ["Rated for a room at", "43 °C"]]),
    ],
  },
  {
    id: "static", name: "Static", img: "ri-551", text: "SS 201 with plain static cooling, for a room up to 38 °C. You defrost it by hand. The entry-level choice.",
    list: [
      ri("RI 551 C", "C", 2, 500, [680, 710, 2000], "SS 201", "Static", 38, "ri-551"),
      ri("RI 551 F", "F", 2, 500, [680, 710, 2000], "SS 201", "Static", 38, "ri-551"),
      ri("RI 1101 C", "C", 4, 1000, [1340, 710, 2000], "SS 201", "Static", 38),
      ri("RI 1101 F", "F", 4, 1000, [1340, 710, 2000], "SS 201", "Static", 38),
    ],
  },
];

/* ── Under counter ───────────────────────────────────────────────────────── */

const uc = (model: string, type: "C" | "F", front: string, litres: number | undefined, dims: Dims | undefined, steel: string, cooling: string, img?: string, temp?: string) =>
  m(model, `Under-counter ${kinds[type].toLowerCase()}`, img, dims, litres, [["Front", front], ["Temperature", temp ?? temps[type]], ["Steel", steel], ["Cooling", cooling]]);

const TWO: Dims = [1360, 700, 860];
const THREE: Dims = [1795, 700, 860];
export const UNDER: Machine[] = [
  uc("EGN 2100 C", "C", "2 doors", 265, TWO, "SS 304", "Frost free", "egn-2100"),
  uc("EGN 3100 C", "C", "3 doors", 400, THREE, "SS 304", "Frost free"),
  uc("EGN 2100 F", "F", "2 doors", 265, TWO, "SS 304", "Frost free", "egn-2100"),
  uc("EGN 3100 F", "F", "3 doors", 400, THREE, "SS 304", "Frost free"),
  uc("CGN 2100 C", "C", "2 doors", 265, TWO, "SS 430", "Frost free", "cgn-2100"),
  uc("CGN 3100 C", "C", "3 doors", 400, THREE, "SS 430", "Frost free"),
  uc("CGN 2100 F", "F", "2 doors", 265, TWO, "SS 430", "Frost free", "cgn-2100"),
  uc("CGN 3100 F", "F", "3 doors", 400, THREE, "SS 430", "Frost free"),
  uc("UC 1502 C", "C", "2 doors", 265, TWO, "SS 201", "Static"),
  uc("UC 1802 C", "C", "3 doors", 400, THREE, "SS 201", "Static"),
  uc("UR 24 SS", "C", "1 door", 150, [600, 600, 860], "SS 304", "Ask us", "uf-24"),
  uc("URD 24 SS", "C", "2 drawers", 150, [600, 600, 860], "SS 304", "Ask us", "ufd-24"),
  uc("UF 24 SS", "F", "1 door", 120, [600, 600, 860], "SS 304", "Ask us", "uf-24", "−15 to −20 °C"),
  uc("UFD 24 SS", "F", "2 drawers", 120, [600, 600, 860], "SS 304", "Ask us", "ufd-24", "−15 to −20 °C"),
  uc("HR 150U SS", "C", "1 door", undefined, undefined, "SS 304", "Frost free", undefined, "Chiller"),
];

/** On the list with two conflicting descriptions. */
export const HF135 = { id: id("HF 135U SS"), model: "HF 135U SS" };

export const COUNTER_ADDONS = [
  { ids: [id("OHS 2 door"), id("OHS 3 door")], name: "Two overhead shelves with heater" },
  { ids: [id("Splash top 2 door"), id("Splash top 3 door")], name: "Countertop with back splash" },
];
export const DRAWERS = [
  { id: id("2 drawer set"), name: "Two drawers in place of a door" },
  { id: id("3 drawer set"), name: "Three drawers in place of a door" },
];

/* ── Prep, salad, sushi ──────────────────────────────────────────────────── */

const pr = (model: string, kind: string, img: string | undefined, litres: number | undefined, dims: Dims, pans: string, room: number, temp = COLD) => m(model, kind, img, dims, litres, [["GN pans", pans], ["Temperature", temp], ["Rated for a room at", `${room} °C`]]);
export const PREP: Machine[] = [
  pr("ES 900", "Saladette, 2 doors", "es-900", 240, [900, 700, 906], "2 × 1/1 + 3 × 1/6", 32),
  pr("ES 903", "Saladette, 3 doors", undefined, 360, [1365, 700, 906], "4 × 1/1", 32),
  pr("EPS 200", "Prep table, 2 doors", undefined, 257, [903, 700, 1010], "5 × 1/6", 32),
  pr("EPS 300", "Prep table, 3 doors", "eps-300", 444, [1365, 700, 1010], "8 × 1/6", 32),
  pr("ESH 2000", "Prep table with raised pans, 2 doors", undefined, 337, [1510, 800, 1085], "7 × 1/3", 38),
  pr("ESH 3000", "Prep table with raised pans, 3 doors", "esh-3000", 497, [2020, 800, 1085], "10 × 1/3", 38),
  pr("EVRX 1200", "Countertop salad display", "evrx", undefined, [1200, 335, 435], "5 × 1/4", 32),
  pr("EVRX 1400", "Countertop salad display", "evrx", undefined, [1400, 335, 435], "6 × 1/4", 32),
  pr("SSS 1500", "Sushi case", "sss", undefined, [1500, 415, 300], "5 × 1/3", 32),
  pr("SSS 1800", "Sushi case", "sss", undefined, [1800, 415, 300], "7 × 1/3", 32),
  pr("EGN 3V", "Drop-in cooling well", "egn-3v", undefined, [1122, 688, 636], "3 × 1/1", 32),
  pr("E3F", "Drop-in frost top", "e3f", undefined, [1102, 678, 430], "3 × 1/1", 32, "−10 °C"),
];

/* ── Blast chillers ──────────────────────────────────────────────────────── */

export interface Blast extends Machine { trays: number; chill: number; freeze: number }
const bl = (model: string, litres: number, h: number, trays: number, chill: number, freeze: number, supply: string): Blast => ({
  ...m(model, "Blast chiller and freezer", model === "ED 10" ? "ed-10" : undefined, [800, 815, h], litres, [["GN 1/1 trays", `${trays}`], ["70 to 4 °C in 90 minutes", `${chill} kg`], ["70 to −18 °C in 240 minutes", `${freeze} kg`], ["Supply", supply]]), trays, chill, freeze,
});
export const BLAST: Blast[] = [bl("ED 5", 169, 1015, 5, 18, 14, "230 V"), bl("ED 10", 368, 1645, 10, 40, 28, "230 V"), bl("ED 14", 494, 2170, 14, 55, 38, "380 V")];

/* ── Holding and waste ───────────────────────────────────────────────────── */

export const HOLDING: Machine[] = [
  m("HE 290", "Hot holding cabinet", undefined, undefined, undefined, [["Holds", "20 × GN 1/1"]]),
  m("HE 540", "Hot holding cabinet", undefined, undefined, undefined, [["Holds", "20 × GN 2/1"]]),
  m("HR 290", "Cold holding cabinet", undefined, undefined, undefined, [["Holds", "20 × GN 1/1"]]),
  m("HR 540", "Cold holding cabinet", undefined, undefined, undefined, [["Holds", "20 × GN 2/1"]]),
];
export const WASTE: Machine[] = [
  m("WBC 2-120", "Wet-waste fridge, SS 304", undefined, undefined, undefined, [["Holds", "2 bins of 120 L"]]),
  m("WBC 1-240", "Wet-waste fridge, SS 304", undefined, undefined, undefined, [["Holds", "1 bin of 240 L"]]),
];

/* ── Bakery ──────────────────────────────────────────────────────────────── */

const bk = (model: string, kind: string, img: string | undefined, dims: Dims, shelves: string, watts?: number, temp = COLD) => m(model, kind, img, dims, undefined, [["Shelves", shelves], ["Temperature", temp], ...(watts ? [["Power", `${watts} W`] as [string, string]] : [])]);
export const BAKERY: Machine[] = [
  bk("EDC 901 F3", "Cake display, Platinum", "edc-platinum", [900, 700, 1250], "Base + 3", 638),
  bk("EDC 1201 F3", "Cake display, Platinum", "edc-platinum", [1200, 700, 1250], "Base + 3", 704),
  bk("EDC 1501 F3", "Cake display, Platinum", "edc-platinum", [1500, 700, 1250], "Base + 3", 820),
  bk("EDC 1801 F3", "Cake display, Platinum", "edc-platinum", [1800, 700, 1250], "Base + 3", 876),
  bk("EDC 702 F3", "Cake display, Classic", "edc-classic", [700, 665, 1235], "Base + 3", 612),
  bk("EDC 902 F3", "Cake display, Classic", "edc-classic", [900, 665, 1235], "Base + 3", 638),
  bk("EDC 1202 F3", "Cake display, Classic", "edc-classic", [1200, 665, 1235], "Base + 3", 704),
  bk("EHTC 100", "Countertop display, cold", "ehtc", [695, 462, 670], "Base + 2"),
  bk("EHTC 160", "Countertop display, cold", "ehtc", [873, 580, 670], "Base + 2"),
  bk("EHTH 160", "Countertop display, hot", "ehtc", [873, 580, 670], "Base + 2", undefined, "30 to 90 °C"),
];

/* ── Ice ─────────────────────────────────────────────────────────────────── */

export interface Ice extends Machine { kg: number; bin: number; water: number; flakes?: boolean }
const ic = (model: string, kg: number, bin: number, dims: Dims, water: number, img?: string, flakes?: boolean): Ice => ({ ...m(model, flakes ? "Ice flaker" : "Ice cube machine", img, dims, undefined, [["Ice a day", `${kg} kg`], ["Bin", `${bin} kg`], ["Water a day", `${water} L`]]), kg, bin, water, flakes });
export const ICE: Ice[] = [
  ic("EIM 26", 25, 7, [380, 470, 600], 35),
  ic("EIM 41 BW", 36, 15, [500, 450, 800], 50, "eim-41-bw"),
  ic("EIM 61 BW", 55, 18, [500, 590, 850], 80, "eim-41-bw"),
  ic("EIM 101", 95, 36, [660, 685, 920], 150, "eim-101"),
  ic("EIM 201", 191, 125, [560, 830, 1718], 286, "eim-201"),
  ic("EIM 351", 318, 170, [760, 830, 1718], 477, "eim-201"),
  ic("EIM 501", 455, 170, [760, 830, 1893], 682, "eim-201"),
  ic("EIM 1001", 909, 350, [1227, 973, 2048], 1363),
  ic("EFM 101", 100, 20, [520, 550, 960], 110, "efm-101", true),
];

/* ── Bar ─────────────────────────────────────────────────────────────────── */

const br = (model: string, kind: string, img: string | undefined, dims: Dims, holds: string, temp: string) => m(model, kind, img, dims, undefined, [["Holds", holds], ["Temperature", temp]]);
export const BAR: Machine[] = [
  br("EBB 1D", "Back bar, 1 door", undefined, [600, 535, 870], "129 L", "2 to 10 °C"),
  br("EBB 2D", "Back bar, 2 doors", "ebb-2d", [900, 535, 870], "202 L", "2 to 10 °C"),
  br("EBB 3D", "Back bar, 3 doors", undefined, [1350, 535, 870], "320 L", "2 to 10 °C"),
  br("EGN 2100 CG", "Under-counter bar, 2 glass doors", "egn-2100-cg", TWO, "265 L", "2 to 10 °C"),
  br("EGN 3100 CG", "Under-counter bar, 3 glass doors", undefined, THREE, "400 L", "2 to 10 °C"),
  br("EWG 51 D", "Wine chiller, two zones", undefined, [595, 575, 820], "46 bottles", "5 to 12 and 12 to 22 °C"),
  br("EWG 130 D", "Wine chiller, two zones", "ewg-130", [595, 680, 1417], "121 bottles", "5 to 12 and 12 to 22 °C"),
  br("EGF 5G", "Glass froster", undefined, [595, 525, 875], "100 L", "−2 to −10 °C"),
  br("Kegerator 4 keg", "Keg cooler with tower", "kegerator", [604, 790, 1000], "4 slim 20 L kegs", "Ask us"),
  br("Kegerator 6 keg", "Keg cooler with tower", undefined, [1135, 740, 1020], "6 slim 20 L kegs", "Ask us"),
];
/** Beer coolers for a tap tower: litres an hour cooled from 25 to 4 °C at peak load, and coils. */
export const BEER = "Life 100, 130 and 250 beer coolers chill 100 to 250 litres an hour for up to 10 taps.";

/* ── Juice, slush, softy, rooms ──────────────────────────────────────────── */

export const DRINKS: Machine[] = [
  m("JD LJH 20", "Juice dispenser", "jd-ljh-20", [372, 412, 724], 20, [["Holds", "20 L"], ["Power", "180 W"]]),
  m("JD LP 8x2", "Juice dispenser", "jd-lp-8x2", [290, 400, 680], 16, [["Holds", "2 × 8 L"], ["Power", "230 W"]]),
  m("JD LJH 16x2", "Juice dispenser", undefined, [340, 485, 635], 32, [["Holds", "2 × 16 L"], ["Power", "260 W"]]),
  m("FB XC 112", "Slush machine", undefined, [340, 480, 820], 12, [["Holds", "12 L"], ["Power", "480 W"]]),
  m("FB XC 224", "Slush machine", "fbx-224", [400, 480, 820], 24, [["Holds", "2 × 12 L"], ["Power", "900 W"]]),
  m("FB XC 336", "Slush machine", undefined, [600, 480, 820], 36, [["Holds", "3 × 12 L"], ["Power", "1,050 W"]]),
  m("D 200", "Softy machine", undefined, [220, 710, 740], undefined, [["Makes", "13 L an hour"], ["Power", "1,200 W"]]),
  m("SSD 720T", "Softy machine, two flavours", "ssd-720t", [540, 870, 810], undefined, [["Makes", "24 L an hour"], ["Power", "2,600 W"]]),
];

export const ROOM: Machine[] = [
  m("RB 31", "Mini bar, solid door", undefined, [402, 440, 500], 30, [["Rated for a room at", "27 °C"]]),
  m("RB 31 G", "Mini bar, glass door", undefined, [402, 428, 500], 30, [["Rated for a room at", "27 °C"]]),
  m("RB 41", "Mini bar, solid door", "rb-41", [402, 465, 560], 40, [["Rated for a room at", "27 °C"]]),
  m("RB 41 G", "Mini bar, glass door", "rb-41-g", [402, 453, 560], 40, [["Rated for a room at", "27 °C"]]),
  m("RF 55 G", "Mini fridge, glass door", "rf-55-g", [450, 470, 500], 50, [["Rated for a room at", "38 °C"]]),
  m("RF 57", "Mini fridge, solid door", undefined, [455, 460, 520], 48, [["Rated for a room at", "38 °C"]]),
  m("RF 107", "Mini fridge, solid door", "rf-107", [455, 495, 845], 92, [["Rated for a room at", "38 °C"]]),
];

/* ── Supermarket and vending ─────────────────────────────────────────────── */

export const MARKET = [
  { id: "elanpro-serve-over", img: "serve-over", name: "Serve-over counters", models: "SCS and SPS 125, 188", text: "For meat, paneer, cheese and ready food. 238 or 358 L at 1 to 5 °C, 1.25 or 1.88 m long. Ask which front you get: tall curved glass or low." },
  { id: "elanpro-sf-multideck", img: "sf", name: "Plug-in multidecks", models: "SF 100, 125, 188, 250", text: "Open shelves for milk, drinks and vegetables. 510 to 1,400 L at 2 to 8 °C, 1.0 to 2.56 m long, with a night curtain." },
  { id: "elanpro-rf-multideck", img: "rf-deck", name: "Remote multidecks", models: "RF 188, 250, 375", text: "1,100 to 3,000 L, up to 3.8 m long. The compressor sits outside, so its heat and noise stay out of the shop." },
  { id: "elanpro-multidoor", img: "sl-door", name: "Plug-in glass-door cabinets", models: "SL and SM, 2 to 4 doors", text: "Frozen at −18 °C or chilled at 2 to 8 °C, 750 to 1,550 L, up to 2.45 m long." },
  { id: "elanpro-remote-multidoor", img: "rl-door", name: "Remote glass-door cabinets", models: "RL and RM, 2 to 5 doors", text: "850 to 3,500 L in one run up to 3.9 m, frozen or chilled, with the compressor outside." },
];

export const VENDING = [
  { id: "elanpro-vending-galaxy", img: "galaxy", name: "Galaxy", text: "Snacks and cold drinks from spirals. Up to 60 products and 360 to 510 pieces, 1,180 mm wide." },
  { id: "elanpro-vending-nova", img: "nova", name: "Nova", text: "A lift carries the item down, so glass and boxes don't fall. Up to 42 products and 300 to 350 pieces, 1,275 mm wide." },
];

/* ── Kits ────────────────────────────────────────────────────────────────── */

export const ALL: Machine[] = [...REACH_IN.flatMap((g) => g.list), ...UNDER, ...PREP, ...BLAST, ...HOLDING, ...WASTE, ...BAKERY, ...ICE, ...BAR, ...DRINKS, ...ROOM];
const find = (model: string) => {
  const hit = ALL.find((x) => x.model === model);
  if (!hit?.img || !hit.dims) throw new Error(`Kit item ${model} needs a photo and dimensions`);
  return hit as Machine & { img: string; dims: Dims };
};

/** Starting points for a conversation, not a design. Every item has a photo and a size, so it can be drawn to scale. */
export const KITS = [
  { name: "Restaurant", items: [["CGN 1200 C4", "vegetables, dairy, curries"], ["CGN 1200 F4", "meat and frozen stock"], ["CGN 2100 C", "under the cooking line"], ["ES 900", "salads and garnish"], ["EIM 41 BW", "ice for the drinks counter"]] },
  { name: "Cloud kitchen", items: [["CGN 1200 CF", "chiller and freezer in one"], ["EPS 300", "wraps, pizza and sandwiches"], ["CGN 2100 C", "ready portions at hand"]] },
  { name: "Bakery or café", items: [["EDC 1202 F3", "cakes and pastries on show"], ["CGN 1200 CF", "cream, dough and frozen stock"], ["CGN 2100 C", "milk under the coffee counter"], ["FB XC 224", "slush and cold drinks"]] },
  { name: "Banquet hotel", items: [["EGN 1500 C4", "main chiller"], ["EGN 1500 F4", "main freezer"], ["ED 10", "cools cooked food safely"], ["ESH 3000", "cold starters and salads"], ["EGN 3V", "cold section of the buffet"], ["EIM 201", "ice for functions"]] },
  { name: "Bar", items: [["EBB 2D", "bottles behind the bar"], ["EGN 2100 CG", "mixers and beer"], ["EWG 130 D", "red and white wine"], ["Kegerator 4 keg", "draught beer"], ["EIM 101", "ice"]] },
].map((k) => ({ name: k.name, items: k.items.map(([model, why]) => ({ ...find(model), why })) }));

export const mm = (d?: Dims) => (d ? d.join(" × ") : "Ask us");
export const spec = (x: Machine, k: string) => x.specs.find(([n]) => n === k)?.[1] ?? "–";

/* ── Structured data ─────────────────────────────────────────────────────── */

const item = (x: Machine): RangeItem => ({
  id: x.id, brand: "Elanpro", model: x.model, name: `Elanpro ${x.model} ${x.kind.toLowerCase()}`, img: x.img, dims: x.dims,
  size: x.litres ? `${x.litres} L` : x.dims ? `${x.dims[0]} mm wide` : (x.specs[0]?.join(" ") ?? x.kind),
  specs: x.specs.filter(([, v]) => v !== "Ask us"),
});
const group = (gid: string, name: string, category: string, description: string, list: Machine[]): RangeGroup => ({ id: gid, name, category, description, items: list.map(item) });

export const KT_GROUPS: RangeGroup[] = [
  group("reach-in", "Elanpro reach-in chillers and freezers", "Commercial Refrigerator", "Upright two and four-door stainless steel chillers and freezers from 500 to 1,300 litres.", REACH_IN.flatMap((g) => g.list)),
  group("under-counter", "Elanpro under-counter chillers and freezers", "Commercial Refrigerator", "Stainless steel worktop chillers and freezers with doors or drawers.", UNDER),
  group("prep", "Elanpro prep tables, saladettes and display counters", "Refrigerated Prep Table", "Refrigerated counters with GN pans for salads, pizza, sandwiches, sushi and buffets.", PREP),
  group("blast", "Elanpro blast chillers", "Blast Chiller", "Blast chiller and freezer cabinets for 5, 10 or 14 GN 1/1 trays.", BLAST),
  group("holding", "Elanpro holding cabinets and wet-waste fridges", "Food Holding Cabinet", "Hot and cold holding cabinets for GN pans, and chilled cabinets for food waste.", [...HOLDING, ...WASTE]),
  group("bakery", "Elanpro confectionery showcases", "Bakery Display Case", "Refrigerated glass display counters for cakes, pastries and sweets, 695 to 1,800 mm wide.", BAKERY),
  group("ice", "Elanpro ice machines", "Ice Machine", "Ice cube machines and a flaker, from 25 to 909 kg a day.", ICE),
  group("bar", "Elanpro bar refrigeration", "Bar Refrigerator", "Back bars, under-counter bars, wine chillers, a glass froster and keg coolers.", BAR),
  group("drinks", "Elanpro juice, slush and softy machines", "Beverage Dispenser", "Juice dispensers, slush machines and soft-serve ice cream machines.", DRINKS),
  group("mini-bar", "Elanpro mini bars and mini fridges", "Mini Fridge", "Mini bars and small fridges for hotel rooms, 30 to 92 litres.", ROOM),
];

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const p = (model: string) => inr(RATES[id(model)]);

export const KT_FAQS = [
  { q: "How much does a commercial kitchen fridge cost?", a: `With GST, our price for a two-door Elanpro Classic chiller is ${p("CGN 600 C2")} and the four-door is ${p("CGN 1200 C4")}. The four-door freezer is ${p("CGN 1200 F4")}. In SS 304, the four-door Platinum chiller is ${p("EGN 1500 C4")}. An under-counter chiller starts at ${p("HR 150U SS")}.` },
  { q: "SS 304, SS 430 or SS 201: which steel should I buy?", a: "SS 304 resists rust best and suits coastal, wet or heavily washed kitchens. SS 430 is fine for most restaurants if it is wiped dry. SS 201 is the entry grade. In Elanpro's range, Platinum is SS 304, Classic is SS 430 and the Static models are SS 201." },
  { q: "What is the difference between frost free and static cooling?", a: "In a frost-free cabinet a fan moves cold air to every shelf and the unit defrosts itself, so the temperature stays even when the door is opened often. A static cabinet has no fan. It dries food less, but it builds frost and you must defrost it." },
  { q: "Why does a kitchen need a blast chiller?", a: "Cooked food is at most risk of bacteria while it cools slowly. Elanpro's blast chillers take food from 70 °C to 4 °C in 90 minutes, or to −18 °C in 240 minutes. Hotels, caterers and sweet makers use them to cook ahead safely. An ordinary fridge can't cool hot food this fast and warms up everything else in it." },
  { q: "How big an ice machine do I need?", a: "Count your guests on the busiest day and allow for ice in drinks and for display. A 36 kg machine suits a small café and a 95 kg machine a busy restaurant. Elanpro rates output with 10 °C water and 21 °C air, so expect less in a hot kitchen in May and choose one size up." },
  { q: "Will these work in a hot kitchen?", a: "Elanpro rates its Platinum and Classic reach-ins for a 43 °C room and its under-counter units for 38 °C. The saladettes, EPS prep tables and cake displays are rated for 32 °C, so keep those in the cooler front area." },
  { q: "Are GN pans included?", a: "No. Elanpro supplies the cabinets without pans. Tell us the pan sizes you use and we include them in the quotation." },
  { q: "Do you plan the whole kitchen?", a: "We supply and install the refrigeration, and can also do the cold room, kitchen exhaust, air curtains, water purifier and air conditioning. Send us the floor plan and we suggest what fits. We deliver across Bareilly, Rohilkhand and West UP." },
];
