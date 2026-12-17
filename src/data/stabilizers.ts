// Voltage stabilizers for /products/stabilizers.
//
// Sources (the client's catalogues, Dec 2026, on ~/Desktop):
// - Microtek "Automatic Voltage Stabilizer" leaflet (STABILIZER-1720455240072.pdf): every
//   model with working range, capacity, application, warranty and MRP (₹). MRP in India is
//   tax-inclusive, so these prices carry "MRP incl. GST". The only priced catalogue.
// - V-Guard "Electronic Voltage Stabilizer" brochure, March 2022 (V-Guard_Voltage-Stabilizers.pdf):
//   range names, features and warranties by appliance. No working ranges or prices printed.
// - Servokon brochure (servokon stabiliser.pdf): series, model codes, features, warranties,
//   "up to 15 kVA", AC low-end options "from 80 V to 170 V", Shakti from 50 V, Two-in-One
//   from 45 V on two phases / 90 V on one, CMS 90–300 V with 200 V ±1 % output.
// - Bluebird "Electronic Voltage Stabilizer" leaflet (bluebird stabiliser copper.pdf): input
//   ranges 170–270 to 80–270 V, 0.5 to 10 kVA, features. Copper winding per the client's file name.
// Product photos are cropped from the same catalogues.

export const STAB_IMG = "/img/stabilizers";

export type StabBrand = "Microtek" | "V-Guard" | "Servokon" | "Bluebird";
export type Use = "ac" | "fridge" | "tv" | "washer" | "mains";

export const USES: { id: Use; label: string; short: string; blurb: string }[] = [
  { id: "ac", label: "Air conditioners", short: "AC", blurb: "Split and window ACs up to 2 ton. The compressor is what a bad supply kills first." },
  { id: "fridge", label: "Fridges & deep freezers", short: "Fridge", blurb: "A compressor that restarts on every dip burns out. These hold it off until the supply settles." },
  { id: "tv", label: "TVs & home theatre", short: "TV", blurb: "Low-draw units for LED TVs, set-top boxes and sound systems, with spike filtering." },
  { id: "washer", label: "Washing machines & microwaves", short: "Washer", blurb: "For control-board appliances: washing machines, microwave ovens, treadmills, dishwashers." },
  { id: "mains", label: "Whole home (mainline)", short: "Mainline", blurb: "One stabilizer at the main board for the whole house or shop, with MCB and bypass." },
];

/* ── Microtek: the priced range ──────────────────────────────────────────── */

export interface MicrotekModel {
  model: string;
  series: "Smart EM" | "Pearl EM" | "Pearl MCU" | "Smart EMR" | "EMR" | "EMT" | "EML";
  use: Use;
  /** Working input range, volts. */
  range: [number, number];
  amps: number;
  /** What it is rated for, as Microtek prints it. */
  fits: string;
  warranty: string;
  mrp: number;
  /** AC size in tons, for AC models. */
  ton?: 1.5 | 2;
}

const em = (series: "Smart EM" | "Pearl EM" | "Pearl MCU", model: string, lo: number, hi: number, amps: 12 | 15, mrp: number): MicrotekModel => ({
  model,
  series,
  use: "ac",
  range: [lo, hi],
  amps,
  ton: amps === 12 ? 1.5 : 2,
  fits: `AC up to ${amps === 12 ? "1.5" : "2"} ton`,
  warranty: "3 years onsite",
  mrp,
});

