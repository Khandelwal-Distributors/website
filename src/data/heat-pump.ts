// Heat pump water heaters.
// Daikin UHA: "Modular Air Source Heat Pump Water Heater, Engineering Data ED-UHA-B5-V01".
// Racold: A4 product catalogue, pp. 38 (domestic), 42 (commercial), 43 (pool).
// Sun Stellar: "SUN-STELLAR-Master-Brochure.pdf" pp. 24-35 (~/Downloads).
// Inter Solar: "inter solar.pdf", Superia/Imperia leaflet (~/Desktop).

export const HP_IMG = "/img/heat-pump";

/* ── Daikin UHA (central plant) ───────────────────────────────────────────── */

export interface UhaModel {
  model: string;
  kw: number;
  /** Nominal hot water, 15 → 55 °C at 20 °C ambient. */
  litresPerHour: number;
  inputKw: number;
  cop: number;
  currentA: number;
  flowM3h: number;
  wpdKpa: number;
  pipe: string;
  compressors: number;
  fans: number;
  airflowM3h: number;
  refrigerantKg: string;
  weightKg: number;
  /** L × W × H, mm. */
  dims: [number, number, number];
  soundDb: number;
  /** Our selling price in ₹ including GST, where quoted. */
  price?: number;
}

export const UHA_MODELS: UhaModel[] = [
  { model: "UHA075B5", kw: 30, litresPerHour: 645, inputKw: 6.83, cop: 4.39, currentA: 13.2, flowM3h: 5.16, wpdKpa: 35, pipe: "Rc 1½", compressors: 1, fans: 1, airflowM3h: 8725, refrigerantKg: "4.1", weightKg: 220, dims: [990, 840, 1515], soundDb: 60 },
  { model: "UHA100B5", kw: 40, litresPerHour: 860, inputKw: 8.71, cop: 4.59, currentA: 17.3, flowM3h: 6.88, wpdKpa: 58, pipe: "Rc 1½", compressors: 1, fans: 1, airflowM3h: 11846, refrigerantKg: "5.0", weightKg: 250, dims: [990, 840, 1515], soundDb: 62, price: 475000 },
  { model: "UHA200B5", kw: 80, litresPerHour: 1720, inputKw: 18.22, cop: 4.39, currentA: 33.4, flowM3h: 13.76, wpdKpa: 72, pipe: "Rc 2", compressors: 2, fans: 2, airflowM3h: 23692, refrigerantKg: "5.0 × 2", weightKg: 500, dims: [1990, 840, 1780], soundDb: 65 },
];

export const UHA_MAX_UNITS = 16;
export const UHA_RANGE = { minC: -10, maxC: 43 };

/** Performance by outdoor temperature, tank 15 → 55 °C (catalogue p. 11). */
export const UHA_AMBIENT = [-10, 0, 7, 10, 15, 20, 25, 30, 35, 40, 43];
export const UHA_PERFORMANCE: Record<string, { kw: number[]; cop: number[]; m3h: number[] }> = {
  UHA075B5: {
    kw: [16.5, 21.3, 24.5, 25.8, 27.9, 30, 31.9, 33.8, 34.9, 36, 37.9],
    cop: [2.53, 3.21, 3.64, 3.82, 4.11, 4.39, 4.67, 4.95, 5.22, 5.48, 5.72],
    m3h: [0.36, 0.46, 0.53, 0.56, 0.6, 0.65, 0.69, 0.73, 0.75, 0.77, 0.81],
  },
  UHA100B5: {
    kw: [22, 28.5, 32.6, 34.4, 37.2, 40, 42.55, 45.1, 46.55, 48, 50.5],
    cop: [2.64, 3.35, 3.81, 4.0, 4.3, 4.59, 4.88, 5.17, 5.45, 5.73, 5.98],
    m3h: [0.47, 0.61, 0.7, 0.74, 0.8, 0.86, 0.92, 0.97, 1.0, 1.03, 1.09],
  },
  UHA200B5: {
    kw: [44.1, 56.9, 65.3, 68.9, 74.45, 80, 85.1, 90.2, 93.1, 96, 101],
    cop: [2.52, 3.21, 3.64, 3.82, 4.11, 4.39, 4.67, 4.94, 5.21, 5.48, 5.71],
    m3h: [0.95, 1.22, 1.4, 1.48, 1.6, 1.72, 1.83, 1.94, 2.0, 2.07, 2.17],
  },
};

