// Fresh air, heat recovery and treated fresh air (TFA) equipment for /products/ventilation-hrv.
// Source: Daikin VRV Alpha catalogue, "Air Treatment Equipment Line-Up" (pp. 112–128).
// Values are at 50 Hz. Where the catalogue gives a 220–240 V range, both ends are kept.

export const VENT_IMG = "/img/ventilation";

/* ── VAM: heat reclaim ventilators (no refrigerant connection) ─────────────── */

export interface VamModel {
  model: string;
  /** Rated airflow at ultra-high / high, and at low fan speed, m³/h. */
  airflow: number;
  airflowLow: number;
  /** Temperature exchange efficiency at ultra-high, %: cooling, heating. */
  tempEff: [number, number];
  /** Enthalpy exchange efficiency at ultra-high, %: cooling, heating. */
  enthEff: [number, number];
  /** Power in heat exchange mode at ultra-high, W (220–240 V). */
  powerW: [number, number];
  /** Sound at ultra-high and at low, dBA (220–240 V range). */
  soundDb: [number, number];
  soundLowDb: [number, number];
  /** External static pressure at ultra-high, Pa (220–240 V). */
  espPa: [number, number];
  motor: string;
  /** H × W × D, mm. */
  dims: [number, number, number];
  weightKg: number;
  duct: string;
}

export const VAM_MODELS: VamModel[] = [
  { model: "VAM250HVE", airflow: 250, airflowLow: 165, tempEff: [60.5, 76.5], enthEff: [60, 69.5], powerW: [126, 141], soundDb: [33, 34], soundLowDb: [23, 25.5], espPa: [115, 130], motor: "0.030 kW × 2", dims: [278, 551, 810], weightKg: 22, duct: "Ø150" },
  { model: "VAM500HVE", airflow: 500, airflowLow: 470, tempEff: [61.5, 80], enthEff: [62.5, 71], powerW: [296, 326], soundDb: [36, 37], soundLowDb: [32, 34], espPa: [165, 190], motor: "0.100 kW × 2", dims: [338, 832, 973], weightKg: 41, duct: "Ø200" },
  { model: "VAM650HVE", airflow: 650, airflowLow: 570, tempEff: [59.5, 74.5], enthEff: [60, 68], powerW: [381, 426], soundDb: [37.5, 38], soundLowDb: [34, 35], espPa: [185, 190], motor: "0.170 kW × 2", dims: [338, 832, 973], weightKg: 43, duct: "Ø200" },
  { model: "VAM800HVE", airflow: 800, airflowLow: 720, tempEff: [61.5, 77.5], enthEff: [63, 72], powerW: [644, 684], soundDb: [41.5, 42.5], soundLowDb: [36, 38.5], espPa: [210, 235], motor: "0.190 kW × 2", dims: [387, 1012, 1110], weightKg: 63, duct: "Ø250" },
  { model: "VAM1000HVE", airflow: 1000, airflowLow: 880, tempEff: [58, 74], enthEff: [60, 68.5], powerW: [683, 736], soundDb: [42, 43], soundLowDb: [38, 39.5], espPa: [205, 225], motor: "0.190 kW × 2", dims: [387, 1012, 1110], weightKg: 63, duct: "Ø250" },
  { model: "VAM1500HVE", airflow: 1500, airflowLow: 1350, tempEff: [61.5, 77.5], enthEff: [63, 72], powerW: [1274, 1353], soundDb: [43, 44], soundLowDb: [38, 40.5], espPa: [195, 215], motor: "0.190 kW × 4", dims: [785, 1012, 1110], weightKg: 138, duct: "Ø250 × 4 / 680 × 290 × 2" },
  { model: "VAM2000HVE", airflow: 2000, airflowLow: 1650, tempEff: [58.5, 73.5], enthEff: [60, 68], powerW: [1365, 1471], soundDb: [43.5, 44], soundLowDb: [39, 41], espPa: [190, 210], motor: "0.190 kW × 4", dims: [785, 1012, 1110], weightKg: 138, duct: "Ø250 × 4 / 680 × 290 × 2" },
];

/* ── VKM: heat reclaim ventilators with DX coil (and humidifier) ───────────── */

export interface VkmModel {
  model: string;
  humidifier: boolean;
  capacityIndex: number;
  airflow: number;
  /** External static pressure at ultra-high, Pa. */
  espPa: number;
  /** Power at ultra-high, W. */
  powerW: number;
  /** Sound at ultra-high, dBA at 220 / 230 / 240 V. */
  soundDb: [number, number, number];
  /** Humidification, kg/h. */
  humidKgH?: number;
  tempEff: number;
  /** Enthalpy exchange efficiency at ultra-high, %: cooling, heating. */
  enthEff: [number, number];
  /** DX coil capacity, kW: cooling, heating. */
  dxKw: [number, number];
  /** H × W × D, mm. */
  dims: [number, number, number];
  weightKg: number;
  duct: string;
}

