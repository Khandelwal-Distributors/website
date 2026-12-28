// Central cold water and RO plants for /products/central-cold-water-ro.
// Source: "CP SYSTEM Brochure[1].pdf" (~/Downloads), pp. 2-4. Flows and temperatures are as printed; the brochure
// prints no prices. Its product photos that carry the maker's phone number are not used.
// LEO pumps come from src/data/pumps.ts; insulated tank sizes from the Sun Stellar master brochure p. 20.
import { PUMPS, type Pump } from "@/data/pumps";

export const WATER_IMG = "/img/water-plant";

export interface Chiller {
  model: string;
  tr: number;
  /** Printed flow range, L/h. */
  flow: [number, number];
}

export const CPX: Chiller[] = [
  { model: "CPX-1", tr: 1, flow: [200, 300] },
  { model: "CPX-1.5", tr: 1.5, flow: [300, 400] },
  { model: "CPX-2", tr: 2, flow: [400, 500] },
  { model: "CPX-2.5", tr: 2.5, flow: [500, 650] },
  { model: "CPX-3", tr: 3, flow: [700, 800] },
  { model: "CPX-5", tr: 5, flow: [1200, 1500] },
  { model: "CPX-7.5", tr: 7.5, flow: [1500, 1700] },
  { model: "CPX-10", tr: 10, flow: [2000, 2200] },
  { model: "CPX-15", tr: 15, flow: [3000, 3500] },
  { model: "CPX-20", tr: 20, flow: [4000, 4500] },
  { model: "CPX-50", tr: 50, flow: [10000, 12000] },
  { model: "CPX-75", tr: 75, flow: [17000, 20000] },
  { model: "CPX-100", tr: 100, flow: [25000, 28000] },
];

/** Birla Aircon air-cooled water chillers, from its brochure pp. 32-33. */
export const BIRLA_CHILLERS = [
  { id: "birla-chiller-1tr", tr: 1, lph: 100, amps: 4.5, gas: "R134", img: "birla-chiller-1" },
  { id: "birla-chiller-2tr", tr: 2, lph: 200, amps: 9, gas: "R407", img: "birla-chiller-2" },
  { id: "birla-chiller-5tr", tr: 5, lph: 500, amps: 21, gas: "R407", img: "birla-chiller-5" },
];

export interface RoPlant {
  model: string;
  lph: number;
}

export const RO_PLANTS: RoPlant[] = [250, 500, 1000, 1500, 2000, 3000, 10000, 30000, 50000].map((lph) => ({ model: `RP-${lph}`, lph }));

export const STP = [
  { model: "KLD-5", litres: 5000, lph: 250 },
  { model: "KLD-10", litres: 10000, lph: 500 },
  { model: "KLD-20", litres: 20000, lph: 850 },
  { model: "KLD-50", litres: 50000, lph: 2100 },
  { model: "KLD-100", litres: 100000, lph: 4200 },
];

export const MILK_COOLERS = [500, 1000, 2000];

const byImg = (img: string) => PUMPS.find((p) => p.img === img) as Pump;
export const PLANT_PUMPS: { pump: Pump; role: string }[] = [
  { pump: byImg("wtr"), role: "RO high pressure" },
  { pump: byImg("bp-lvr"), role: "Constant pressure to the floors" },
  { pump: byImg("ech"), role: "Feed and chilled water circulation" },
];

/* ── Sizing ───────────────────────────────────────────────────────────────── */

export const KW_PER_TR = 3.517;
/** Heat gained in pipes and the storage tank. */
export const CHILL_MARGIN = 1.15;

export const sizeWater = (p: { people: number; litres: number; hours: number; inC: number; outC: number }) => {
  const daily = p.people * p.litres;
  const perHour = daily / p.hours;
  const tr = (perHour * (4.186 / 3600) * (p.inC - p.outC) * CHILL_MARGIN) / KW_PER_TR;
  return {
    daily,
    perHour,
    tr,
    ro: RO_PLANTS.find((r) => r.lph >= perHour),
    chiller: CPX.find((c) => c.tr >= tr),
  };
};

export const WATER_FAQS = [
  {
    q: "Which brands do you supply?",
    a: "We are a CP System dealer for RO plants, water chillers, sewage treatment plants and milk coolers, and an authorised LEO dealer for the pumps. For small sites we also supply Birla Aircon chillers of 1, 2 and 5 tons.",
  },
  {
    q: "What is a centrally cooled water system?",
    a: "One chiller cools treated water in an insulated tank, and a pump circulates it to taps on every floor. You maintain one plant instead of a cooler, a filter and a compressor on each floor.",
  },
  {
    q: "What size RO plant do we need?",
    a: "Multiply people by the litres each drinks from the system in a day, then divide by the hours the plant runs. A 500-person site at 3 litres each needs 1,500 L a day, or 150 L/h over 10 hours, so a 250 L/h plant is enough with room to grow. Add water for the kitchen separately.",
  },
  {
    q: "Do we need a softener before the RO?",
    a: "If your water is hard, yes. Hardness forms scale on the membranes and shortens their life. We test the source water first, then decide between a softener, antiscalant dosing or neither.",
  },
  {
    q: "Can the plant handle high-TDS water?",
    a: "CP System lists membranes that work on feed water up to 30,000 TDS. The membrane type and pressure depend on your test report, so send us one or we take a sample.",
  },
  {
    q: "Can one chiller serve a process line as well?",
    a: "Yes. The CPX range runs from 1 to 100 tons and is listed for water from 30 °C down to −10 °C, for moulding, dairy, food and pharma lines. Below about 5 °C the circuit needs glycol, so drinking water and process cooling are kept on separate loops.",
  },
  {
    q: "What happens to the reject water?",
    a: "An RO always sends part of the feed water out as concentrate, more when the TDS is high. We plan a tank for it so it can be used for flushing and floor washing instead of going to the drain.",
  },
  {
    q: "Do you maintain the plant?",
    a: "Yes. The AMC covers filter and membrane changes, the chiller and the pumps, with a water test at agreed intervals.",
  },
];