/** Linear interpolation of a performance series at any ambient temperature. */
export const uhaAt = (model: string, series: "kw" | "cop" | "m3h", ambient: number) => {
  const ys = UHA_PERFORMANCE[model][series];
  const xs = UHA_AMBIENT;
  if (ambient <= xs[0]) return ys[0];
  for (let i = 1; i < xs.length; i++) {
    if (ambient <= xs[i]) {
      const t = (ambient - xs[i - 1]) / (xs[i] - xs[i - 1]);
      return ys[i - 1] + t * (ys[i] - ys[i - 1]);
    }
  }
  return ys[ys.length - 1];
};

/**
 * Hot water quotas at 60 °C (Daikin selection guide, Appendix 1, after the
 * Chinese building water code). `per` is the counted unit; litres are per day.
 */
export interface Occupancy {
  id: string;
  label: string;
  per: string;
  min: number;
  max: number;
  defaultCount: number;
}

export const OCCUPANCY: Occupancy[] = [
  { id: "hotel", label: "Hotel", per: "guest beds", min: 120, max: 160, defaultCount: 120 },
  { id: "hospital", label: "Hospital", per: "beds (attached bath)", min: 110, max: 200, defaultCount: 200 },
  { id: "nursing", label: "Nursing home", per: "beds", min: 100, max: 160, defaultCount: 60 },
  { id: "hostel", label: "Hostel / dormitory", per: "residents", min: 40, max: 60, defaultCount: 300 },
  { id: "apartments", label: "Apartments", per: "residents", min: 60, max: 100, defaultCount: 200 },
  { id: "villa", label: "Villa", per: "residents", min: 70, max: 110, defaultCount: 8 },
];

/** The guide sizes on the coldest local conditions and 10–14 h of running a day. */
export const SIZING = { designAmbient: 7, runHours: 12, tapC: 15, storeC: 55, quotaC: 60 };

/* ── Racold commercial ────────────────────────────────────────────────────── */

export interface RacoldCommercial {
  model: string;
  kw: number;
  inputKw: number;
  cop: number;
  litresPerHour: number;
  compressors: number;
  flowM3h: number;
  wpdKpa: number;
  connection: string;
  maxOutletC: number;
  range: [number, number];
  refrigerant: string;
  weightKg: number;
  /** L × W × H, mm. */
  dims: [number, number, number];
  image: string;
}

export const RACOLD_COMMERCIAL: RacoldCommercial[] = [
  { model: "R HPWH 7 SH HX", kw: 7.5, inputKw: 1.63, cop: 4.6, litresPerHour: 161, compressors: 1, flowM3h: 0.9, wpdKpa: 15, connection: '¾"', maxOutletC: 70, range: [-7, 45], refrigerant: "R134a", weightKg: 66, dims: [1000, 418, 605], image: "racold-12kw" },
  { model: "R HPWH 12 SP HX MT", kw: 11.6, inputKw: 2.49, cop: 4.66, litresPerHour: 250, compressors: 1, flowM3h: 2, wpdKpa: 65, connection: '1"', maxOutletC: 60, range: [-15, 43], refrigerant: "R410A", weightKg: 107, dims: [1100, 490, 920], image: "racold-12kw" },
  { model: "R HPWH 23 TP HX MT", kw: 23, inputKw: 4.84, cop: 4.75, litresPerHour: 494, compressors: 1, flowM3h: 4, wpdKpa: 129, connection: '1¼"', maxOutletC: 60, range: [-15, 43], refrigerant: "R410A", weightKg: 175, dims: [1000, 593, 1315], image: "racold-23kw" },
  { model: "R HPWH 37 TP HX MT", kw: 37, inputKw: 7.45, cop: 4.96, litresPerHour: 795, compressors: 2, flowM3h: 6.5, wpdKpa: 64, connection: '1½"', maxOutletC: 60, range: [-15, 43], refrigerant: "R410A", weightKg: 377, dims: [1700, 800, 1735], image: "racold-37kw" },
  { model: "R HPWH 48 TP HX MT", kw: 48, inputKw: 9.97, cop: 4.81, litresPerHour: 1031, compressors: 2, flowM3h: 8.3, wpdKpa: 110, connection: '1½"', maxOutletC: 60, range: [-15, 43], refrigerant: "R410A", weightKg: 400, dims: [1700, 800, 1735], image: "racold-37kw" },
];

