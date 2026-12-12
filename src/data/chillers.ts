// Chillers for /products/chiller-system: Daikin, Kirloskar and Blue Star.
//
// Sources (Dec 2026):
// - Daikin: daikinindia.com chillers category and its centrifugal, screw and scroll series
//   pages (model names and TR ranges only); Daikin PFS-B water-cooled screw chiller brochure
//   (PFS-B/2014) for features, controls and the physical-data table.
// - Kirloskar: Kirloskar Chillers corporate brochure (TurboLev, TurboTek, Prodigy, Scroll).
// - Blue Star: bluestarindia.com chillers pages and their linked product pages.
// No prices are published for chillers; they are quoted per project, so no Offers.
// Efficiency claims are each maker's own and are attributed on the page.

export const CHILLER_IMG = "/img/chillers";
export const KW_PER_TR = 3.517;

export type ChillerBrand = "Daikin" | "Kirloskar" | "Blue Star";
export type Compressor = "scroll" | "screw" | "centrifugal" | "maglev";
export type Cooling = "air" | "water";
export type Duty = "comfort" | "process" | "brine" | "datacenter";

export interface ChillerSeries {
  id: string;
  brand: ChillerBrand;
  name: string;
  /** What the maker calls it, as printed. */
  kind: string;
  compressor: Compressor;
  /** TR range for each condenser type offered; a null minimum means "up to". */
  range: Partial<Record<Cooling, [number | null, number]>>;
  /** Condenser type isn't stated by the maker. */
  coolingUnstated?: boolean;
  duty: Duty;
  refrigerant?: string;
  inverter?: boolean;
  image: string;
  points: string[];
  source: string;
}

const DK = "https://daikinindia.com/products-services/chillers";
const BS = "https://www.bluestarindia.com/products/central-air-conditioning/chillers";
const KIR = "Kirloskar Chillers brochure";

