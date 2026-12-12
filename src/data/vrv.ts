// Daikin VRV Alpha (RX(Y)Q-BRY16) data, transcribed from the VRV Alpha catalogue:
// p.6 (system capacity table), p.14 (indoor unit line-up), pp.33–34 (outdoor specs),
// p.39 (outdoor unit combinations) and pp.9–13 (features).
// Images live in /public so the same URLs work in JSON-LD.

export const VRV_IMG = "/img/vrv";

/** Casing widths (mm). Every casing is 1660 mm high × 765 mm deep. */
export type Casing = 930 | 1240 | 1750;

export interface VrvModule {
  hp: number;
  /** Heat pump model; the cooling-only model is RXQ…BRY16. */
  model: string;
  coolingKw: number;
  heatingKw: number;
  /** Cooling-only (RXQ) figures from the outdoor spec pages. */
  iseer: number;
  soundDb: number;
  weightKg: number;
  airflow: number;
  casing: Casing;
}

const mod = (hp: number, coolingKw: number, heatingKw: number, iseer: number, soundDb: number, weightKg: number, airflow: number, casing: Casing): VrvModule => ({
  hp,
  model: `RXYQ${hp}BRY16`,
  coolingKw,
  heatingKw,
  iseer,
  soundDb,
  weightKg,
  airflow,
  casing,
});

export const VRV_MODULES: VrvModule[] = [
  mod(6, 16, 18, 10.9, 56, 158, 195, 930),
  mod(8, 22.4, 25, 9.66, 56, 158, 195, 930),
  mod(10, 28, 31.5, 11.44, 59, 174, 202, 930),
  mod(12, 33.5, 37.5, 10.81, 59, 185, 202, 930),
  mod(14, 40, 45, 8.67, 61, 237, 240, 1240),
  mod(16, 45, 50, 8.47, 63, 266, 262, 1240),
  mod(18, 50, 56, 8.56, 64, 266, 262, 1240),
  mod(20, 56, 63, 8.38, 66, 306, 285, 1240),
  mod(22, 61.5, 69, 9.09, 67, 430, 324, 1750),
  mod(24, 67, 73, 8.88, 68, 430, 324, 1750),
  mod(26, 73, 73, 8.42, 68, 411, 350, 1750),
];

export const moduleByHp = (hp: number) => VRV_MODULES.find((m) => m.hp === hp)!;

export interface VrvSystem {
  hp: number;
  /** Module HP values, heat pump combination (catalogue p.39). */
  modules: number[];
  coolingKw: number;
  heatingKw: number;
  /** Maximum connectable indoor units. */
  maxIndoor: number;
}

// [system HP, modules, cooling kW, heating kW, max indoor units]
const SYSTEM_ROWS: [number, number[], number, number, number][] = [
  [6, [6], 16, 18, 9],
  [8, [8], 22.4, 25, 13],
  [10, [10], 28, 31.5, 16],
  [12, [12], 33.5, 37.5, 19],
  [14, [14], 40, 45, 22],
  [16, [16], 45, 50, 26],
  [18, [18], 50, 56, 29],
  [20, [20], 56, 63, 32],
  [22, [22], 61.5, 69, 35],
  [24, [24], 67, 73, 39],
  [26, [26], 73, 73, 42],
  [28, [12, 16], 78.5, 87.5, 45],
  [30, [12, 18], 83.5, 93.5, 48],
  [32, [12, 20], 89.5, 100, 52],
  [34, [12, 22], 95, 106, 55],
  [36, [12, 24], 100, 110, 58],
  [38, [12, 26], 106, 110, 61],
  [40, [20, 20], 112, 126, 64],
  [42, [16, 26], 118, 123, 64],
  [44, [20, 24], 123, 136, 64],
  [46, [20, 26], 129, 136, 64],
  [48, [22, 26], 134, 142, 64],
  [50, [24, 26], 140, 146, 64],
  [52, [26, 26], 146, 146, 64],
  [54, [12, 16, 26], 151, 160, 64],
  [56, [12, 20, 24], 156, 167, 64],
  [58, [12, 20, 26], 162, 173, 64],
  [60, [12, 24, 24], 167, 183, 64],
  [62, [12, 24, 26], 173, 183, 64],
  [64, [12, 26, 26], 179, 183, 64],
  [66, [20, 20, 26], 185, 199, 64],
  [68, [16, 26, 26], 191, 196, 64],
  [70, [20, 24, 26], 196, 209, 64],
  [72, [20, 26, 26], 202, 209, 64],
  [74, [22, 26, 26], 207, 215, 64],
  [76, [24, 26, 26], 213, 219, 64],
  [78, [26, 26, 26], 219, 219, 64],
];

