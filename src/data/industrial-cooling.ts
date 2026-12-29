// Industrial cooling with Symphony systems, for /products/industrial-cooling.
// Source: Symphony "Commercial Combined Brochure", March 2026 (pp. 8-25). We are an authorised Symphony dealer.
// The maker allows ±15% on the ducted range. This page shows what we install; it carries no prices.
// The 25,000 CMH unit is headed "25S" on its own page but "25U" in both tables; 25U is used here.
export const IC_IMG = "/img/industrial-cooling";

/* ── Ducted range ────────────────────────────────────────────────────────── */

export interface DuctCooler {
  id: string;
  model: string;
  short: string;
  img: string;
  discharge: string;
  cmh: number;
  sqft: number;
  kg: number;
  runKg: string;
  phase: 1 | 3;
  kw: number;
  dims: [number, number, number];
  tank: string;
  pads: number;
  efficiency: number;
  duct: string;
  outlets: string;
}

export const DUCT_COOLERS: DuctCooler[] = [
  { id: "symphony-vc11u", model: "Venti-Cool 11U", short: "VC 11U", img: "vc11u", discharge: "Top, bottom or side", cmh: 11000, sqft: 700, kg: 47, runKg: "77–97", phase: 1, kw: 0.45, dims: [950, 950, 930], tank: "30–50", pads: 3, efficiency: 75, duct: "30 ft", outlets: "7" },
  { id: "symphony-vc20u", model: "Venti-Cool 20U", short: "VC 20U", img: "vc20u", discharge: "Top or bottom", cmh: 20000, sqft: 1200, kg: 53, runKg: "89–115", phase: 1, kw: 1.1, dims: [1140, 1140, 850], tank: "40–70", pads: 4, efficiency: 80, duct: "60 ft", outlets: "8" },
  { id: "symphony-vc22s", model: "Venti-Cool 22S", short: "VC 22S", img: "vc22s", discharge: "Side", cmh: 22000, sqft: 1300, kg: 65, runKg: "135", phase: 1, kw: 1.1, dims: [1140, 1140, 1130], tank: "70", pads: 3, efficiency: 80, duct: "70 ft", outlets: "10" },
  { id: "symphony-vc25u", model: "Venti-Cool 25U", short: "VC 25U", img: "vc25u", discharge: "Top or bottom", cmh: 25000, sqft: 1600, kg: 69, runKg: "105–131", phase: 3, kw: 1.5, dims: [1140, 1140, 1130], tank: "40–70", pads: 4, efficiency: 80, duct: "80 ft", outlets: "12" },
  { id: "symphony-vc40", model: "Venti-Cool 40", short: "VC 40", img: "vc40", discharge: "Top or bottom", cmh: 40000, sqft: 2500, kg: 113, runKg: "181", phase: 3, kw: 3, dims: [1225, 1225, 1350], tank: "40", pads: 4, efficiency: 80, duct: "125 ft", outlets: "20" },
];

/** On wheels: the same machine as the ducted range, with its own swinging outlet. */
export const MOVICOOL_XXL = { id: "symphony-movicool-xxl", model: "Movicool XXL", img: "movicool-xxl", cmh: 20000, sqft: 1500, kg: 78, runKg: 140, kw: 1.1, dims: [1140, 1140, 1770] as [number, number, number], tank: 70, pads: 3 };

/* ── Steel units ─────────────────────────────────────────────────────────── */

export const STEEL_COOLERS = [
  { id: "symphony-sps45", model: "SPS 45", discharge: "Side", cmh: 40000, kw: 7.5, coolKw: 150, efficiency: 84, water: 220, db: 82.5, dims: [1770, 1770, 1380] as [number, number, number], kg: 450, runKg: 555, moq: 6 },
  { id: "symphony-sps75", model: "SPS 75", discharge: "Side", cmh: 60000, kw: 15, coolKw: 260, efficiency: 84, water: 380, db: 86, dims: [2055, 1970, 1700] as [number, number, number], kg: 630, runKg: 755, moq: 5 },
  { id: "symphony-spu75", model: "SPU 75", discharge: "Top", cmh: 60000, kw: 15, coolKw: 260, efficiency: 84, water: 380, db: 86, dims: [1970, 1970, 1754] as [number, number, number], kg: 625, runKg: 760, moq: 5 },
];

/* ── Temperature drop ────────────────────────────────────────────────────── */

/** Read off Symphony's "Temperature Drop" chart for the Venti-Cool 20U, 22S and 25U (pp. 10-12), to about 0.2 °C. */
export const DROP_TEMPS = [30, 32.5, 35, 37.5, 40, 42.5, 45];
export const DROP: Record<number, number[]> = {
  20: [9.9, 10.5, 11.2, 11.8, 12.4, 13.0, 14.1],
  30: [8.3, 8.8, 9.4, 9.8, 10.3, 10.8, 11.8],
  40: [6.9, 7.2, 7.7, 8.0, 8.4, 8.8, 9.7],
  50: [5.5, 5.8, 6.1, 6.3, 6.6, 7.0, 7.9],
  60: [4.3, 4.5, 4.7, 4.9, 5.1, 5.3, 6.2],
  70: [3.1, 3.2, 3.4, 3.6, 3.7, 3.9, 4.6],
  80: [2.0, 2.1, 2.15, 2.2], // the chart stops at 37.5 °C
};
const RHS = [20, 30, 40, 50, 60, 70, 80];