export const CHILLER_SERIES: ChillerSeries[] = [
  // ── Daikin ──
  {
    id: "daikin-pfs", brand: "Daikin", name: "PFS-B", kind: "Water-cooled single-screw chiller", compressor: "screw",
    range: { water: [100, 500] }, duty: "comfort", refrigerant: "R134a", image: `${CHILLER_IMG}/daikin-pfs.webp`,
    points: [
      "Single-screw compressor: Daikin rates bearing life at 3–4 times a twin screw, with lower noise and vibration",
      "Stepless capacity control and an electronic expansion valve; leaving water held to ±0.1 °C",
      "Colour touch screen, RS485 to the BMS, 7-day scheduler, lead-lag between compressors",
      "Starts and stops the chilled-water pump, condenser pump and cooling-tower fans itself",
    ],
    source: "Daikin PFS-B brochure",
  },
  {
    id: "daikin-pfs-vfd", brand: "Daikin", name: "PFS-VFD Flooded", kind: "Water-cooled screw with VFD, flooded evaporator", compressor: "screw",
    range: { water: [100, 330] }, duty: "comfort", inverter: true, image: `${CHILLER_IMG}/daikin-pfs.webp`,
    points: ["Variable-speed drive for part-load efficiency", "Flooded evaporator"], source: `${DK}/screw-chillers/water-cooled-air-cooled`,
  },
  {
    id: "daikin-pfs-v", brand: "Daikin", name: "PFS-V Falling Film", kind: "Water-cooled screw, falling-film evaporator", compressor: "screw",
    range: { water: [420, 460] }, duty: "comfort", image: `${CHILLER_IMG}/daikin-pfs.webp`,
    points: ["Falling-film evaporator: needs less refrigerant than a flooded one", "Offered at 420 and 460 TR"], source: `${DK}/screw-chillers/water-cooled-air-cooled`,
  },
  {
    id: "daikin-ewad", brand: "Daikin", name: "EWAD", kind: "Air-cooled screw chiller", compressor: "screw",
    range: { air: [50, 570] }, duty: "comfort", image: `${CHILLER_IMG}/daikin-screw-range.webp`,
    points: ["No cooling tower or condenser pumps: sits on the roof or in the yard"], source: `${DK}/screw-chillers/water-cooled-air-cooled`,
  },
  {
    id: "daikin-ewad-vfd", brand: "Daikin", name: "EWAD-VFD", kind: "Air-cooled screw chiller with VFD", compressor: "screw",
    range: { air: [50, 500] }, duty: "comfort", inverter: true, image: `${CHILLER_IMG}/daikin-screw-range.webp`,
    points: ["Variable-speed compressor drive for part-load efficiency"], source: `${DK}/screw-chillers/water-cooled-air-cooled`,
  },
  {
    id: "daikin-uaa", brand: "Daikin", name: "UAA", kind: "Air-cooled screw chiller", compressor: "screw",
    range: { air: [50, 400] }, duty: "comfort", image: `${CHILLER_IMG}/daikin-screw-range.webp`,
    points: ["Air-cooled screw from 50 TR"], source: `${DK}/screw-chillers/water-cooled-air-cooled`,
  },
  {
    id: "daikin-wsc", brand: "Daikin", name: "WSC", kind: "Centrifugal chiller, single compressor", compressor: "centrifugal",
    range: { water: [200, 1250] }, duty: "comfort", image: `${CHILLER_IMG}/daikin-centrifugal.webp`,
    points: ["Single centrifugal compressor up to 1,250 TR"], source: `${DK}/centrifugal-chillers/centrifugal`,
  },
  {
    id: "daikin-wdc", brand: "Daikin", name: "WDC", kind: "Centrifugal chiller, dual compressor", compressor: "centrifugal",
    range: { water: [400, 2700] }, duty: "comfort", image: `${CHILLER_IMG}/daikin-centrifugal.webp`,
    points: ["Two compressors on one shell: half the plant keeps running if one is serviced", "The largest in this list, to 2,700 TR"], source: `${DK}/centrifugal-chillers/centrifugal`,
  },
  {
    id: "daikin-htmxe", brand: "Daikin", name: "HTMXE", kind: "Centrifugal chiller with magnetic-bearing compressors", compressor: "maglev",
    range: { water: [170, 400] }, duty: "comfort", inverter: true, image: `${CHILLER_IMG}/daikin-centrifugal.webp`,
    points: ["Magnetic bearings: no oil, no contact, no wear"], source: `${DK}/centrifugal-chillers/centrifugal`,
  },
  {
    id: "daikin-ual-er5", brand: "Daikin", name: "UAL ER5", kind: "Air-cooled inverter scroll chiller, heat pump", compressor: "scroll",
    range: { air: [2, 12] }, duty: "comfort", inverter: true, image: `${CHILLER_IMG}/daikin-scroll.webp`,
    points: ["Mini chiller from 2 TR, heating and cooling", "Chilled or hot water to fan coils in a villa or small office"], source: `${DK}/scroll-chillers/air-cooled-scroll`,
  },
  {
    id: "daikin-ual-modular", brand: "Daikin", name: "UAL Modular", kind: "Air-cooled modular scroll chiller", compressor: "scroll",
    range: { air: [17, 37] }, duty: "comfort", image: `${CHILLER_IMG}/daikin-scroll.webp`,
    points: ["Modules combine for bigger plants", "Cooling-only (CO) and heat-pump (HD) versions"], source: `${DK}/scroll-chillers/air-cooled-scroll`,
  },
  {
    id: "daikin-uwl", brand: "Daikin", name: "UWL", kind: "Water-cooled mini scroll chiller", compressor: "scroll",
    range: { water: [20, 40] }, duty: "comfort", image: `${CHILLER_IMG}/daikin-scroll.webp`,
    points: ["Compact water-cooled chiller; heat-pump model on request"], source: `${DK}/scroll-chillers/air-cooled-scroll`,
  },

  // ── Kirloskar ──
  {
    id: "kirloskar-turbolev", brand: "Kirloskar", name: "TurboLev", kind: "Water-cooled centrifugal with magnetic-bearing compressors", compressor: "maglev",
    range: { water: [95, 1200] }, duty: "comfort", inverter: true, image: `${CHILLER_IMG}/kirloskar-turbolev.webp`,
    points: [
      "Frictionless, oil-free operation; starting current under 2 A",
      "Surge-line control; Kirloskar cites outstanding part-load performance",
      "Performance certified to AHRI 550/590 and 551/591; witnessed testing optional",
      "K-Connect web monitoring (optional)",
    ],
    source: KIR,
  },
  {
    id: "kirloskar-turbotek", brand: "Kirloskar", name: "TurboTek", kind: "Water-cooled centrifugal chiller", compressor: "centrifugal",
    range: { water: [200, 2400] }, duty: "comfort", refrigerant: "R134a", image: `${CHILLER_IMG}/kirloskar-turbotek.webp`,
    points: [
      "High-speed gear drive; stepless capacity control down to 10%",
      "13″ LED touch-screen controller; BMS compatible; K-Connect web monitoring",
      "400 V, 3.3–6.6 kV or 11 kV motors; star-delta, soft starter, VFD, DOL or ATS starters",
      "Tubes in Cu, SS, CuNi or Ti; marine water boxes for easy tube cleaning",
    ],
    source: KIR,
  },
  {
    id: "kirloskar-prodigy-water", brand: "Kirloskar", name: "Prodigy (water-cooled)", kind: "Water-cooled screw chiller", compressor: "screw",
    range: {}, duty: "comfort", refrigerant: "R134a, R407C or R1234ze", image: `${CHILLER_IMG}/kirloskar-water-screw.webp`,
    points: [
      "Stepless capacity control; 7″ touch-screen controller; BMS compatible",
      "Star-delta, soft-start or VFD starter; tubes in Cu, SS, CuNi or Ti",
      "Brine version for −20 to +4 °C leaving temperature",
      "KHP heat-recovery version: up to 1,000 kW of total heat recovery",
    ],
    source: KIR,
  },
  {
    id: "kirloskar-prodigy-air", brand: "Kirloskar", name: "Prodigy (air-cooled)", kind: "Air-cooled screw chiller", compressor: "screw",
    range: {}, duty: "comfort", refrigerant: "R134a or R407C", image: `${CHILLER_IMG}/kirloskar-air-screw.webp`,
    points: [
      "Adiabatic cooling kit for hot, dry sites",
      "Partial or total heat recovery; reverse-cycle heat pump option",
      "Chiller plant manager controls chillers, pumps, tower fans and valves together",
    ],
    source: KIR,
  },
  {
    id: "kirloskar-scroll", brand: "Kirloskar", name: "Scroll", kind: "Air-cooled scroll chiller", compressor: "scroll",
    range: { air: [11, 44] }, duty: "comfort", image: `${CHILLER_IMG}/kirloskar-scroll.webp`,
    points: [
      "11–44 TR (38.7–154.7 kW); pre-wired, factory charged and tested",
      "Multiple compressors on independent circuits for part load and redundancy",
      "Modular: several units run in parallel; BMS over open protocols (optional)",
    ],
    source: KIR,
  },

  // ── Blue Star ──
  {
    id: "bluestar-scroll-star", brand: "Blue Star", name: "Star-labelled scroll", kind: "Air- and water-cooled 3-star scroll chiller", compressor: "scroll",
    range: { air: [10, 70], water: [13, 65] }, duty: "comfort", image: `${CHILLER_IMG}/bluestar-scroll-star.webp`,
    points: ["BEE 3-star labelled", "Anti-corrosion coating; BMS compatible"], source: `${BS}/scroll-chillers/air-cooled-and-water-cooled-star-labelled-scroll-chillers`,
  },
  {
    id: "bluestar-scroll-fixed", brand: "Blue Star", name: "Scroll", kind: "Air- and water-cooled scroll chiller", compressor: "scroll",
    range: { air: [10, 120], water: [10, 85] }, duty: "comfort", refrigerant: "R407C or R410A", image: `${CHILLER_IMG}/bluestar-scroll-fixed.webp`,
    points: ["Multiple scroll compressors, tandem option; capacity steps", "Low starting current; BMS compatible"], source: `${BS}/scroll-chillers/air-cooled-and-water-cooled-scroll-chillers`,
  },
  {
    id: "bluestar-scroll-inverter", brand: "Blue Star", name: "Inverter scroll", kind: "Air- and water-cooled inverter scroll chiller", compressor: "scroll",
    range: { air: [12, 72], water: [13, 78] }, duty: "comfort", refrigerant: "R410A", inverter: true, image: `${CHILLER_IMG}/bluestar-scroll-inv.webp`,
    points: ["Blue Star claims up to 25% energy savings over fixed speed", "Y-design condenser takes 25% less floor space (Blue Star)", "Touch screen option; BMS compatible"], source: `${BS}/scroll-chillers/inverter-scroll-chillers`,
  },
  {
    id: "bluestar-air-screw", brand: "Blue Star", name: "Air-cooled screw", kind: "Air-cooled twin-screw chiller", compressor: "screw",
    range: { air: [70, 520] }, duty: "comfort", refrigerant: "R134a", image: `${CHILLER_IMG}/bluestar-acscrew.webp`,
    points: ["Single (70–200 TR) and twin compressor (135–520 TR) versions", "Runs down to 0 °C ambient; 24×7 remote monitoring", "Meets ECBC and ASHRAE 90.1"], source: `${BS}/screw-chillers/air-cooled-screw-chillers-fixed-speed`,
  },
  {
    id: "bluestar-air-screw-vfd", brand: "Blue Star", name: "Air-cooled screw VFD", kind: "Air-cooled twin-screw chiller with VFD", compressor: "screw",
    range: { air: [70, 540] }, duty: "comfort", refrigerant: "R134a", inverter: true, image: `${CHILLER_IMG}/bluestar-acscrew-vfd.webp`,
    points: ["BEE 4-star", "Starting current 70 A against 750 A direct-on-line (Blue Star)", "EC fans; restarts in 90 s"], source: `${BS}/screw-chillers/air-cooled-screw-chillers-with-variable-frequency-drives`,
  },
  {
    id: "bluestar-water-screw", brand: "Blue Star", name: "Water-cooled screw", kind: "Water-cooled twin-screw chiller", compressor: "screw",
    range: { water: [80, 600] }, duty: "comfort", image: `${CHILLER_IMG}/bluestar-wcscrew.webp`,
    points: ["Single (80–285 TR) and twin compressor (160–600 TR)", "Meets ASHRAE 90.1-2015 and ECBC; 24×7 remote monitoring"], source: `${BS}/screw-chillers/water-cooled-screw-chillers-fixed-speed`,
  },
  {
    id: "bluestar-water-screw-vfd", brand: "Blue Star", name: "Water-cooled screw VFD", kind: "Water-cooled twin-screw chiller with VFD", compressor: "screw",
    range: { water: [65, 600] }, duty: "comfort", refrigerant: "R134a", inverter: true, image: `${CHILLER_IMG}/bluestar-wcscrew-vfd.webp`,
    points: ["COP up to 6.3, as rated by Blue Star", "Touch screen, data logging, remote monitoring", "Electronic expansion valve"], source: `${BS}/screw-chillers/water-cooled-screw-chillers-with-variable-frequency-drives`,
  },
  {
    id: "bluestar-centrifugal", brand: "Blue Star", name: "Centrifugal", kind: "Centrifugal chiller, two-stage semi-hermetic", compressor: "centrifugal",
    range: { water: [null, 1000] }, duty: "comfort", refrigerant: "R134a", image: `${CHILLER_IMG}/bluestar-centrifugal.webp`,
    points: ["AHRI certified, star labelled", "Full capacity at 32 °C condenser water", "Restarts in 30 s with a UPS; condenser health monitoring; BMS"], source: `${BS}/centrifugal-chillers`,
  },
  {
    id: "bluestar-oil-free", brand: "Blue Star", name: "Oil-free", kind: "Water-cooled magnetic-levitation chiller", compressor: "maglev",
    range: { water: [70, 450] }, duty: "comfort", inverter: true, image: `${CHILLER_IMG}/bluestar-oilfree.webp`,
    points: ["Starts on less than 2 A; restarts within 30 s", "70 dBA at 1 m", "Leaving water up to 20 °C; AHRI 550/590"], source: `${BS}/oil-free-configured-chillers`,
  },
  {
    id: "bluestar-datacenter", brand: "Blue Star", name: "Data centre", kind: "Screw chiller with permanent-magnet motors, for data centres", compressor: "screw",
    range: { air: [null, 550] }, coolingUnstated: true, duty: "datacenter", refrigerant: "R134a", inverter: true, image: `${CHILLER_IMG}/bluestar-datacenter.webp`,
    points: ["Chilled water 4.4–28 °C; restarts in 15 s", "Dual power with ATS; harmonic filters; optional adiabatic kit"], source: `${BS}/data-center-chillers`,
  },
  {
    id: "bluestar-brine", brand: "Blue Star", name: "Brine", kind: "Water-cooled two-stage screw brine chiller", compressor: "screw",
    range: { water: [50, 150] }, duty: "brine", image: `${CHILLER_IMG}/bluestar-brine.webp`,
    points: ["50–150 TR at −20 °C", "Two-stage, four-rotor semi-hermetic compressor; 98% oil separation"], source: `${BS}/brine-chillers`,
  },
  {
    id: "bluestar-process", brand: "Blue Star", name: "Process", kind: "Scroll process chiller with plate heat exchanger", compressor: "scroll",
    range: { air: [3, 15] }, coolingUnstated: true, duty: "process", image: `${CHILLER_IMG}/bluestar-process.webp`,
    points: ["3–15 TR with buffer tank", "Food-grade option; anti-corrosive fins"], source: `${BS}/process-chillers`,
  },
];