export const MICROTEK: MicrotekModel[] = [
  em("Smart EM", "SMART EM 4170+", 170, 270, 12, 2890),
  em("Smart EM", "SMART EM 4160+", 160, 285, 12, 4790),
  em("Smart EM", "SMART EM 4150+", 150, 280, 12, 4890),
  em("Smart EM", "SMART EM 4140+", 140, 290, 12, 5590),
  em("Smart EM", "SMART EM 4130+", 130, 300, 12, 6190),
  em("Smart EM", "SMART EM 5170+", 170, 270, 15, 4290),
  em("Smart EM", "SMART EM 5150+", 150, 290, 15, 6890),
  em("Smart EM", "SMART EM 5130+", 130, 300, 15, 8990),
  em("Pearl EM", "PEARL EM 4170+", 170, 270, 12, 2690),
  em("Pearl EM", "PEARL EM 4160+", 160, 285, 12, 3890),
  em("Pearl EM", "PEARL EM 4150+", 150, 280, 12, 4390),
  em("Pearl EM", "PEARL EM 4140+", 140, 290, 12, 5590),
  em("Pearl EM", "PEARL EM 4130+", 130, 300, 12, 6190),
  em("Pearl EM", "PEARL EM 4110", 110, 300, 12, 10090),
  em("Pearl EM", "PEARL EM 4090", 90, 300, 12, 10590),
  em("Pearl EM", "PEARL EM 5170+", 170, 270, 15, 3390),
  em("Pearl EM", "PEARL EM 5150+", 150, 290, 15, 4790),
  em("Pearl EM", "PEARL EM 5130+", 130, 300, 15, 6890),
  em("Pearl EM", "PEARL EM 5090", 90, 300, 15, 12190),
  em("Pearl MCU", "PEARL MCU 4170+", 170, 270, 12, 3190),
  em("Pearl MCU", "PEARL MCU 4150+", 150, 290, 12, 5590),
  em("Pearl MCU", "PEARL MCU 4130+", 130, 300, 12, 6990),
  { model: "SMART EMR 2013", series: "Smart EMR", use: "fridge", range: [130, 295], amps: 2, fits: "1 fridge up to 300 L", warranty: "3 years", mrp: 1990 },
  { model: "SMART EMR 2090", series: "Smart EMR", use: "fridge", range: [90, 260], amps: 2, fits: "1 fridge up to 300 L", warranty: "3 years", mrp: 2890 },
  { model: "SMART EMR 4013", series: "Smart EMR", use: "fridge", range: [130, 295], amps: 4, fits: "1 fridge up to 600 L, or 1 deep freezer up to 4 A", warranty: "3 years", mrp: 2990 },
  { model: "EMR 2013", series: "EMR", use: "fridge", range: [130, 295], amps: 2, fits: "1 fridge up to 300 L", warranty: "3 years", mrp: 1650 },
  { model: "EMR 2090", series: "EMR", use: "fridge", range: [90, 260], amps: 2, fits: "1 fridge up to 300 L", warranty: "3 years", mrp: 2590 },
  { model: "EMR 4013", series: "EMR", use: "fridge", range: [130, 295], amps: 4, fits: "1 fridge up to 600 L, or 1 deep freezer up to 4 A", warranty: "3 years", mrp: 2450 },
  { model: "EMR 4090", series: "EMR", use: "fridge", range: [90, 260], amps: 4, fits: "1 fridge up to 600 L, or 1 deep freezer up to 4 A", warranty: "3 years", mrp: 4390 },
  { model: "EMT 0790", series: "EMT", use: "tv", range: [90, 300], amps: 0.7, fits: '1 LED TV up to 81 cm (32") + 1 DVD/DTH', warranty: "3 years", mrp: 1790 },
  { model: "EMT 1390", series: "EMT", use: "tv", range: [90, 300], amps: 1.3, fits: '1 LED TV up to 122 cm (48") + 1 DVD/DTH', warranty: "3 years", mrp: 2090 },
  { model: "EMT 2090", series: "EMT", use: "tv", range: [90, 300], amps: 2, fits: '1 LED TV up to 165 cm (65") + 1 DVD/DTH, or 3 LED/3D TVs up to 107 cm (42") & home theatre', warranty: "3 years", mrp: 3190 },
  { model: "EMT 3090", series: "EMT", use: "tv", range: [90, 290], amps: 3, fits: '1 LED/3D TV up to 122 cm (48") + home theatre + 1 DVD/DTH', warranty: "3 years", mrp: 3890 },
  { model: "EML 2090", series: "EML", use: "mains", range: [100, 290], amps: 6, fits: "General purpose, mains", warranty: "2 years onsite", mrp: 7190 },
  { model: "EML 3090", series: "EML", use: "mains", range: [90, 300], amps: 10, fits: "General purpose, mains", warranty: "2 years onsite", mrp: 9490 },
  { model: "EML 5090", series: "EML", use: "mains", range: [90, 300], amps: 15, fits: "General purpose, mains", warranty: "2 years onsite", mrp: 13290 },
  { model: "EML 8090", series: "EML", use: "mains", range: [100, 290], amps: 25, fits: "General purpose, mains", warranty: "2 years onsite", mrp: 19990 },
  { model: "EML 10090", series: "EML", use: "mains", range: [100, 290], amps: 25, fits: "General purpose, mains", warranty: "2 years onsite", mrp: 20490 },
];