/** Temperature drop in °C, or null where the chart has no line. */
export const dropAt = (t: number, rh: number): number | null => {
  const i = Math.min(Math.floor((t - 30) / 2.5), DROP_TEMPS.length - 2);
  const f = (t - DROP_TEMPS[i]) / 2.5;
  const at = (h: number) => {
    const row = DROP[h];
    if (row[i] === undefined || (f > 0 && row[i + 1] === undefined)) return null;
    return f > 0 ? row[i] + (row[i + 1] - row[i]) * f : row[i];
  };
  const j = Math.min(Math.floor((rh - 20) / 10), RHS.length - 2);
  const g = (rh - RHS[j]) / 10;
  const a = at(RHS[j]);
  const b = g > 0 ? at(RHS[j + 1]) : a;
  return a === null || b === null ? null : a + (b - a) * g;
};

/** Example days, not weather records. */
export const DAYS = [
  { name: "Dry May afternoon", t: 42, rh: 20 },
  { name: "Late June, before rain", t: 38, rh: 45 },
  { name: "Humid July day", t: 34, rh: 75 },
];

/* ── Sizer ───────────────────────────────────────────────────────────────── */

export const WORK_DAYS = 26;

export const sizeHall = (sqft: number, hours: number, tariff: number) =>
  DUCT_COOLERS.map((c) => {
    const units = Math.ceil(sqft / c.sqft);
    const kwh = units * c.kw * hours * WORK_DAYS;
    return { c, units, kw: units * c.kw, cost: Math.round(kwh * tariff) };
  });

export const COOLER_FAQS = [
  { q: "What is the best way to cool a factory?", a: "It depends on the job. For people working across a large open shed, ducted evaporative cooling with exhaust uses the least power. If only a few workstations are hot, spot cooling needs fewer units. If the process needs a fixed temperature or dry air, use a chiller with air handling units, or ductable air conditioners. We design all three." },
  { q: "What is venti-cooling?", a: "Venti-cooling is Symphony's name for ventilation and evaporative cooling in one system. A fan pulls outside air through wet honeycomb pads, the water evaporates and takes heat out of the air, and the cooled air is pushed into the building through a duct or straight through the wall. It has no compressor and no refrigerant gas." },
  { q: "How cool will my factory get?", a: "It depends on the heat and the humidity outside. By Symphony's chart, at 40 °C and 20% humidity the air leaves the cooler about 12 °C cooler. At 40 °C and 50% humidity the drop is about 6.5 °C. The hall itself will be warmer than the air at the outlet, because people, machines and the roof add heat." },
  { q: "Do they work in the rains?", a: "Not as coolers. When the air is already humid, little water evaporates, so at 70% humidity the drop is only 3 to 4 °C. The fan still moves a lot of fresh air, which helps. If you need a fixed temperature in July and August, choose an air conditioner." },
  { q: "How many units do I need?", a: "Symphony rates one unit for up to 700 sq ft with the Venti-Cool 11U and up to 2,500 sq ft with the Venti-Cool 40. These are upper limits. A low roof, furnaces, boilers or a crowded floor need more air. We visit the site before quoting." },
  { q: "Can I close the doors and windows?", a: "No. The cooler pushes in fresh air all the time, so the same amount of hot air must get out. Without open windows, ridge vents or exhaust fans the hall turns humid and the cooling drops. We plan the exhaust along with the coolers." },
  { q: "How much electricity does it use?", a: "A Venti-Cool 25U draws 1.5 kW for up to 1,600 sq ft. Running 8 hours a day for 26 days that is 312 units, or about ₹2,500 a month at ₹8 a unit. Symphony puts the saving over air conditioning at up to 90%, depending on conditions." },
  { q: "What water does it need?", a: "Symphony asks for water with less than 400 ppm TDS. Harder water leaves scale on the pads and blocks them. We can test your supply and add a softener or RO plant if it needs one." },
  { q: "Do I need a three-phase connection?", a: "The Venti-Cool 11U, 20U and 22S and the Movicool XXL run on 230 V single phase. The Venti-Cool 25U and 40 and the SPS and SPU units need 415 V three phase. Symphony asks for suitable protection on the supply, such as a stabilizer or a phase preventer." },
  { q: "Are you an authorised Symphony dealer?", a: "Yes. Khandelwal Distributors is an authorised Symphony dealer. We design, supply and install in Bareilly, Shahjahanpur, Pilibhit, Badaun, Rampur, Moradabad, Rudrapur, Haldwani and nearby towns." },
];
