// Floor standing (tower) ACs for /products/floor-standing-ac.
//
// Sources:
// - Daikin FVFS (R-32, cooling only, non-inverter): Daikin FVFS series brochure (4 pages).
//   Prices: Daikin price list w.e.f. 1 October 2026, quoted "+ GST" at the client's instruction.
//   FVFS48 is in the brochure but not on the price list, so it carries no price. The list
//   prints both FVFS24 and FVFS36 as 1-star; the brochure printed FVFS24 as 2-star. The list
//   is newer ("as per current prevailing star label"), so the page uses 1 star.
// - Daikin FVRN (cooling only) and FVQN (heat pump), R-410A: Daikin Solutions 360° brochure,
//   p. 48 and its specification page. Not on the current price list, so no prices.
// - Haier towers: haier.com/in commercial air conditioner product pages (Dec 2026). Prices
//   there are Haier's MRP, which in India includes all taxes. KD is a Haier dealer (confirmed by
//   the client, Dec 2026), so they are shown as the MRP we sell against. Where a Haier page disagrees with itself the headline MRP
//   is used and the conflict is noted below.

import { GST_RATE, KW_PER_TR, PRICE_LIST_DATE } from "./ductable";

export { GST_RATE, KW_PER_TR, PRICE_LIST_DATE };

export const FS_IMG = "/img/floor-standing";

export type TowerBrand = "Daikin" | "Haier";

export interface Dims {
  w: number;
  d: number;
  h: number;
}

export interface TowerModel {
  id: string;
  brand: TowerBrand;
  series: string;
  indoor: string;
  outdoor: string;
  /** Nominal tons as the maker prints them. */
  tr: number;
  kw?: number;
  btu?: number;
  inputW?: number;
  inverter: boolean;
  heatPump: boolean;
  heatKw?: number;
  cop?: number;
  eer?: number;
  iseer?: number;
  star?: number;
  refrigerant: "R-32" | "R-410A";
  /** Supply to the outdoor unit. */
  phase: 1 | 3;
  airflowCfm?: number;
  indoorDb?: string;
  outdoorDb?: number;
  indoorDims: Dims;
  indoorKg?: number;
  outdoorDims?: Dims;
  outdoorKg?: number;
  pipe?: { length: number; lift: number; horizontal?: number };
  ambient?: string;
  /** Daikin list MRP before GST. */
  mrp?: { indoor: number; outdoor: number };
  /** Haier's MRP as listed on haier.com (inclusive of taxes). */
  brandMrp?: number;
  slug?: string;
  image: string;
  note?: string;
}

const FVFS_INDOOR: Dims = { w: 600, d: 386, h: 1800 };
const FVRN_INDOOR: Dims = { w: 600, d: 350, h: 1850 };
const RR_BIG: Dims = { w: 1030, d: 400, h: 852 };