export const BRANDS: { id: ChillerBrand; note: string }[] = [
  { id: "Daikin", note: "Authorised Daikin dealer. Scroll to centrifugal, 2 to 2,700 TR; PFS-B screw chillers made in India." },
  { id: "Kirloskar", note: "Kirloskar dealer. Indian maker since 1996; first Indian chiller maker with AHRI certification (2006). 11 to 2,400 TR." },
  { id: "Blue Star", note: "Blue Star dealer. Scroll, screw, centrifugal and oil-free, plus brine, process and data-centre chillers." },
];

export const COMPRESSORS: Record<Compressor, { label: string; band: string; text: string; tone: string }> = {
  scroll: { label: "Scroll", band: "2–120 TR", text: "Several small hermetic compressors switched in steps. Simple, quiet and cheap to service; the usual choice below about 100 TR.", tone: "kd-green" },
  screw: { label: "Screw", band: "50–600 TR", text: "One or two rotary screw compressors with stepless or VFD capacity control. The workhorse for hospitals, factories and malls.", tone: "kd-sky" },
  centrifugal: { label: "Centrifugal", band: "200–2,700 TR", text: "A high-speed impeller. The most efficient choice for big water-cooled plants that run long hours.", tone: "kd-blue" },
  maglev: { label: "Magnetic bearing", band: "70–1,200 TR", text: "A centrifugal compressor floating on magnetic bearings: no oil, almost no friction, starts on a couple of amps and excels at part load.", tone: "kd-orange" },
};