export const VRV_SYSTEMS: VrvSystem[] = SYSTEM_ROWS.map(([hp, modules, coolingKw, heatingKw, maxIndoor]) => ({
  hp,
  modules,
  coolingKw,
  heatingKw,
  maxIndoor,
}));

/** 1 TR = 3.517 kW */
export const kwToTr = (kw: number) => kw / 3.517;

/* ── Indoor units (catalogue p.14: 16 types, 77 models) ───────────────────── */

/** Capacity index → nominal HP label, as on the catalogue's line-up chart. */
export const CAPACITY_INDEX: { index: number; hp: string }[] = [
  { index: 20, hp: "0.8" },
  { index: 25, hp: "1" },
  { index: 32, hp: "1.25" },
  { index: 40, hp: "1.6" },
  { index: 50, hp: "2" },
  { index: 63, hp: "2.5" },
  { index: 71, hp: "3" },
  { index: 80, hp: "3.2" },
  { index: 90, hp: "3.6" },
  { index: 100, hp: "4" },
  { index: 125, hp: "5" },
  { index: 140, hp: "6" },
  { index: 170, hp: "7" },
  { index: 200, hp: "8" },
  { index: 250, hp: "10" },
  { index: 400, hp: "16" },
  { index: 500, hp: "20" },
];

export type IndoorFamily = "cassette" | "ducted" | "exposed";

export interface IndoorUnit {
  id: string;
  type: string;
  model: string;
  family: IndoorFamily;
  sizes: number[];
  image?: string;
  /** Where it fits, in one line. */
  bestFor: string;
  isNew?: boolean;
}

export const INDOOR_FAMILIES: { id: IndoorFamily; name: string; note: string }[] = [
  { id: "cassette", name: "Ceiling cassettes", note: "Flush with the false ceiling" },
  { id: "ducted", name: "Concealed ducted", note: "Only grilles on show" },
  { id: "exposed", name: "Wall, floor & suspended", note: "No false ceiling needed" },
];

export const INDOOR_UNITS: IndoorUnit[] = [
  { id: "fxfsq", type: "Round Flow Cassette (with sensing option)", model: "FXFSQ-ARV16", family: "cassette", sizes: [25, 32, 40, 50, 63, 80, 100, 125, 140], image: "iu-round-flow.webp", bestFor: "Open offices, showrooms, banquet halls" },
  { id: "fxzq", type: "Compact Multi Flow Cassette", model: "FXZQ-CRV16", family: "cassette", sizes: [20, 25, 32, 40, 50], bestFor: "Cabins and rooms on a 600 × 600 grid" },
  { id: "fxcq", type: "Double Flow Cassette", model: "FXCQ-BVM6", family: "cassette", sizes: [25, 32, 40, 50, 63, 80, 125], image: "iu-double-flow.webp", bestFor: "Long, narrow rooms and corridors" },
  { id: "fxkq", type: "Corner Cassette", model: "FXKQ-AV", family: "cassette", sizes: [32, 40, 50, 63], image: "iu-corner.webp", bestFor: "Corners and edges of a room", isNew: true },
  { id: "fxdq-p", type: "Slim Duct, 700 mm wide", model: "FXDQ-PDV36", family: "ducted", sizes: [20, 25, 32], image: "iu-slim-duct.webp", bestFor: "Hotel rooms; just 200 mm tall" },
  { id: "fxdq-n", type: "Slim Duct, 900/1,100 mm wide", model: "FXDQ-NDV36", family: "ducted", sizes: [40, 50, 63], image: "iu-slim-duct.webp", bestFor: "Bedrooms, cabins, suites" },
  { id: "fxmq-p", type: "Ceiling Mounted Duct", model: "FXMQ-PAVE/PBV36", family: "ducted", sizes: [20, 25, 32, 40, 50, 63, 80, 100, 125, 140], image: "iu-duct.webp", bestFor: "Jewellery studios, lobbies, retail floors" },
  { id: "fxmq-nve", type: "Ceiling Mounted Duct, high static", model: "FXMQ-NVE", family: "ducted", sizes: [170, 200, 250], image: "iu-duct.webp", bestFor: "Banquets and large halls with long ducts" },
  { id: "fxmq-arv", type: "Mid Static Ceiling Duct", model: "FXMQ-ARV16", family: "ducted", sizes: [40, 50, 63, 80, 100], image: "iu-duct.webp", bestFor: "Medium rooms with short duct runs" },
  { id: "fxvq", type: "Floor Standing Duct", model: "FXVQ-NY16", family: "ducted", sizes: [125, 200, 250, 400, 500], bestFor: "Auditoriums, factories, malls" },
  { id: "fxhq", type: "Ceiling Suspended", model: "FXHQ-MAVE/BVM6", family: "exposed", sizes: [32, 63, 100, 125, 140], image: "iu-suspended.webp", bestFor: "High ceilings with no false ceiling" },
  { id: "fxuq", type: "4-Way Flow Ceiling Suspended", model: "FXUQ-AVEB", family: "exposed", sizes: [71, 100], image: "iu-4way-suspended.webp", bestFor: "Restaurants and shops without a ceiling void" },
  { id: "fxaq", type: "Wall Mounted", model: "FXAQ", family: "exposed", sizes: [20, 25, 32, 40, 50, 63, 71, 80, 90], image: "iu-wall.webp", bestFor: "Bedrooms, cabins, server rooms" },
  { id: "fxlq", type: "Floor Standing", model: "FXLQ-MAVE", family: "exposed", sizes: [32, 50, 63], image: "iu-floor-standing.webp", bestFor: "Perimeter zones and under windows" },
  { id: "fxnq", type: "Concealed Floor Standing", model: "FXNQ-MAVE", family: "exposed", sizes: [32, 50, 63], image: "iu-concealed-floor.webp", bestFor: "Hidden behind panelling or a counter" },
  { id: "fxpq", type: "Multi Cube / Spot", model: "FXPQ-AVM", family: "exposed", sizes: [25], bestFor: "Spot cooling at a counter or kiosk", isNew: true },
];