export const TOWERS: TowerModel[] = [
  {
    id: "fvfs24av16",
    brand: "Daikin",
    series: "FVFS",
    indoor: "FVFS24AV16",
    outdoor: "RGFS24AV16",
    tr: 2,
    kw: 7.1,
    btu: 24226,
    inputW: 1970,
    inverter: false,
    heatPump: false,
    iseer: 3.6,
    star: 1,
    refrigerant: "R-32",
    phase: 1,
    airflowCfm: 1059,
    indoorDb: "51/48/46",
    indoorDims: FVFS_INDOOR,
    indoorKg: 59,
    outdoorDims: { w: 845, d: 300, h: 595 },
    outdoorKg: 46.5,
    pipe: { length: 20, lift: 10 },
    ambient: "21–48 °C",
    mrp: { indoor: 54000, outdoor: 47600 },
    slug: "daikin-fvfs-fvfs24av16",
    image: `${FS_IMG}/daikin-fvfs.webp`,
  },
  {
    id: "fvfs36av16",
    brand: "Daikin",
    series: "FVFS",
    indoor: "FVFS36AV16",
    outdoor: "RGFS36AV16",
    tr: 3,
    kw: 10.5,
    btu: 35862,
    inputW: 3150,
    inverter: false,
    heatPump: false,
    iseer: 3.34,
    star: 1,
    refrigerant: "R-32",
    phase: 1,
    airflowCfm: 1059,
    indoorDb: "51/48/46",
    indoorDims: FVFS_INDOOR,
    indoorKg: 59,
    outdoorDims: { w: 940, d: 320, h: 990 },
    outdoorKg: 74,
    pipe: { length: 20, lift: 10 },
    ambient: "21–48 °C",
    mrp: { indoor: 54900, outdoor: 87700 },
    slug: "daikin-fvfs-fvfs36av16",
    image: `${FS_IMG}/daikin-fvfs.webp`,
    note: "Daikin's price list rates it 2.99 TR",
  },
  {
    id: "fvfs48av16",
    brand: "Daikin",
    series: "FVFS",
    indoor: "FVFS48AV16",
    outdoor: "RGFS48AY16",
    tr: 4,
    kw: 14,
    btu: 47770,
    inputW: 4590,
    inverter: false,
    heatPump: false,
    iseer: 3.05,
    star: 1,
    refrigerant: "R-32",
    phase: 3,
    airflowCfm: 1059,
    indoorDb: "51/48/46",
    indoorDims: FVFS_INDOOR,
    indoorKg: 59,
    outdoorDims: { w: 940, d: 320, h: 990 },
    outdoorKg: 85.5,
    pipe: { length: 30, lift: 15 },
    ambient: "21–48 °C",
    image: `${FS_IMG}/daikin-fvfs.webp`,
    note: "Not on the current price list: priced on request",
  },
  ...(
    [
      ["71", "RR71CGXY1A6", 2.4, 28500, 8.35, 2750, 1035, "49/47/44", 45, { w: 855, d: 328, h: 753 }, 56],
      ["100", "RR100DGXY16", 3.3, 40000, 11.72, 4050, 1035, "49/47/44", 45, RR_BIG, 95],
      ["125", "RR125DGXY16", 3.8, 45000, 13.19, 4750, 1035, "50/48/46", 48, RR_BIG, 98],
      ["140", "RR140DGXY16", 4.6, 55000, 16.12, 5490, 1170, "54/53/51", 51, RR_BIG, 105],
    ] as const
  ).map(
    ([n, outdoor, tr, btu, kw, inputW, airflowCfm, indoorDb, indoorKg, outdoorDims, outdoorKg]): TowerModel => ({
      id: `fvrn${n}axv16`,
      brand: "Daikin",
      series: "FVRN",
      indoor: `FVRN${n}AXV16`,
      outdoor,
      tr,
      kw,
      btu,
      inputW,
      inverter: false,
      heatPump: false,
      refrigerant: "R-410A",
      phase: 3,
      airflowCfm,
      indoorDb,
      indoorDims: FVRN_INDOOR,
      indoorKg,
      outdoorDims,
      outdoorKg,
      pipe: { length: 45, lift: 25 },
      image: `${FS_IMG}/daikin-fvrn.webp`,
    }),
  ),
  ...(
    [
      ["100", "RQ100DGXY1", 3.3, 40000, 11.72, undefined, 12.31, 3.14, 1035, "49/47/44", 58, 45, 95, 45, 25],
      ["125", "RQ125DGXY1", 3.8, 45000, 13.19, 2.82, 13.48, 3.02, 1035, "50/48/46", 60, 48, 98, 45, 25],
      ["140", "RQ140DGXY1", 4.6, 55000, 16.12, 2.94, 16, 3.01, 1170, "54/53/51", 65, 51, 105, 40, 20],
    ] as const
  ).map(
    ([n, outdoor, tr, btu, kw, eer, heatKw, cop, airflowCfm, indoorDb, outdoorDb, indoorKg, outdoorKg, length, lift]): TowerModel => ({
      id: `fvqn${n}axv1`,
      brand: "Daikin",
      series: "FVQN",
      indoor: `FVQN${n}AXV1`,
      outdoor,
      tr,
      kw,
      btu,
      inverter: false,
      heatPump: true,
      heatKw,
      cop,
      eer,
      refrigerant: "R-410A",
      phase: 3,
      airflowCfm,
      indoorDb,
      outdoorDb,
      indoorDims: FVRN_INDOOR,
      indoorKg,
      outdoorDims: RR_BIG,
      outdoorKg,
      pipe: { length, lift },
      image: `${FS_IMG}/daikin-fvrn.webp`,
      note: "Indoor fan runs on single phase; outdoor on three phase",
    }),
  ),
  {
    id: "ap96fs1era",
    brand: "Haier",
    series: "8 TR inverter tower",
    indoor: "AP96FS1ERA",
    outdoor: "1U96WS1QRB",
    tr: 8,
    inverter: true,
    heatPump: false,
    iseer: 3.3,
    refrigerant: "R-410A",
    phase: 3,
    airflowCfm: 2655,
    indoorDb: "60/58/56",
    outdoorDb: 68,
    indoorDims: { w: 1200, d: 420, h: 1880 },
    indoorKg: 133,
    outdoorDims: { w: 1050, d: 400, h: 1636 },
    outdoorKg: 155,
    pipe: { length: 90, lift: 20, horizontal: 60 },
    ambient: "18–60 °C",
    brandMrp: 349600,
    slug: "haier-8-ton-tower-ac-ap96fs1era",
    image: `${FS_IMG}/haier-8tr.webp`,
    note: "Haier's spec table prints ₹3,49,500; the listed MRP is ₹3,49,600",
  },
  {
    id: "ap48s6sk1fa",
    brand: "Haier",
    series: "4 TR inverter tower",
    indoor: "AP48S6SK1FA",
    outdoor: "1U48S6SC1SB",
    tr: 4,
    inverter: true,
    heatPump: false,
    iseer: 3.98,
    refrigerant: "R-32",
    phase: 3,
    airflowCfm: 1118,
    outdoorDb: 63,
    indoorDims: { w: 600, d: 350, h: 1850 },
    indoorKg: 50,
    outdoorDims: { w: 1050, d: 400, h: 840 },
    outdoorKg: 76,
    brandMrp: 259000,
    slug: "haier-4-ton-tower-ac-ap48s6sk1fa",
    image: `${FS_IMG}/haier-4tr-inverter.webp`,
  },
  {
    id: "ap48kc1era",
    brand: "Haier",
    series: "4 TR inverter heat pump tower",
    indoor: "AP48KC1ERA",
    outdoor: "1U48IC2ERB",
    tr: 4,
    inverter: true,
    heatPump: true,
    iseer: 3.5,
    refrigerant: "R-410A",
    phase: 3,
    airflowCfm: 1180,
    indoorDb: "49/45/41",
    outdoorDb: 58,
    indoorDims: { w: 600, d: 350, h: 1850 },
    indoorKg: 59,
    outdoorDims: { w: 948, d: 340, h: 1250 },
    outdoorKg: 96,
    pipe: { length: 80, lift: 30, horizontal: 50 },
    ambient: "Cooling 10–50 °C · heating −15 to 24 °C",
    brandMrp: 211600,
    slug: "haier-4-ton-tower-ac-ap48kc1era",
    image: `${FS_IMG}/haier-4tr-heatpump.webp`,
  },
  {
    id: "hpu-48cfai",
    brand: "Haier",
    series: "4 TR fixed-speed tower",
    indoor: "HPU-48CFAI",
    outdoor: "HPU-48CFAI",
    tr: 4,
    inverter: false,
    heatPump: false,
    iseer: 2.9,
    refrigerant: "R-32",
    phase: 3,
    outdoorDb: 65,
    indoorDims: { w: 386, d: 600, h: 1800 },
    indoorKg: 60,
    outdoorDims: { w: 383, d: 1032, h: 872 },
    outdoorKg: 80,
    pipe: { length: 30, lift: 30, horizontal: 15 },
    brandMrp: 242800,
    slug: "haier-4-ton-tower-ac-hpu-48cfai",
    image: `${FS_IMG}/haier-4tr-fixed.webp`,
    note: "Haier's spec table lists it as non-inverter (some of its feature text says inverter); the table prints ₹2,29,000 against a listed MRP of ₹2,42,800. Sizes are as Haier lists them",
  },
];