export const seriesRange = (s: ChillerSeries) => {
  const rs = Object.values(s.range);
  if (!rs.length) return null;
  const mins = rs.map((r) => r![0]).filter((n): n is number => n !== null);
  return { min: mins.length ? Math.min(...mins) : null, max: Math.max(...rs.map((r) => r![1])) };
};
export const coversLoad = (s: ChillerSeries, tr: number, cooling?: Cooling) =>
  (Object.entries(s.range) as [Cooling, [number | null, number]][]).some(([c, [min, max]]) => (!cooling || c === cooling) && tr >= (min ?? 0) && tr <= max);

/** Daikin PFS-B physical data (brochure). TR at AHRI conditions: 6.7 °C leaving chilled water, 29.4 °C entering condenser water. */
export const PFS_B: { model: string; tr: number; comp: number; l: number; w: number; h: number; ship: number; op: number }[] = [
  ["1001", 98.1, 1, 3340, 1485, 1956, 3136, 3390], ["1101", 106.3, 1, 3340, 1485, 1956, 3298, 3552], ["1201", 118.1, 1, 3340, 1485, 1956, 3172, 3442],
  ["1351", 128.9, 1, 3340, 1485, 1956, 3347, 3617], ["1401", 134.0, 1, 3340, 1485, 1956, 3284, 3572], ["1501", 144.9, 1, 3340, 1485, 1956, 3484, 3772],
  ["1601", 155.1, 1, 3340, 1485, 1956, 3319, 3615], ["1701", 166.8, 1, 3340, 1485, 1956, 3522, 3818], ["1801", 174.9, 1, 3468, 1676, 2185, 4712, 5135],
  ["1901", 186.2, 1, 3468, 1676, 2185, 5030, 5453], ["2001", 194.8, 1, 3468, 1676, 2185, 4787, 5210], ["2151", 207.3, 1, 3468, 1676, 2185, 5078, 5501],
  ["2301", 221.3, 1, 3468, 1676, 2185, 4816, 5255], ["2451", 237.4, 1, 3468, 1676, 2185, 5117, 5556], ["2551", 250.1, 1, 3470, 1780, 2337, 5442, 5972],
  ["2652", 257.8, 2, 3468, 1676, 2235, 5462, 5914], ["2701", 266.1, 1, 3770, 1780, 2337, 5876, 6406], ["2802", 273.9, 2, 3770, 1676, 2235, 5732, 6209],
  ["3002", 289.9, 2, 3770, 1676, 2235, 5769, 6260], ["3051", 300.7, 1, 3470, 1780, 2337, 5520, 6070], ["3252", 312.8, 2, 3770, 1676, 2235, 5793, 6293],
  ["3301", 320.4, 1, 3770, 1780, 2337, 5963, 6513], ["3502", 337.4, 2, 3770, 1676, 2235, 5848, 6360], ["4302", 418.5, 2, 4314, 1908, 2152, 8747, 9411],
  ["4602", 449.3, 2, 4314, 1908, 2152, 8747, 9411], ["4902", 480.3, 2, 4314, 1908, 2152, 8880, 9583],
].map(([m, tr, comp, l, w, h, ship, op]) => ({ model: `PFS-DBRY ${m}`, tr: tr as number, comp: comp as number, l: l as number, w: w as number, h: h as number, ship: ship as number, op: op as number }));