export const VKM_MODELS: VkmModel[] = [
  { model: "VKM50GAMV1", humidifier: true, capacityIndex: 31.25, airflow: 500, espPa: 160, powerW: 560, soundDb: [37, 37.5, 38], humidKgH: 2.7, tempEff: 76, enthEff: [64, 67], dxKw: [2.8, 3.2], dims: [387, 1764, 832], weightKg: 102, duct: "Ø200" },
  { model: "VKM80GAMV1", humidifier: true, capacityIndex: 50, airflow: 750, espPa: 140, powerW: 620, soundDb: [38.5, 39, 40], humidKgH: 4.0, tempEff: 78, enthEff: [66, 71], dxKw: [4.5, 5.0], dims: [387, 1764, 1214], weightKg: 120, duct: "Ø250" },
  { model: "VKM100GAMV1", humidifier: true, capacityIndex: 62.5, airflow: 950, espPa: 110, powerW: 670, soundDb: [39, 39.5, 40], humidKgH: 5.4, tempEff: 74, enthEff: [62, 65], dxKw: [5.6, 6.4], dims: [387, 1764, 1214], weightKg: 125, duct: "Ø250" },
  { model: "VKM50GAV1", humidifier: false, capacityIndex: 31.25, airflow: 500, espPa: 180, powerW: 560, soundDb: [38, 38.5, 39], tempEff: 76, enthEff: [64, 67], dxKw: [2.8, 3.2], dims: [387, 1764, 832], weightKg: 96, duct: "Ø200" },
  { model: "VKM80GAV1", humidifier: false, capacityIndex: 50, airflow: 750, espPa: 170, powerW: 620, soundDb: [40, 41, 41.5], tempEff: 78, enthEff: [66, 71], dxKw: [4.5, 5.0], dims: [387, 1764, 1214], weightKg: 109, duct: "Ø250" },
  { model: "VKM100GAV1", humidifier: false, capacityIndex: 62.5, airflow: 950, espPa: 150, powerW: 670, soundDb: [40, 40.5, 41], tempEff: 74, enthEff: [62, 65], dxKw: [5.6, 6.4], dims: [387, 1764, 1214], weightKg: 114, duct: "Ø250" },
];

/** Catalogue's winter process for the VKM100GAMV1, °C. */
export const VKM_WINTER = { outdoor: 7, afterExchanger: 16.6, afterCoil: 36.5, supply: 24.5, room: 20, exhaust: 10.4 };

/* ── Outdoor-air processing unit (TFA on VRV) ─────────────────────────────── */

export interface OaUnit {
  model: string;
  capacityIndex: number;
  coolKw: number;
  heatKw: number;
  /** Airflow, m³/min (catalogue) — ×60 for m³/h. */
  airflowM3min: number;
  cfm: number;
  /** External static pressure with PM10 + PM50 filter, Pa. */
  espPa: number;
  soundDb: number;
  gasPipe: string;
  minOutdoorHp: number;
}

export const OA_UNITS: OaUnit[] = [
  { model: "FXMQ125NFRV16", capacityIndex: 125, coolKw: 14.0, heatKw: 8.9, airflowM3min: 21, cfm: 741, espPa: 300, soundDb: 48, gasPipe: "Ø15.9 flare", minOutdoorHp: 6 },
  { model: "FXMQ200NFRV16", capacityIndex: 200, coolKw: 22.4, heatKw: 13.9, airflowM3min: 29, cfm: 1024, espPa: 260, soundDb: 50, gasPipe: "Ø19.1 brazing", minOutdoorHp: 6 },
  { model: "FXMQ250NFRV16", capacityIndex: 250, coolKw: 28.0, heatKw: 17.4, airflowM3min: 39, cfm: 1377, espPa: 240, soundDb: 52, gasPipe: "Ø22.2 brazing", minOutdoorHp: 10 },
];

export const OA_COMMON = {
  dims: [440, 1190, 1090] as [number, number, number],
  weightKg: 115,
  motorKw: 0.75,
  liquidPipe: "Ø9.5 flare",
  /** Rating: outdoor 33 °C DB / 28 °C WB (68% RH), discharge 18 °C DB. */
  rating: { outdoorDb: 33, outdoorWb: 28, outdoorRh: 68, dischargeDb: 18 },
};

/** Connection rules for outdoor-air processing units on one VRV outdoor unit, % of its capacity index. */
export const OA_RULES = { totalMin: 50, totalMax: 100, oaMaxWhenMixed: 30 };
/** VKM systems allow 50–130%. */
export const VKM_RULES = { totalMin: 50, totalMax: 130 };
/** Daikin VRV capacity index per HP. */
export const INDEX_PER_HP = 25;

/* ── Fresh-air rates (ASHRAE 62.1, ventilation rate procedure) ─────────────── */

export interface SpaceType {
  id: string;
  label: string;
  /** Outdoor air per person, L/s. */
  rp: number;
  /** Outdoor air per floor area, L/s·m². */
  ra: number;
  /** Starting values for the sizer. */
  people: number;
  areaM2: number;
}