/* ── Homes ────────────────────────────────────────────────────────────────── */

export interface DomesticTank {
  litres: number;
  /** Tank height × diameter, mm (not in the catalogue for 100 L). */
  tank?: [number, number];
  /** Outdoor unit L × H × D, mm. */
  outdoor?: [number, number, number];
  family: string;
  /** Our selling price in ₹ including GST, where quoted. */
  price?: number;
}

export const RACOLD_DOMESTIC: DomesticTank[] = [
  { litres: 200, tank: [1716, 500], outdoor: [850, 300, 543], family: "3–4 people", price: 135000 },
  { litres: 300, tank: [1655, 620], outdoor: [850, 300, 543], family: "5–6 people", price: 150000 },
  { litres: 500, tank: [1820, 733], outdoor: [975, 420, 603], family: "Villas & joint families" },
];

export const RACOLD_DOMESTIC_SPECS = {
  cop: 4.4,
  copNote: "COP 4.40 is Racold's lab figure for the 500 L model.",
  voltage: "220–230 V",
  maxBar: 8,
  warranty: { product: 2, compressor: 5, tank: 5 },
};

/* ── Sun Stellar & Inter Solar: homes ─────────────────────────────────────── */

export interface SplitHeatPump {
  model: string;
  litres: number;
  kw: number;
  inputKw: number;
  /** Rated kW ÷ input kW. */
  cop: number;
  lph: string;
  /** Diameter × height, mm. */
  tank: [number, number];
  /** Outdoor unit, mm. */
  outdoor: [number, number, number];
  chills: boolean;
}

// The 5G/300 is printed with "COP 5.3", but its own rated figures (5 kW from 1.2 kW) give 4.2: we show 4.2.
export const STELLAR_DOMESTIC: SplitHeatPump[] = [
  { model: "ST-HP-5G/300", litres: 300, kw: 5, inputKw: 1.2, cop: 4.2, lph: "110", tank: [630, 1560], outdoor: [780, 300, 550], chills: false },
  { model: "ST-HP-5X/200", litres: 200, kw: 5, inputKw: 1.23, cop: 4.1, lph: "115–120", tank: [520, 1550], outdoor: [960, 350, 550], chills: true },
  { model: "ST-HP-5X/300", litres: 300, kw: 5, inputKw: 1.23, cop: 4.1, lph: "115–120", tank: [630, 1550], outdoor: [960, 350, 550], chills: true },
  { model: "ST-HP-7X/300", litres: 300, kw: 7, inputKw: 1.74, cop: 4.05, lph: "150–160", tank: [630, 1550], outdoor: [1010, 350, 600], chills: true },
  { model: "ST-HP-7X/500", litres: 500, kw: 7, inputKw: 1.74, cop: 4.05, lph: "150–160", tank: [730, 1800], outdoor: [1010, 350, 600], chills: true },
  { model: "ST-HP-11X/500", litres: 500, kw: 11, inputKw: 2.66, cop: 4.1, lph: "225–240", tank: [730, 1800], outdoor: [1100, 420, 660], chills: true },
];

export const INTER_SOLAR_TANKS = [
  { name: "Superia+", inner: "Stainless steel", outer: "Stainless steel" },
  { name: "Superia", inner: "Stainless steel", outer: "Pre-painted steel" },
  { name: "Imperia", inner: "Mild steel", outer: "Pre-painted steel" },
];