/* ── Plant sizing rules of thumb (refined by a heat-load and plant design) ─ */

export const PLANT_USES = [
  { id: "hospital", label: "Hospital", sqftPerTr: 250 },
  { id: "office", label: "Office / IT", sqftPerTr: 300 },
  { id: "mall", label: "Mall / retail", sqftPerTr: 250 },
  { id: "hotel", label: "Hotel", sqftPerTr: 350 },
  { id: "factory", label: "Factory floor", sqftPerTr: 200 },
] as const;
export type PlantUseId = (typeof PLANT_USES)[number]["id"];
/** Chilled water at a 5.5 °C rise: m³/h per TR. */
export const CHW_M3H_PER_TR = 0.55;
/** Condenser water at a 5.5 °C rise, including compressor heat: m³/h per TR. */
export const CW_M3H_PER_TR = 0.68;
/** Cooling-tower heat rejection relative to chiller TR. */
export const TOWER_FACTOR = 1.25;

export const PLANT_SCOPE = [
  { item: "Heat load and plant design", detail: "Room-by-room load, diversity, chiller count and redundancy, and a plant-room layout." },
  { item: "Chillers", detail: "Daikin, Kirloskar or Blue Star, selected on part-load efficiency, not just full-load price." },
  { item: "Pumps and hydronics", detail: "Primary / secondary or variable primary pumping, expansion tank, air separator and chemical dosing." },
  { item: "Cooling towers", detail: "For water-cooled plants: tower sizing, make-up water, and condenser water treatment." },
  { item: "Chilled water piping", detail: "MS / GI piping with insulation, balancing valves and isolation on every branch." },
  { item: "AHUs, FCUs and TFAs", detail: "Air handling units, fan coil units and treated fresh-air units, with ducting." },
  { item: "Controls", detail: "Chiller plant manager or BMS: sequencing, set-point reset and energy metering." },
  { item: "Commissioning and AMC", detail: "Flushing, balancing, performance logging at handover, then scheduled maintenance." },
];