export const towerSetMrp = (m: TowerModel) => (m.mrp ? m.mrp.indoor + m.mrp.outdoor : undefined);
export const towerKw = (m: TowerModel) => m.kw ?? Math.round(m.tr * KW_PER_TR * 10) / 10;
export const PRICED_TOWERS = TOWERS.filter((m) => m.mrp);
export const FS_LOWEST_SET_MRP = Math.min(...PRICED_TOWERS.map((m) => towerSetMrp(m)!));
export const FS_MIN_TR = Math.min(...TOWERS.map((m) => m.tr));
export const FS_MAX_TR = Math.max(...TOWERS.map((m) => m.tr));
export const HAIER_8TR = TOWERS.find((m) => m.id === "ap96fs1era")!;
export const HAIER_4TR = TOWERS.find((m) => m.id === "ap48s6sk1fa")!;

export interface TowerSeries {
  id: string;
  brand: TowerBrand;
  name: string;
  line: string;
  image: string;
  features: string[];
  remote?: string;
}

export const SERIES: TowerSeries[] = [
  {
    id: "FVFS",
    brand: "Daikin",
    name: "FVFS",
    line: "R-32 cooling only, 2–4 TR. The one Daikin tower on the current price list.",
    image: `${FS_IMG}/daikin-fvfs.webp`,
    features: [
      "Air throw up to 70 ft (21.3 m)",
      "Auto horizontal swing, manual vertical louvres",
      "Auto random restart after a power cut: 64 timing patterns between 180 and 244 s, so a building's units don't all start together",
      "Turbo cool, dry mode, energy saver, 24 °C default",
      "Long-life filter, large buttons on the panel, backlit remote",
    ],
  },
  {
    id: "FVRN",
    brand: "Daikin",
    name: "FVRN",
    line: "R-410A cooling only, 2.4–4.6 TR, three phase.",
    image: `${FS_IMG}/daikin-fvrn.webp`,
    features: ["Selectable fan speed and quiet mode", "Dry mode", "Washable saranet filter", "45 m of piping, 25 m lift"],
    remote: "Wireless BRC52A62 standard; wired BRC51A62 optional",
  },
  {
    id: "FVQN",
    brand: "Daikin",
    name: "FVQN",
    line: "R-410A heat pump: cools in summer, heats in winter. 3.3–4.6 TR.",
    image: `${FS_IMG}/daikin-fvrn.webp`,
    features: ["Heating 12.3–16 kW at COP 3.0–3.1", "Same cabinet as FVRN", "Selectable fan speed, quiet and dry modes", "Washable saranet filter"],
    remote: "Wireless BRC52A61 standard; wired BRC51A61 optional",
  },
  {
    id: "haier",
    brand: "Haier",
    name: "Haier towers",
    line: "Supplied and installed by us as Haier dealers: inverter towers from 4 TR up to an 8 TR single unit, plus a fixed-speed 4 TR.",
    image: `${FS_IMG}/haier-8tr.webp`,
    features: ["8 TR in one cabinet", "Inverter cooling-only and heat pump 4 TR", "Three phase across the range"],
  },
];