export const MICROTEK_SERIES: Record<MicrotekModel["series"], { label: string; img: string; note: string }> = {
  "Smart EM": { label: "Smart EM (premium)", img: "microtek-smart-em", note: "Premium wall-mount cabinet with digital display" },
  "Pearl EM": { label: "Pearl EM", img: "microtek-pearl-em", note: "Wall-mount with digital display; the 4090/5090 work down to 90 V" },
  "Pearl MCU": { label: "Pearl MCU (copper transformer)", img: "microtek-pearl-em", note: "Pearl cabinet with a copper transformer" },
  "Smart EMR": { label: "Smart EMR (premium)", img: "microtek-emr", note: "Round premium units for fridges and freezers" },
  EMR: { label: "EMR", img: "microtek-emr", note: "For one refrigerator or deep freezer" },
  EMT: { label: "EMT", img: "microtek-emt", note: "For LED TVs, set-top boxes and home theatre" },
  EML: { label: "EML (mains)", img: "microtek-eml", note: "Mainline units from 6 A to 25 A" },
};

export const MICROTEK_FEATURES = ["Smart time delay", "Silver-contact relay", "Intelli auto start", "Low & high cut", "Intelli thermal management"];

/* ── Unpriced series from the other three catalogues ─────────────────────── */

export interface StabSeries {
  id: string;
  brand: Exclude<StabBrand, "Microtek">;
  name: string;
  uses: Use[];
  img: string;
  models: string[];
  /** Working input range, if the catalogue prints one. */
  range?: [number, number];
  /** Lowest working input the catalogue states, if no full range is printed. */
  lowestV?: number;
  capacity?: string;
  features: string[];
  warranty: string;
  note?: string;
}