export const INTER_SOLAR_DOMESTIC = [
  { model: "ISS-140 D", kw: 6.5, coolKw: 4.2, lph: 140, inputKw: 1.62, cop: 4, soundDb: 55, supply: "1-phase", weightKg: 55 },
  { model: "ISS-03 C", kw: 11, coolKw: 8, lph: 230, inputKw: 2.7, cop: 4, soundDb: 65, supply: "3-phase", weightKg: 100 },
];

/* ── Commercial ranges beyond Daikin UHA ──────────────────────────────────── */

export interface CommercialModel {
  model: string;
  kw: number;
  /** L/h used for bars and sizing (the lower figure of a printed range). */
  lph?: number;
  lphText?: string;
  cop: string;
  chips: string[];
}

export interface CommercialSeries {
  id: string;
  brand: string;
  tab: string;
  title: string;
  lead: string;
  image: string;
  note: string;
  models: CommercialModel[];
}

export const COMMERCIAL_SERIES: CommercialSeries[] = [
  {
    id: "stellar",
    brand: "Sun Stellar",
    tab: "Sun Stellar",
    title: "12 to 102 kW, heats and chills",
    lead: "Top-discharge units on Emerson Copeland scroll compressors and R410A. They heat to 60 °C and can chill water down to 10 °C, with Wi-Fi and RS-485.",
    image: "stellar-commercial",
    note: "Works from −7 to 45 °C outdoors. Rated outlet 55 °C, maximum 60 °C. Hot water output as printed by Sun Stellar.",
    models: [
      { model: "ST-HP-12", kw: 12, lph: 250, lphText: "250–270", cop: "4.13", chips: ["2.9 kW input", "1-phase", "55 dB(A)", "91 kg"] },
      { model: "ST-HP-20", kw: 20, lph: 470, lphText: "470–490", cop: "4.25", chips: ["4.7 kW input", "3-phase", "58 dB(A)", "125 kg"] },
      { model: "ST-HP-25", kw: 25, lph: 520, lphText: "520–550", cop: "4.23", chips: ["5.9 kW input", "3-phase", "58 dB(A)", "135 kg"] },
      { model: "ST-HP-40", kw: 40, lph: 900, cop: "4.30", chips: ["9.3 kW input", "3-phase", "59 dB(A)", "200 kg"] },
      { model: "ST-HP-55", kw: 55, lph: 1200, cop: "4.30", chips: ["12.7 kW input", "3-phase", "62 dB(A)", "260 kg"] },
      { model: "ST-HP-80", kw: 80, lph: 1750, cop: "4.27", chips: ["18.7 kW input", "3-phase", "65 dB(A)", "390 kg"] },
      { model: "ST-HP-100", kw: 102, lph: 2150, cop: "4.35", chips: ["23.4 kW input", "3-phase", "69 dB(A)", "490 kg"] },
    ],
  },
  {
    id: "inter",
    brand: "Inter Solar",
    tab: "Inter Solar",
    title: "19 to 70 kW on Copeland compressors",
    lead: "Top-discharge commercial units with auto defrost and a copper-in-steel heat exchanger. Chilled water is an option on every model.",
    image: "inter-commercial",
    note: "Rated at 20 °C dry bulb / 15 °C wet bulb with a 40 °C water temperature rise. Works from −5 to 43 °C, 60 °C maximum outlet, R417A, 3-phase.",
    models: [
      { model: "ISS-05 C", kw: 19, lph: 410, cop: "4.40", chips: ["4.31 kW input", "14 kW cooling", "65 dB(A)", "147 kg"] },
      { model: "ISS-10 C", kw: 39, lph: 840, cop: "4.61", chips: ["8.47 kW input", "29 kW cooling", "65 dB(A)", "300 kg"] },
      { model: "ISS-15 C", kw: 56, lph: 1200, cop: "4.40", chips: ["12.73 kW input", "45 kW cooling", "68 dB(A)", "460 kg"] },
      { model: "ISS-20 C", kw: 70, lph: 1500, cop: "4.20", chips: ["16.6 kW input", "56 kW cooling", "68 dB(A)", "560 kg"] },
    ],
  },
  {
    id: "evi",
    brand: "Sun Stellar",
    tab: "EVI, cold weather",
    title: "EVI heat pumps for hill stations",
    lead: "Enhanced vapour injection keeps the output up when the air is freezing. For hotels, schools and hospitals in the hills around Nainital, Almora and beyond.",
    image: "stellar-evi",
    note: "Works from −30 to 45 °C outdoors. Bars show output at 20 °C; the winter chip is Sun Stellar's own figure for 0–7 °C. Inter Solar's EVI series (7.85–33 kW at 7 °C, works to −25 °C) is also available.",
    models: [
      { model: "ST-HP-EVI-11", kw: 11, lph: 225, lphText: "225–240", cop: "3.91", chips: ["165–175 L/h at 0–7 °C", "8.9 kW in winter"] },
      { model: "ST-HP-EVI-19", kw: 19, lph: 390, lphText: "390–410", cop: "3.94", chips: ["270–290 L/h at 0–7 °C", "14.4 kW in winter"] },
      { model: "ST-HP-EVI-38", kw: 38, lph: 780, lphText: "780–800", cop: "4.10", chips: ["580–600 L/h at 0–7 °C", "30.2 kW in winter"] },
      { model: "ST-HP-EVI-55", kw: 55, lph: 1150, lphText: "1,150–1,200", cop: "4.30", chips: ["850–875 L/h at 0–7 °C", "45 kW in winter"] },
      { model: "ST-HP-EVI-110", kw: 110, lph: 2350, lphText: "2,350–2,400", cop: "4.40", chips: ["1,700–1,750 L/h at 0–7 °C", "88.5 kW in winter"] },
    ],
  },
  {
    id: "high-temp",
    brand: "Sun Stellar",
    tab: "75 °C process",
    title: "High-temperature units for industry",
    lead: "R134a heat pumps that deliver 75 °C water, 80 °C at most. For food, pharma, textile and laundry lines that run a diesel or LPG boiler today.",
    image: "stellar-high-temp",
    note: "Works from −15 to 43 °C outdoors, 380 V 3-phase. Hotter water costs efficiency: COP is 2.5 to 3.6 here against 4 and above for 55 °C units.",
    models: [
      { model: "10 kW", kw: 10, lph: 125, lphText: "125–130", cop: "2.52–3.30", chips: ["75 °C rated", "≤ 55 dB(A)", "105 kg"] },
      { model: "15 kW", kw: 15, lph: 225, lphText: "225–230", cop: "2.56–3.40", chips: ["75 °C rated", "≤ 58 dB(A)", "150 kg"] },
      { model: "30 kW", kw: 30, lph: 440, lphText: "440–450", cop: "2.56–3.45", chips: ["75 °C rated", "≤ 66 dB(A)", "310 kg"] },
      { model: "45 kW", kw: 45, lph: 640, lphText: "640–650", cop: "2.57–3.47", chips: ["75 °C rated", "≤ 68 dB(A)", "372 kg"] },
      { model: "60 kW", kw: 60, lph: 880, lphText: "880–900", cop: "2.56–3.55", chips: ["75 °C rated", "≤ 68 dB(A)", "482 kg"] },
      { model: "90 kW", kw: 90, lph: 1300, lphText: "1,300–1,350", cop: "2.56–3.60", chips: ["75 °C rated", "≤ 75 dB(A)", "612 kg"] },
    ],
  },
];