/** The Haier 8 TR's published features, for the showcase. */
export const HAIER_8TR_FEATURES = [
  { title: "3D airflow", text: "160° of swing from two swing motors, with four flaps that move on their own." },
  { title: "Self clean", text: "A cleaning cycle for the indoor coil." },
  { title: "Wide voltage", text: "Runs on 300–460 V, which matters where three-phase supply sags." },
  { title: "Hidden display", text: "The LCD sits behind the panel and lights through it." },
  { title: "Hot-day rated", text: "Outdoor unit works from 18 to 60 °C." },
  { title: "Long piping", text: "Up to 90 m of pipe in total, 60 m horizontal and 20 m vertical." },
];

/** Rule-of-thumb loads for a first estimate; a site survey sets the final number. */
export const SPACE_USES = [
  { id: "showroom", label: "Showroom / shop", sqftPerTr: 90 },
  { id: "office", label: "Office / bank", sqftPerTr: 110 },
  { id: "restaurant", label: "Restaurant / banquet", sqftPerTr: 70 },
  { id: "home", label: "Home / lounge", sqftPerTr: 130 },
] as const;
export type SpaceUseId = (typeof SPACE_USES)[number]["id"];

/** FVFS published throw. */
export const FVFS_THROW_M = 21.3;

export const PLACEMENT = [
  {
    title: "Blow along the long side",
    text: "Stand the tower on a short wall so its air travels the length of the room. FVFS throws up to 21.3 m; past that, use a second unit at the far end.",
  },
  {
    title: "Keep the front clear",
    text: "No shelves, pillars or display racks in the first few metres. The return grille at the bottom needs open floor too.",
  },
  {
    title: "Outdoor unit within reach",
    text: "Each model has a maximum pipe run and lift (20 m on FVFS 2–3 TR, 45 m on FVRN, 90 m on the Haier 8 TR). We plan the route before you pick the spot.",
  },
  {
    title: "Three-phase where needed",
    text: "FVFS 2 and 3 TR run on single phase. FVFS 4 TR, FVRN, FVQN and the Haier towers need three phase at the outdoor unit.",
  },
  {
    title: "Drain to a floor trap",
    text: "Condensate leaves from the base. A floor trap or a short run to an outside drain beside the unit keeps it simple.",
  },
];

