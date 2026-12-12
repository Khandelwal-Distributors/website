// Heat pump water heaters.
// Daikin UHA: "Modular Air Source Heat Pump Water Heater, Engineering Data ED-UHA-B5-V01".
// Racold: A4 product catalogue, pp. 38 (domestic), 42 (commercial), 43 (pool).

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
    a: "As a rule of thumb, a 200 L Racold heat pump suits a family of 3–4, 300 L suits 5–6, and 500 L suits villas and joint families with several bathrooms. Racold units also have a heating element mode for quick top-ups on peak mornings.",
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