export const INDOOR_MODEL_COUNT = INDOOR_UNITS.reduce((n, u) => n + u.sizes.length, 0); // 77

/* ── Piping limits (catalogue p.9) ────────────────────────────────────────── */
export const PIPING = {
  totalLength: 1000,
  actualLength: 165,
  equivalentLength: 190,
  heightOduIdu: 110,
  heightBetweenIdu: 30,
  firstBranchToFarthest: 90,
  connectionRatio: 200,
};

/* ── FAQ ──────────────────────────────────────────────────────────────────── */
export const VRV_FAQS: { q: string; a: string }[] = [
  {
    q: "What is a VRV system and how is it different from split ACs?",
    a: "VRV (Variable Refrigerant Volume) is Daikin's name for a system where one set of outdoor modules feeds refrigerant to many indoor units through a single piping network. Inverter compressors vary the refrigerant flow to match what each room asks for, so every zone has its own temperature control. Instead of 30 separate split ACs and 30 outdoor units on the façade, a building gets one compact rooftop bank.",
  },
  {
    q: "How many indoor units can one VRV Alpha system run?",
    a: "Up to 64 indoor units on one refrigerant circuit. A single 6 HP module takes up to 9, a 20 HP module up to 32, and any system of 40 HP or more up to 64. The total indoor capacity can be up to 200% of the outdoor capacity on single modules up to 20 HP, because rooms rarely all need full cooling at the same time.",
  },
  {
    q: "What size VRV system does my building need?",
    a: "VRV Alpha runs from 6 HP (16 kW) to 78 HP (219 kW) on one system, built from up to three outdoor modules. The right size comes from a heat-load calculation that accounts for orientation, glazing, occupancy, lighting and equipment, not from floor area alone. Our engineers do this survey and calculation free of charge.",
  },
  {
    q: "How tall a building can one VRV system serve?",
    a: "The outdoor unit can sit up to 110 m above the indoor units, with up to 165 m actual (190 m equivalent) piping to the farthest indoor unit and 1,000 m of total piping on one system. That covers almost any building in the region from a single rooftop plant.",
  },
  {
    q: "Will VRV work in a UP summer at 45°C+?",
    a: "Yes. VRV Alpha is rated to cool at outdoor temperatures up to 55°C and to heat down to −25°C wet bulb. Its sealed IP55 electrical box also keeps out the dust, insects and lizards that cause many summer breakdowns.",
  },
  {
    q: "Is VRV more expensive than ductable or split ACs?",
    a: "The upfront cost is higher, but VRV Alpha modules reach ISEER ratings of up to 11.44, and the system only runs the capacity that occupied rooms are calling for. For buildings with many rooms, varied occupancy or long operating hours, the running-cost savings usually recover the difference within a few years. We give a side-by-side comparison with every proposal.",
  },
  {
    q: "Do you handle VRV design, installation and service?",
    a: "Yes. As an authorised Daikin Solution Plaza we do the heat-load study, VRV and piping design, copper piping, commissioning with Daikin's automatic refrigerant charge, and AMC, across Bareilly, Shahjahanpur, Moradabad, Pilibhit, Badaun, Rampur, Rudrapur and Haldwani.",
  },
];
