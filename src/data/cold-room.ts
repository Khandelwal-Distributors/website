// Daikin cold room units, from the Daikin India "Cold Room Catalogue" (DAIPL 2024).
// Condensing units: pp. 3–4. Air cooling units (evaporators): pp. 6–7.

export const COLD_IMG = "/img/cold-room";

export type Duty = "medium" | "low" | "high-medium";

export const DUTY_LABEL: Record<Duty, string> = {
  medium: "Medium temperature",
  low: "Low temperature",
  "high-medium": "High-medium temperature",
};

/* ── Condensing units (outdoor) ───────────────────────────────────────────── */

export interface CondensingUnit {
  model: string;
  hp: number;
  duty: Duty;
  compressorType: "Reciprocating" | "Scroll" | "Hermetic";
  compressor: string;
  power: string;
  sweptM3h: number;
  operatingA: number;
  condenserAirflow: number;
  fans: number;
  receiverL: number;
  liquid: string;
  suction: string;
  /** H × W × D, mm. */
  dims: [number, number, number];
  weightKg: number;
  soundDb: number;
  /** Cooling capacity and power input in W at each evaporating temperature, 38 °C ambient. */
  capacityW: number[];
  powerW: number[];
}

export const CU_TE: Record<Duty, number[]> = {
  medium: [-10, -5, 0, 5],
  low: [-35, -30, -25, -20],
  "high-medium": [-5, 0, 5, 10, 15],
};

const P3 = "415 V / 3-phase / 50 Hz";