export const SPACE_TYPES: SpaceType[] = [
  { id: "office", label: "Office", rp: 2.5, ra: 0.3, people: 20, areaM2: 200 },
  { id: "conference", label: "Conference room", rp: 2.5, ra: 0.3, people: 13, areaM2: 40 },
  { id: "classroom", label: "Classroom", rp: 5, ra: 0.6, people: 40, areaM2: 65 },
  { id: "restaurant", label: "Restaurant / bar", rp: 3.8, ra: 0.9, people: 60, areaM2: 120 },
  { id: "retail", label: "Showroom / retail", rp: 3.8, ra: 0.6, people: 25, areaM2: 250 },
  { id: "hotel", label: "Hotel room", rp: 2.5, ra: 0.3, people: 2, areaM2: 30 },
  { id: "gym", label: "Gym", rp: 10, ra: 0.3, people: 25, areaM2: 150 },
];

/** CO₂ exhaled per person at office activity (≈1.2 met), L/s. */
export const CO2_PER_PERSON_LS = 0.0052;
export const CO2_OUTDOOR_PPM = 420;

/* ── Psychrometrics ───────────────────────────────────────────────────────── */

const P_ATM = 101.325; // kPa
/** Saturation vapour pressure, kPa (Magnus). */
const psat = (t: number) => 0.61094 * Math.exp((17.625 * t) / (t + 243.04));
/** Specific enthalpy of moist air, kJ/kg dry air. */
export const enthalpy = (t: number, rh: number) => {
  const pw = (rh / 100) * psat(t);
  const w = (0.622 * pw) / (P_ATM - pw);
  return 1.006 * t + w * (2501 + 1.86 * t);
};
/** Relative humidity, % (clamped), from dry bulb and enthalpy. */
export const rhFrom = (t: number, h: number) => {
  const w = (h - 1.006 * t) / (2501 + 1.86 * t);
  const pw = (w * P_ATM) / (0.622 + w);
  return Math.max(0, Math.min(100, (100 * pw) / psat(t)));
};
export const AIR_DENSITY = 1.2; // kg/m³

export interface Season {
  id: string;
  label: string;
  outdoor: { t: number; rh: number };
  room: { t: number; rh: number };
  mode: "cooling" | "heating";
  note: string;
}

export const SEASONS: Season[] = [
  { id: "monsoon", label: "Monsoon", outdoor: { t: 32, rh: 70 }, room: { t: 26, rh: 50 }, mode: "cooling", note: "Daikin's own summer example: 32 °C, 70% RH outside." },
  { id: "summer", label: "May afternoon", outdoor: { t: 42, rh: 25 }, room: { t: 24, rh: 50 }, mode: "cooling", note: "Dry West UP heat." },
  { id: "winter", label: "January morning", outdoor: { t: 7, rh: 85 }, room: { t: 20, rh: 40 }, mode: "heating", note: "Daikin's winter example: 7 °C outside, 20 °C room." },
];

/* ── FAQ ──────────────────────────────────────────────────────────────────── */

export const VENTILATION_FAQS = [
  {
    q: "What is the difference between an HRV and a TFA unit?",
    a: "An HRV (Daikin VAM or VKM) brings in fresh air and throws out stale air through a paper heat exchanger, so up to 80% of the cooling or heating in the outgoing air is handed to the incoming air. A TFA (treated fresh air) unit supplies 100% outdoor air and cools and dehumidifies it to near room temperature before it reaches the space. On VRV, Daikin's TFA is the FXMQ-NF outdoor-air processing unit, which discharges at 18 °C. HRVs suit offices, hotels and restaurants; TFA suits large fresh-air loads such as hospitals, airports and halls.",
  },
  {
    q: "Does a heat recovery ventilator work in Indian humidity?",
    a: "Yes. The VAM and VKM elements are total-heat (enthalpy) exchangers: they transfer moisture as well as heat. At Daikin's monsoon example, 32 °C and 70% RH outside with the room at 26 °C and 50% RH, a VKM delivers air at about 27.4 °C and 63% RH, so most of the humid load never reaches your AC.",
  },
  {
    q: "How much fresh air does a room need?",
    a: "We use ASHRAE 62.1: a rate per person plus a rate per square metre. An office needs 2.5 L/s per person plus 0.3 L/s per m²; a restaurant needs 3.8 L/s per person plus 0.9 L/s per m². The sizer on this page does the sum and picks the Daikin unit.",
  },
  {
    q: "Can a VAM connect to my existing VRV or split ACs?",
    a: "A VAM has no refrigerant connection, so it works alongside any AC. It can be wired to a VRV system for interlocked control from the same remote. VKM units and outdoor-air processing units connect to the VRV refrigerant piping and need to be planned with the outdoor unit.",
  },
  {
    q: "How loud is an HRV?",
    a: "The VAM250HVE runs at 23–25.5 dBA on low and 33–34 dBA on ultra-high, measured in an anechoic chamber. The largest VAM2000HVE is 43.5–44 dBA. We duct the units above the false ceiling, so the sound in the room is usually lower.",
  },
  {
    q: "What maintenance does it need?",
    a: "Clean the air filters on a schedule set by how dusty the site is, and vacuum the heat exchange element at the interval Daikin specifies; the element is paper and is never washed. Our AMC covers both, along with the dampers, fans and CO₂ sensors.",
  },
];