export const SERIES: StabSeries[] = [
  // V-Guard
  {
    id: "vguard-ac",
    brand: "V-Guard",
    name: "V-Guard AC stabilizers",
    uses: ["ac"],
    img: "vguard-ac",
    models: ["Arizor 4150", "VWI 400", "VWR 400 Plus", "VG 400", "VTI 4150", "VGB 500 Digital"],
    features: ["Intelligent time delay for the compressor", "Low & high voltage cut-off", "Built-in thermal overload protection", "Wall-mount cabinet, digital display", "Arizor 4150 and VWI 400 rated for regular and inverter ACs"],
    warranty: "3 years",
  },
  {
    id: "vguard-energy",
    brand: "V-Guard",
    name: "V-Guard AC stabilizer with energy monitoring",
    uses: ["ac"],
    img: "vguard-energy",
    models: [],
    features: ["Measures the energy your AC uses", "Intelligent time delay", "Low & high voltage cut-off", "Thermal overload protection", "Digital display"],
    warranty: "3 years",
  },
  {
    id: "vguard-fridge",
    brand: "V-Guard",
    name: "V-Guard stabilizer for inverter refrigerators",
    uses: ["fridge"],
    img: "vguard-fridge",
    models: ["VGSD 50", "VSDI 50"],
    features: ["Fail-safe circuit cuts power if a component fails", "Automatic restart when the supply returns to a safe range", "Low & high voltage cut-off", "ABS cabinet, digital display"],
    warranty: "5 years",
  },
  {
    id: "vguard-tv",
    brand: "V-Guard",
    name: "V-Guard digital stabilizer for smart LED TVs",
    uses: ["tv"],
    img: "vguard-tv",
    models: ["Mini Crystal"],
    features: ["Line noise and spike protection", "Generator compatible", "Zero-cross detection, output correction without a break", "Mains turn-on delay, digital display"],
    warranty: "3 years",
  },
  {
    id: "vguard-washer",
    brand: "V-Guard",
    name: "V-Guard stabilizer for washing machines & microwaves",
    uses: ["washer"],
    img: "vguard-washer",
    models: [],
    features: ["Also for treadmills and dishwashers", "Withstands inrush current", "Low & high voltage cut-off", "Mains turn-on delay, digital display, ABS body"],
    warranty: "3 years",
  },
  {
    id: "vguard-mainline",
    brand: "V-Guard",
    name: "V-Guard mainline stabilizer",
    uses: ["mains"],
    img: "vguard-mainline",
    models: [],
    features: ["MCB overload protection", "Bypass option", "Low & high voltage cut-off, wide input range", "Table-top cabinet, digital display"],
    warranty: "2 years",
  },
  // Servokon
  {
    id: "servokon-ac",
    brand: "Servokon",
    name: "Servokon AC stabilizers, 1.5 & 2 ton",
    uses: ["ac"],
    img: "servokon-ac",
    models: ["SK 417", "SK 416", "SK 415", "SK 413", "SK 410", "SK 480", "SK 42P", "SK 517", "SK 516", "SK 515", "SK 513", "SK 510", "SK 580", "SK 52P"],
    lowestV: 80,
    features: ["Low-end options from 170 V down to 80 V", "Microprocessor control", "High & low cut-off, thermal overload protection", "Built-in time delay relay"],
    warranty: "3 years",
    note: "SK 4xx for 1.5 ton, SK 5xx for 2 ton",
  },
  {
    id: "servokon-fridge",
    brand: "Servokon",
    name: "Servokon refrigerator series",
    uses: ["fridge"],
    img: "servokon-fridge",
    models: ["SKR 0513", "SKR 0590", "SKR 113", "SKR 190"],
    features: ["Advanced time delay protects the compressor", "High & low cut-off, thermal overload protection", "Power-saving technology"],
    warranty: "2 years",
  },
  {
    id: "servokon-washer",
    brand: "Servokon",
    name: "Servokon washing machine & microwave series",
    uses: ["washer"],
    img: "servokon-fridge",
    models: ["SKW 213", "SKW 290"],
    features: ["Protects control boards from sudden fluctuations", "High & low cut-off, thermal overload protection", "Built-in time delay relay"],
    warranty: "2 years",
  },
  {
    id: "servokon-cms",
    brand: "Servokon",
    name: "Servokon CMS constant mainline stabilizer",
    uses: ["mains"],
    img: "servokon-cms",
    models: ["CMS 5", "CMS 10"],
    range: [90, 300],
    features: ["Constant 200 V output, ±1 %", "100 % copper wound", "Relay-free, noise-free operation", "Microprocessor control, high & low cut-off"],
    warranty: "1 year",
  },
  {
    id: "servokon-mainline",
    brand: "Servokon",
    name: "Servokon mainline series",
    uses: ["mains"],
    img: "servokon-mainline",
    models: ["SKM 310", "SKM 513", "SKM 510", "SKM 590 XP", "SKM 52P", "SKM 1010", "SKM 1090 XP", "SKM 102P"],
    capacity: "3 to 10 kVA",
    features: ["Double MCBs, thermal overload protection", "Built-in bypass", "Built-in time delay relay", "Sized for a home including one AC"],
    warranty: "2 years",
  },
  {
    id: "servokon-shakti",
    brand: "Servokon",
    name: "Servokon Shakti series",
    uses: ["mains"],
    img: "servokon-shakti",
    models: ["SKM Shakti 5", "SKM Shakti 10"],
    lowestV: 50,
    features: ["Gives a working output from inputs as low as 50 V", "Double MCBs, bypass, thermal overload protection", "Built-in time delay relay"],
    warranty: "2 years",
  },
  {
    id: "servokon-two-in-one",
    brand: "Servokon",
    name: "Servokon Two-in-One series",
    uses: ["mains"],
    img: "servokon-two-in-one",
    models: ["SKM TO 5", "SKM TO 10"],
    lowestV: 45,
    features: ["Takes one phase or two phases in", "Two phases: works from 45 V", "One phase: works from 90 V", "Thermal overload protection, time delay relay"],
    warranty: "2 years",
  },
  // Bluebird
  {
    id: "bluebird",
    brand: "Bluebird",
    name: "Bluebird digital voltage stabilizer (copper)",
    uses: ["ac", "mains"],
    img: "bluebird-wall",
    models: ["170–270 V", "150–280 V", "140–280 V", "130–280 V", "100–270 V", "80–270 V"],
    range: [80, 270],
    capacity: "0.5 to 10 kVA",
    features: ["Copper winding, vacuum-impregnated transformer", "Microprocessor-controlled relay switching", "Slim, wall-mount powder-coated metal cabinet", "High & low voltage trip with time delay (optional)", "Tested to IS specifications"],
    warranty: "Ask us",
    note: "Choose the input range; capacities to order",
  },
];