export const CONDENSING_UNITS: CondensingUnit[] = [
  { model: "CCMR0200ARY16", hp: 2, duty: "medium", compressorType: "Reciprocating", compressor: "KCM511-CAL", power: P3, sweptM3h: 7.2, operatingA: 3.5, condenserAirflow: 4050, fans: 1, receiverL: 3, liquid: "3/8", suction: "5/8", dims: [700, 1025, 410], weightKg: 73, soundDb: 62, capacityW: [3279, 3978, 4730, 5587], powerW: [1860, 1900, 1940, 1979] },
  { model: "CCMR0300ARY16", hp: 3, duty: "medium", compressorType: "Reciprocating", compressor: "KCM522-CAL", power: P3, sweptM3h: 12.8, operatingA: 7, condenserAirflow: 4050, fans: 1, receiverL: 3, liquid: "3/8", suction: "5/8", dims: [700, 1025, 410], weightKg: 76, soundDb: 67, capacityW: [4838, 5805, 6934, 8159], powerW: [2930, 2970, 3020, 3061] },
  { model: "CCMS0400ARY16", hp: 4, duty: "medium", compressorType: "Scroll", compressor: "ZB29KQE-TFD", power: P3, sweptM3h: 11.4, operatingA: 10, condenserAirflow: 7450, fans: 1, receiverL: 4.5, liquid: "1/2", suction: "7/8", dims: [930, 1025, 410], weightKg: 94, soundDb: 71, capacityW: [6472, 7805, 9342, 11031], powerW: [3780, 3830, 3880, 3929] },
  { model: "CCMS0600ARY16", hp: 6, duty: "medium", compressorType: "Scroll", compressor: "ZB45KQE-TFD", power: P3, sweptM3h: 17.1, operatingA: 13.1, condenserAirflow: 7450, fans: 1, receiverL: 4.5, liquid: "1/2", suction: "7/8", dims: [930, 1025, 410], weightKg: 107, soundDb: 71, capacityW: [8869, 10589, 12524, 14642], powerW: [5700, 5800, 5950, 6090] },
  { model: "CCMS0800ARY16", hp: 8, duty: "medium", compressorType: "Scroll", compressor: "ZB58KQE-TFD-550", power: P3, sweptM3h: 22.1, operatingA: 15.9, condenserAirflow: 17698, fans: 2, receiverL: 12.6, liquid: "5/8", suction: "1-1/8", dims: [930, 1650, 620], weightKg: 167, soundDb: 73, capacityW: [12150, 15000, 18300, 22000], powerW: [7070, 7090, 7120, 7130] },
  { model: "CCMS1000ARY16", hp: 10, duty: "medium", compressorType: "Scroll", compressor: "ZB76KQE-TFD-550", power: P3, sweptM3h: 29.1, operatingA: 20.4, condenserAirflow: 17698, fans: 2, receiverL: 12.6, liquid: "5/8", suction: "1-1/8", dims: [930, 1650, 620], weightKg: 167, soundDb: 72, capacityW: [16300, 20000, 24300, 29200], powerW: [9000, 9070, 9130, 9180] },
  { model: "CCLR0200ARY16", hp: 2, duty: "low", compressorType: "Reciprocating", compressor: "KCM512-LAL", power: P3, sweptM3h: 14.7, operatingA: 7, condenserAirflow: 4050, fans: 1, receiverL: 3, liquid: "3/8", suction: "5/8", dims: [700, 1025, 410], weightKg: 78, soundDb: 68, capacityW: [1247, 1553, 1914, 2333], powerW: [1690, 1780, 1870, 1980] },
  { model: "CCLR0300ARY16", hp: 3, duty: "low", compressorType: "Reciprocating", compressor: "KCM515-LAL", power: P3, sweptM3h: 15.9, operatingA: 7, condenserAirflow: 4050, fans: 1, receiverL: 3, liquid: "3/8", suction: "5/8", dims: [700, 1025, 410], weightKg: 86, soundDb: 66, capacityW: [1650, 2048, 2510, 3042], powerW: [2080, 2140, 2230, 2330] },
  { model: "CCLS0400ARY16", hp: 4, duty: "low", compressorType: "Scroll", compressor: "ZF13K4E-TFD", power: P3, sweptM3h: 11.7, operatingA: 8.6, condenserAirflow: 7450, fans: 1, receiverL: 4.5, liquid: "1/2", suction: "7/8", dims: [930, 1025, 410], weightKg: 108, soundDb: 71, capacityW: [2446, 3075, 3816, 4676], powerW: [2680, 2790, 2920, 3050] },
  { model: "CCLS0600ARY16", hp: 6, duty: "low", compressorType: "Scroll", compressor: "ZF18K4E-TFD", power: P3, sweptM3h: 17.1, operatingA: 10.5, condenserAirflow: 8100, fans: 1, receiverL: 4.5, liquid: "1/2", suction: "7/8", dims: [930, 1025, 410], weightKg: 112, soundDb: 72, capacityW: [3548, 4408, 5429, 6558], powerW: [3860, 4060, 4280, 4510] },
  { model: "CCLS0800ARY16", hp: 8, duty: "low", compressorType: "Scroll", compressor: "ZF25KQE-TFD-550", power: P3, sweptM3h: 21.4, operatingA: 13.7, condenserAirflow: 17698, fans: 2, receiverL: 12.6, liquid: "5/8", suction: "1-1/8", dims: [930, 1650, 620], weightKg: 133, soundDb: 72, capacityW: [4289, 5343, 6525, 7869], powerW: [4968, 5318, 5658, 6008] },
  { model: "CCLS1000ARY16", hp: 10, duty: "low", compressorType: "Scroll", compressor: "ZF34KQE-TFD-554", power: P3, sweptM3h: 29.1, operatingA: 22, condenserAirflow: 17698, fans: 2, receiverL: 12.6, liquid: "5/8", suction: "1-1/8", dims: [930, 1650, 620], weightKg: 172, soundDb: 72, capacityW: [5698, 7031, 8546, 10288], powerW: [6528, 7088, 7648, 8228] },
  { model: "CCHMX0150AV16", hp: 1.5, duty: "high-medium", compressorType: "Hermetic", compressor: "KSF165S2VFPC3", power: "230 V / 1-phase / 50 Hz", sweptM3h: 2.97, operatingA: 5.7, condenserAirflow: 3120, fans: 1, receiverL: 1.2, liquid: "1/4", suction: "1/2", dims: [595, 845, 300], weightKg: 41, soundDb: 56, capacityW: [2645, 3800, 4424, 5465, 6589], powerW: [1148, 1178, 1208, 1198, 1168] },
  { model: "CCHMS0400ARY16", hp: 4, duty: "high-medium", compressorType: "Scroll", compressor: "ZE55KME-TFM", power: P3, sweptM3h: 8.3, operatingA: 11, condenserAirflow: 7450, fans: 1, receiverL: 3.25, liquid: "3/8", suction: "5/8", dims: [990, 940, 350], weightKg: 85, soundDb: 61, capacityW: [8680, 10450, 12450, 14600, 17000], powerW: [3770, 3800, 3850, 3890, 3920] },
];