export const FS_SCOPE = [
  { item: "Survey and sizing", detail: "Room size, glass, people and kitchen load, checked on site." },
  { item: "Indoor and outdoor units", detail: "Daikin at list MRP + GST; Haier at its MRP, GST included." },
  { item: "Copper piping and insulation", detail: "Measured per metre after the route is fixed." },
  { item: "Drain, cabling and MCB", detail: "Single or three phase, depending on the model." },
  { item: "Outdoor stand or wall bracket", detail: "Stand for the larger outdoor units." },
  { item: "Installation and commissioning", detail: "Vacuum, gas check, airflow and temperature readings at handover." },
];

export const FS_FAQS = [
  {
    q: "When is a floor standing AC better than a split or a cassette?",
    a: "When there is no false ceiling for a cassette, the wall is glass or too short for a high-wall split, or the room is long and needs air pushed a long way. A tower stands on the floor, needs only a pipe hole and a drain, and the Daikin FVFS throws air up to 21.3 m.",
  },
  {
    q: "What is the price of a Daikin floor standing AC?",
    a: `Daikin's list of ${PRICE_LIST_DATE} has the FVFS 2 TR set at ₹1,01,600 and the 3 TR set at ₹1,42,600, both plus GST. Piping, drain, cabling and the stand are quoted after a site visit. The 4 TR FVFS and the FVRN and FVQN series are priced on request.`,
  },
  {
    q: "Is there an 8 ton floor standing AC?",
    a: "Yes. Haier's AP96FS1ERA is an 8 TR inverter tower with one outdoor unit, 2,655 CFM of airflow, a 90 m pipe limit and an outdoor unit rated up to 60 °C. Its MRP is ₹3,49,600 including GST, and we supply and install it as Haier dealers. It runs on three phase and the indoor unit is 1200 mm wide.",
  },
  {
    q: "Do floor standing ACs need three-phase power?",
    a: "The Daikin FVFS 2 TR and 3 TR run on single phase. The FVFS 4 TR, the FVRN and FVQN series and every Haier tower listed here need three phase at the outdoor unit.",
  },
  {
    q: "Can a floor standing AC heat as well?",
    a: "Yes. Daikin's FVQN series and Haier's AP48KC1ERA are heat pumps. The FVQN gives 12.3–16 kW of heat at a COP of about 3; the Haier is rated to heat down to −15 °C outside.",
  },
  {
    q: "How far can the outdoor unit be from the tower?",
    a: "It depends on the model: 20 m of pipe and 10 m of lift on FVFS 2–3 TR, 30 m and 15 m on FVFS 4 TR, 45 m and 25 m on FVRN, and up to 90 m in total on the Haier 8 TR.",
  },
];