export const CHILLER_FAQS = [
  {
    q: "When does a chiller make more sense than VRV?",
    a: "Roughly above 300–400 TR, or when the building needs 24-hour cooling, tight humidity control, or long pipe runs: hospitals, malls, factories and large campuses. A chiller plant also lasts longer and can be expanded. Below that, VRV is usually simpler and cheaper to install.",
  },
  {
    q: "Air-cooled or water-cooled chiller?",
    a: "A water-cooled chiller is more efficient, especially in a Bareilly summer, but needs a cooling tower, condenser pumps and a steady supply of treated water. An air-cooled chiller sits on the roof with nothing else, which suits sites short of water or plant-room space.",
  },
  {
    q: "Which compressor type should I choose?",
    a: "Scroll for small plants up to about 100 TR, screw from about 50 to 600 TR, and centrifugal or magnetic-bearing for large water-cooled plants. Magnetic-bearing machines cost more but are oil-free and the most efficient at part load, which is where chillers spend most of their hours.",
  },
  {
    q: "How many chillers should a plant have?",
    a: "Usually two or more, sized so one can be serviced while the others carry the load (N+1). Several smaller chillers also run closer to their sweet spot at part load than one big machine.",
  },
  {
    q: "What does a chiller cost?",
    a: "Chiller prices depend on capacity, compressor type, efficiency, starter and the condenser type, and makers don't publish list prices. We quote after a heat-load study, usually for the whole plant: chillers, pumps, towers, piping and AHUs.",
  },
  {
    q: "What are IPLV and NPLV?",
    a: "Part-load efficiency figures defined in AHRI 550/590. A chiller rarely runs flat out, so IPLV weights its efficiency at 100%, 75%, 50% and 25% load by 1%, 42%, 45% and 12% of operating hours. NPLV is the same figure at the project's own design water temperatures. Compare chillers on these, not on full-load efficiency alone.",
  },
];