/* ── Air cooling units (inside the room) ─────────────────────────────────── */

export interface AirCooler {
  model: string;
  duty: Duty;
  fans: number;
  fanMm: number;
  airflowM3h: number;
  throwM: number;
  fanW: number;
  /** L × W × H, mm. */
  dims: [number, number, number];
  weightKg: number;
  soundDb: number;
  power: string;
  /** Defrost heaters, low-temperature models only. */
  heaterW?: number;
  refrigerant: string;
  /** Capacity in kW at each evaporating temperature (AC_TE), at the rated TD. */
  capacityKw: number[];
  /** Double-circuit twin of a single-circuit model, same capacity. */
  twinOf?: string;
}

export const AC_TE: Record<Duty, number[]> = {
  medium: [-10, -8, -5, 0, 5],
  low: [-40, -35, -30, -25, -20],
  "high-medium": [-8, -5, 0, 5, 10, 15],
};

/** Rated temperature difference, room air in minus evaporating temperature. */
export const AC_TD: Record<Duty, number> = { medium: 8, low: 7, "high-medium": 8 };
export const AC_ROOM_RANGE: Record<"medium" | "low", [number, number]> = { medium: [0, 15], low: [-25, 5] };

const S1 = "230 V / 1-phase / 50 Hz";
const small = { power: S1, refrigerant: "R404A", fanMm: 350 };
const big = { power: P3, refrigerant: "R404A", fanMm: 550, fans: 2, dims: [2400, 555, 720] as [number, number, number], soundDb: 75, fanW: 1000 };

const MT: AirCooler[] = [
  { model: "CRE1M400ASV16", duty: "medium", ...small, fans: 1, airflowM3h: 2350, throwM: 10, fanW: 140, dims: [745, 560, 515], weightKg: 35, soundDb: 67, capacityKw: [4.13, 4.19, 4.31, 4.62, 4.97] },
  { model: "CRE2M600ASV16", duty: "medium", ...small, fans: 2, airflowM3h: 4700, throwM: 13, fanW: 280, dims: [1205, 560, 515], weightKg: 52, soundDb: 68, capacityKw: [6.29, 6.37, 6.55, 7.1, 7.61] },
  { model: "CRE2M800ASV16", duty: "medium", ...small, fans: 2, airflowM3h: 4700, throwM: 13, fanW: 280, dims: [1205, 560, 515], weightKg: 61, soundDb: 68, capacityKw: [8.58, 8.69, 8.94, 9.62, 10.11] },
  { model: "CRE3M980ASV16", duty: "medium", ...small, fans: 3, airflowM3h: 7050, throwM: 15, fanW: 420, dims: [1665, 560, 515], weightKg: 67, soundDb: 70, capacityKw: [10.49, 10.63, 10.92, 11.62, 12.1] },
  { model: "CRE3M1400ASV16", duty: "medium", ...small, fans: 3, airflowM3h: 7050, throwM: 15, fanW: 420, dims: [1665, 560, 515], weightKg: 78, soundDb: 70, capacityKw: [15.12, 15.4, 15.75, 16.57, 17.09] },
  { model: "CRE2M1700ASY16", duty: "medium", ...big, airflowM3h: 17150, throwM: 19, weightKg: 119, capacityKw: [17.4, 18, 18.7, 19.6, 21.2] },
  { model: "CRE2M2200ASY16", duty: "medium", ...big, airflowM3h: 16700, throwM: 18, weightKg: 140, capacityKw: [23.2, 24, 25.1, 26.2, 28.3] },
  { model: "CRE2M2800ASY16", duty: "medium", ...big, airflowM3h: 16200, throwM: 18, weightKg: 155, capacityKw: [29.1, 30, 31.2, 32.7, 35.3] },
];