/* ── Pools ────────────────────────────────────────────────────────────────── */

// Sun Stellar: air 15 °C, water 26 °C (the winter-like condition of the three it prints) and advised pool volume.
export const STELLAR_POOL = [
  { model: "ST-HP-14", poolM3: 15, kw: 11, cop: 5, coolKw: 7.2 },
  { model: "ST-HP-SP-27", poolM3: 25, kw: 19.3, cop: 4.7, coolKw: 16.5 },
  { model: "ST-HP-SP-55", poolM3: 45, kw: 39.8, cop: 4.7, coolKw: 33.4 },
  { model: "ST-HP-SP-80", poolM3: 60, kw: 53.5, cop: 4.7, coolKw: 48.5 },
  { model: "ST-HP-SP-100", poolM3: 80, kw: 77.5, cop: 4.6, coolKw: 65.1 },
  { model: "ST-HP-SP-125", poolM3: 100, kw: 90.3, cop: 4.7, coolKw: 78.5 },
  { model: "ST-HP-SP-150", poolM3: 120, kw: 105.8, cop: 4.6, coolKw: 94.6 },
];

/* ── FAQ ──────────────────────────────────────────────────────────────────── */

export const HEAT_PUMP_FAQS = [
  {
    q: "How can a heat pump heat water on a quarter of the electricity?",
    a: "It doesn't make heat, it moves it. A compressor pulls warmth out of the outdoor air and pumps it into the water, so most of the energy comes from the air for free. That ratio is the COP: Daikin's UHA100 delivers 40 kW of heat from 8.71 kW of electricity (COP 4.59), and Racold's 37 kW commercial unit reaches COP 4.96. An electric geyser element can never beat COP 1.",
  },
  {
    q: "Will it keep up in a Bareilly winter?",
    a: "Yes. Daikin UHA units run from −10 °C to 43 °C outside, and Racold's commercial range from −15 °C to 43 °C. Output does drop as it gets colder: a UHA100 that makes 860 L/h at 20 °C still makes about 700 L/h at 7 °C with a COP of 3.8. We size every plant on winter conditions so the hot water never runs short.",
  },
  {
    q: "What size do I need for my home?",
    a: "As a rule of thumb, a 200 L tank suits a family of 3–4, 300 L suits 5–6, and 500 L suits villas and joint families with several bathrooms. Racold and Sun Stellar both make all three sizes. If mornings are busy, look at litres per hour too: Sun Stellar's 5 kW units make about 110–120 L an hour, the 11 kW one 225–240 L.",
  },
  {
    q: "Can one heat pump give hot water in winter and chilled water in summer?",
    a: "Yes. Sun Stellar's hot and cold models heat to 60 °C in winter and chill water to about 10 °C in summer, which helps where the rooftop tank gets too hot to bathe with in May. Inter Solar offers cooling as an option on its domestic and commercial heat pumps.",
  },
  {
    q: "Can a heat pump replace a boiler for process hot water?",
    a: "Up to about 75–80 °C, yes. Sun Stellar's R134a high-temperature series is rated at 75 °C outlet with a COP of roughly 2.5 to 3.6. For steam or hotter water you still need a boiler, but the heat pump can preheat its feed water.",
  },
  {
    q: "How do you size a plant for a hotel or hospital?",
    a: "We follow Daikin's selection method: daily hot water is the count of beds or residents times a usage quota (120–160 L per hotel bed, 110–200 L per hospital bed with attached bath), corrected to the storage temperature. The plant is then sized to make that volume in 10–14 hours at the coldest local temperature, with an insulated storage tank to cover the morning peak.",
  },
  {
    q: "Heat pump or solar water heater?",
    a: "Solar is the cheapest heat when the sun is out, but needs roof area and backup for cloudy days and nights. A heat pump works around the clock in a fraction of the space. Many of our hotel and hospital projects combine both: solar preheats, the heat pump guarantees the temperature.",
  },
  {
    q: "What maintenance does a heat pump need?",
    a: "Clean the air filter and the Y-strainer on the water inlet, and keep the water soft: Daikin specifies total hardness under 200 mg/L CaCO₃ and chlorides under 200 mg/L, otherwise scale builds up in the heat exchanger. We set up the softener and include these checks in our AMC.",
  },
  {
    q: "Can several units work together?",
    a: "Yes. Up to 16 Daikin UHA units, mixed models allowed, run from one controller, and each one backs up the others: if one is serviced the rest keep making hot water. The controller has a built-in Modbus gateway for your building management system and a weekly timer to run on cheaper night power.",
  },
];