/* ── Our selling prices (from the client, 17 Dec 2026, GST included) ─────── */

export interface OurPrice {
  brand: Exclude<StabBrand, "Servokon">;
  kva: 4 | 5;
  ton: 1.5 | 2;
  /** Low end of the working range. */
  lowV: number;
  /** Full range where the maker prints one for a 130 V unit. */
  range?: [number, number];
  price: number;
  img: string;
  note: string;
}

const op = (brand: OurPrice["brand"], kva: 4 | 5, price: number, img: string, note: string, range?: [number, number]): OurPrice => ({
  brand,
  kva,
  ton: kva === 4 ? 1.5 : 2,
  lowV: 130,
  range,
  price,
  img,
  note,
});

export const OUR_PRICES: OurPrice[] = [
  op("Microtek", 4, 4200, "microtek-pearl-em", "Digital display, wall mount", [130, 300]),
  op("Microtek", 5, 5200, "microtek-pearl-em", "Digital display, wall mount", [130, 300]),
  op("V-Guard", 4, 4800, "vguard-ac", "Time delay, thermal overload cut-off"),
  op("V-Guard", 5, 5800, "vguard-ac", "Time delay, thermal overload cut-off"),
  op("Bluebird", 4, 6500, "bluebird-wall", "Copper winding, wall mount", [130, 280]),
  op("Bluebird", 5, 7500, "bluebird-wall", "Copper winding, wall mount", [130, 280]),
];

export const BRAND_INFO: Record<StabBrand, { line: string; img: string }> = {
  Microtek: { line: "Every model priced: working range, capacity and MRP for ACs, fridges, TVs and mains.", img: "microtek-range" },
  "V-Guard": { line: "A stabilizer for each appliance, including inverter fridges and an AC unit that measures energy use.", img: "vguard-ac" },
  Servokon: { line: "Making stabilizers and transformers since 1990. Mainline units that run from 50 V, up to 15 kVA.", img: "servokon-mainline" },
  Bluebird: { line: "Copper-wound, wall-mount stabilizers from 0.5 to 10 kVA, in six input ranges down to 80 V.", img: "bluebird-wall" },
};

/** Working-range bars for the hero chart: each a family with a printed range. */
export const RANGE_BARS: { label: string; brand: StabBrand; range: [number, number]; use: Use }[] = [
  { label: "Microtek Pearl EM 4090 / 5090", brand: "Microtek", range: [90, 300], use: "ac" },
  { label: "Microtek EM 4130+ / 5130+", brand: "Microtek", range: [130, 300], use: "ac" },
  { label: "Microtek EM 4170+ / 5170+", brand: "Microtek", range: [170, 270], use: "ac" },
  { label: "Bluebird, 80–270 V option", brand: "Bluebird", range: [80, 270], use: "ac" },
  { label: "Microtek EMR 2090 / 4090", brand: "Microtek", range: [90, 260], use: "fridge" },
  { label: "Microtek EMT", brand: "Microtek", range: [90, 300], use: "tv" },
  { label: "Microtek EML 3090 / 5090", brand: "Microtek", range: [90, 300], use: "mains" },
  { label: "Servokon CMS", brand: "Servokon", range: [90, 300], use: "mains" },
];