const LT: AirCooler[] = [
  { model: "CRE1L200ASV16", duty: "low", ...small, fans: 1, airflowM3h: 2350, throwM: 10, fanW: 140, dims: [745, 560, 515], weightKg: 35, soundDb: 67, heaterW: 1800, capacityKw: [1.62, 1.8, 1.99, 2.18, 2.36] },
  { model: "CRE2L320ASV16", duty: "low", ...small, fans: 2, airflowM3h: 4700, throwM: 13, fanW: 280, dims: [1205, 560, 515], weightKg: 52, soundDb: 68, heaterW: 2400, capacityKw: [2.4, 2.76, 3.12, 3.48, 3.84] },
  { model: "CRE2L400ASV16", duty: "low", ...small, fans: 2, airflowM3h: 4700, throwM: 13, fanW: 280, dims: [1205, 560, 515], weightKg: 61, soundDb: 68, heaterW: 2400, capacityKw: [2.98, 3.44, 3.9, 4.36, 4.81] },
  { model: "CRE3L480ASV16", duty: "low", ...small, fans: 3, airflowM3h: 7050, throwM: 15, fanW: 420, dims: [1665, 560, 515], weightKg: 67, soundDb: 70, heaterW: 3600, capacityKw: [3.56, 4.12, 4.67, 5.23, 5.78] },
  { model: "CRE3L600ASV16", duty: "low", ...small, fans: 3, airflowM3h: 7050, throwM: 15, fanW: 420, dims: [1665, 560, 515], weightKg: 78, soundDb: 70, heaterW: 3600, capacityKw: [4.41, 5.12, 5.83, 6.54, 7.24] },
  { model: "CRE2L0900ASY16", duty: "low", ...big, airflowM3h: 17375, throwM: 19, weightKg: 119, heaterW: 5000, capacityKw: [6.9, 8.1, 9, 10, 11] },
  { model: "CRE2L1400ASY16", duty: "low", ...big, airflowM3h: 16975, throwM: 18, weightKg: 140, heaterW: 5000, capacityKw: [10.5, 12.1, 13.5, 15, 16.5] },
  { model: "CRE2L1800ASY16", duty: "low", ...big, airflowM3h: 16550, throwM: 18, weightKg: 155, heaterW: 7000, capacityKw: [13.9, 16.2, 18, 20, 22] },
];

/** Double-circuit (CRU) versions of the three big coolers in each range. */
const twins = (list: AirCooler[]) =>
  list.filter((c) => c.model.endsWith("ASY16")).map((c) => ({ ...c, model: c.model.replace("CRE", "CRU"), twinOf: c.model }));

/** R32 high-medium temperature coolers; the catalogue gives performance only. */
const HM: AirCooler[] = [
  { model: "CRE1HM150ASV16", duty: "high-medium", fans: 1, fanMm: 0, airflowM3h: 0, throwM: 0, fanW: 0, dims: [0, 0, 0], weightKg: 0, soundDb: 0, power: "", refrigerant: "R32", capacityKw: [3.58, 3.85, 4.14, 4.36, 4.58, 4.81] },
  { model: "CRE2HM800ASV16", duty: "high-medium", fans: 2, fanMm: 0, airflowM3h: 0, throwM: 0, fanW: 0, dims: [0, 0, 0], weightKg: 0, soundDb: 0, power: "", refrigerant: "R32", capacityKw: [18.7, 20.2, 21.7, 22.8, 23.9, 25] },
];

export const AIR_COOLERS: AirCooler[] = [...MT, ...twins(MT), ...LT, ...twins(LT), ...HM];

/** Capacity scaling for a TD other than the rated one (catalogue tables). */
export const TD_CORRECTION: Record<"medium" | "low", { td: number[]; factor: number[] }> = {
  medium: { td: [4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10], factor: [0.56, 0.63, 0.69, 0.75, 0.81, 0.88, 0.94, 1, 1.06, 1.13, 1.19, 1.25] },
  low: { td: [4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5], factor: [0.64, 0.71, 0.79, 0.86, 0.93, 1, 1.07, 1.14, 1.21, 1.29, 1.36] },
};

/** Linear interpolation over a catalogue row. */
export const interp = (xs: number[], ys: number[], x: number) => {
  if (x <= xs[0]) return ys[0];
  for (let i = 1; i < xs.length; i++) {
    if (x <= xs[i]) return ys[i - 1] + ((x - xs[i - 1]) / (xs[i] - xs[i - 1])) * (ys[i] - ys[i - 1]);
  }
  return ys[ys.length - 1];
};

export const coolerImage = (fans: number) => `${COLD_IMG}/ac-${Math.min(3, fans)}fan.webp`;

/* ── What's stored ────────────────────────────────────────────────────────── */

export interface StoragePreset {
  id: string;
  label: string;
  roomC: number;
  band: [number, number];
  /** Which condensing-unit range suits this room. */
  duty: Duty;
  note: string;
  /** Typical arrival temperature of the goods, °C. */
  incomingC: number;
  frozen: boolean;
}

export const STORAGE_PRESETS: StoragePreset[] = [
  { id: "potato", label: "Potatoes & onions", roomC: 10, band: [8, 12], duty: "high-medium", note: "Cool enough to stop sprouting and rot, warm enough to avoid the sugar build-up that blackens chips.", incomingC: 32, frozen: false },
  { id: "pharma", label: "Pharma & vaccines", roomC: 5, band: [2, 8], duty: "medium", note: "The 2–8 °C cold chain band, with a data-logging controller and alarm.", incomingC: 25, frozen: false },
  { id: "fruit", label: "Fruit & vegetables", roomC: 4, band: [2, 8], duty: "medium", note: "Cool and humid so produce stays crisp without chilling injury.", incomingC: 32, frozen: false },
  { id: "dairy", label: "Milk, paneer & dairy", roomC: 3, band: [2, 4], duty: "medium", note: "Tight control just above freezing for milk, curd, paneer and cheese.", incomingC: 20, frozen: false },
  { id: "meat", label: "Frozen meat & fish", roomC: -18, band: [-22, -18], duty: "low", note: "The frozen-food standard: −18 °C or colder, with automatic defrost.", incomingC: -10, frozen: true },
  { id: "icecream", label: "Ice cream", roomC: -25, band: [-28, -22], duty: "low", note: "Deep-frozen so ice cream stays smooth, not icy.", incomingC: -18, frozen: true },
];

/* ── FAQ ──────────────────────────────────────────────────────────────────── */

export const COLD_ROOM_FAQS = [
  {
    q: "What temperature should my cold room run at?",
    a: "It depends on what's inside. Potatoes and onions keep at about 8–12 °C, fruit and vegetables at 2–8 °C, vaccines and medicines at 2–8 °C, dairy at 2–4 °C, frozen meat and fish at −18 °C or below, and ice cream at around −25 °C. Daikin's medium-temperature range covers rooms from 0 to 15 °C and the low-temperature range from −25 to +5 °C.",
  },
  {
    q: "Scroll or reciprocating condensing unit?",
    a: "Daikin's reciprocating units (2 and 3 HP) suit small rooms; the Copeland scroll units (4 to 10 HP) are more efficient and smoother running for larger rooms. Both come fully assembled with receiver, HP/LP safety switches, sight glass and filter drier, an IP54 control panel and phase preventer, and both are available for medium and low temperature.",
  },
  {
    q: "How do you size the refrigeration?",
    a: "We add up heat coming through the walls, roof and floor, heat from the goods being pulled down, air coming in through the door, and lights, people and fan motors. The total is divided over 16–18 hours of compressor running so there's time to defrost, then matched to Daikin's capacity tables at the room's evaporating temperature.",
  },
  {
    q: "Will it hold temperature in a 45 °C Bareilly summer?",
    a: "Daikin rates its condensing units at 38 °C outside. For West UP summers we keep margin on the condensing unit, mount it in shade with free airflow, and never size a room right at the edge of a unit's capacity.",
  },
  {
    q: "Can a cold room run on single-phase power?",
    a: "Small ones can. The 1.5 HP CCHMX unit and all the smaller air coolers run on 230 V single phase. Condensing units from 2 HP up and the large 2400 mm coolers need 415 V three-phase.",
  },
  {
    q: "How is ice kept off the cooler in a freezer room?",
    a: "Every Daikin low-temperature air cooler has electric defrost heaters built in, from 1.8 kW on the smallest to 7 kW on the largest, and low-temperature condensing units add an oil separator and check valve. Heaters can also be fitted to medium-temperature coolers.",
  },
  {
    q: "What maintenance does a cold room need?",
    a: "Keep the condenser coil clean, check door gaskets and the strip curtain, keep the defrost drain clear and log temperatures daily. Our AMC covers coil cleaning, refrigerant and electrical checks, and controller calibration.",
  },
];