/* ── Whole-home sizing ───────────────────────────────────────────────────── */

/** Typical running watts. Nameplates vary; the sizer says so. */
export const LOADS: { id: string; label: string; watts: number; max: number }[] = [
  { id: "ac15", label: "1.5 ton AC", watts: 1700, max: 4 },
  { id: "ac1", label: "1 ton AC", watts: 1100, max: 4 },
  { id: "ac2", label: "2 ton AC", watts: 2300, max: 3 },
  { id: "fridge", label: "Refrigerator", watts: 250, max: 3 },
  { id: "tv", label: "LED TV + set-top box", watts: 150, max: 4 },
  { id: "washer", label: "Washing machine", watts: 500, max: 2 },
  { id: "microwave", label: "Microwave oven", watts: 1200, max: 1 },
  { id: "pump", label: "1 HP water pump", watts: 750, max: 2 },
  { id: "rooms", label: "Room of fans & lights", watts: 200, max: 8 },
];

/** Power factor and headroom used by the sizer. */
export const SIZING = { powerFactor: 0.8, headroom: 1.25, volts: 230 };

export const STAB_FAQS = [
  {
    q: "What size stabilizer does a 1.5 ton or 2 ton AC need?",
    a: "Microtek rates its 12 A AC models (the 41xx codes, often called 4 kVA) for ACs up to 1.5 ton and its 15 A models (51xx, 5 kVA) for up to 2 ton. Servokon splits the same way: SK 4xx for 1.5 ton, SK 5xx for 2 ton. Then pick the working range by the lowest voltage your supply drops to.",
  },
  {
    q: "Does an inverter AC need a stabilizer?",
    a: "Inverter ACs tolerate a wider band than fixed-speed ones, and the manual states it. If your supply stays inside that band, you may not need one. If it drops below or spikes above it, which is common in summer evenings and on generator changeovers, a stabilizer protects the outdoor PCB and compressor. V-Guard's Arizor 4150 and VWI 400 are rated for both regular and inverter ACs.",
  },
  {
    q: "How do I choose the working range?",
    a: "Note the lowest voltage you see in a bad hour (a cheap plug-in meter shows it) and pick a model whose range starts below that. Wider ranges cost more: a Microtek Pearl EM 4170+ (170–270 V) is ₹2,690 MRP, the Pearl EM 4090 (90–300 V) is ₹10,590. Use the voltage slider at the top of this page to see which models cover your supply.",
  },
  {
    q: "What is a mainline stabilizer and when is it worth it?",
    a: "A mainline stabilizer sits at the main distribution board and feeds the whole house or shop, so every appliance is covered at once. It makes sense where the whole supply is poor. Size it on the total running load with headroom; the sizer on this page does that. Servokon's Shakti series keeps giving a working output from inputs as low as 50 V.",
  },
  {
    q: "What do low cut, high cut and time delay mean?",
    a: "Low cut and high cut are the input voltages outside which the stabilizer disconnects the appliance instead of passing on a voltage it cannot correct. Time delay holds the output off for a few minutes after power returns, so a compressor is not restarted against high pressure. Every model on this page has both.",
  },
  {
    q: "Copper or aluminium winding?",
    a: "Copper winding runs cooler and handles overloads better, which is why it is sold as a premium option. Bluebird's stabilizers and Microtek's Pearl MCU models use copper, as does Servokon's CMS. For an AC in a hot room it is worth the difference.",
  },
  {
    q: "What warranty do these stabilizers have?",
    a: "As each maker prints it: Microtek AC models 3 years onsite, fridge and TV models 3 years, mains models 2 years onsite. V-Guard 3 years for AC, TV and washer units, 5 years for inverter-fridge units, 2 years for mainline. Servokon 3 years for AC models, 2 years for fridge, washer and mainline series, 1 year for CMS.",
  },
  {
    q: "Do you install stabilizers?",
    a: "Yes. We supply and fit AC and mainline stabilizers across Bareilly, Shahjahanpur and West UP, usually with the AC itself. For a mainline unit we check the board, the load and the earthing first.",
  },
];
