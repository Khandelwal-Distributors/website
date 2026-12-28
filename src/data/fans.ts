// Exhaust, inline and industrial fans for /products/exhaust-fans.
// Source: "astberg-ventilation-catalog-2026.pdf" (~/Desktop), printed pages 16-41. Figures are free-air maxima as printed.
// Left out: the ASMK 355 power, misprinted in the catalogue. ERVs and fresh-air machines are on /products/ventilation-hrv.
import type { RangeGroup } from "@/lib/range";

export const FAN_IMG = "/img/fans";

export type Mount = "wall" | "ceiling" | "duct";

export interface Fan {
  model: string;
  /** Airflow on high, m³/h. */
  flow: number;
  /** Airflow on low speed, or the bottom of the range. */
  low?: number;
  /** Maximum static pressure, Pa. */
  pa?: number;
  watts?: number;
  db?: number;
  /** Duct or opening, mm. */
  duct?: number;
  extra?: string;
}

export interface Family {
  id: string;
  name: string;
  img: string;
  mount?: Mount;
  text: string;
  fans: Fan[];
}

export interface Section {
  id: string;
  title: string;
  lead: string;
  families: Family[];
}

/** [model, flow, low, Pa, W, dB, duct] */
type T = [string, number, number | null, number | null, number | null, number | null, number | null];
const f = (rows: T[]): Fan[] =>
  rows.map(([model, flow, low, pa, watts, db, duct]) => ({ model, flow, low: low ?? undefined, pa: pa ?? undefined, watts: watts ?? undefined, db: db ?? undefined, duct: duct ?? undefined }));

const wall = (id: string, name: string, text: string, rows: T[]): Family => ({ id, name, img: id, mount: "wall", text, fans: f(rows) });

export const FAN_SECTIONS: Section[] = [
  {
    id: "bathroom", title: "Bathroom and toilet fans", lead: "Quiet wall fans for a 100 to 150 mm opening. The front covers wipe clean and suit a finished bathroom.",
    families: [
      wall("aura", "Aura", "Two speeds. The quietest here on low.", [["Aura 6C", 320, 225, 95, 20, 33, 150]]),
      wall("disc", "Disc", "Round cover with a red accent ring.", [["Disc 4C", 105, 80, 45, 17, 35, 100]]),
      wall("quadro", "Quadro", "Flat square cover that hides the blades.", [["Quadro 4C", 90, null, 31, 14, 35, 98], ["Quadro 5C", 140, null, 38, 16, 36, 123]]),
      wall("rio", "Rio", "Curved cover with a hidden inlet.", [["Rio 4C", 100, null, 32, 14, 32, 98]]),
      wall("slim", "Slim", "Moves 250 m³/h on 10 W.", [["Slim 6C", 250, null, 54, 10, 33, 150]]),
      wall("era", "Era", "Open grille for the most air at this size.", [["Era 6C", 290, null, 42, 16, 38, 150]]),
      wall("euro", "Euro", "Louvred front.", [["Euro 4A", 85, null, 33, 14, 35, 100], ["Euro 6A", 230, null, 52, 16, 38, 150]]),
      wall("neo", "Neo", "Ring grille.", [["Neo 6SC", 250, null, 54, 16, 38, 150]]),
      wall("e150", "E 150", "Slatted front with a fine mesh.", [["E 150SC", 250, null, 54, 16, 38, 150]]),
    ],
  },
  {
    id: "ceiling", title: "Ceiling exhaust fans", lead: "Sit above a false ceiling with only the grille showing, and push air through a duct to the outside.",
    families: [
      { id: "asp", name: "ASP heavy duty", img: "asp", mount: "ceiling", text: "PVC body for washrooms, basements and attics.", fans: f([["ASP-1001", 170, null, 120, null, 32, 100], ["ASP-1002", 200, null, 150, null, 32, 100], ["ASP-1010", 200, null, 170, null, 31, 100]]) },
      { id: "ase", name: "ASE heavy duty", img: "ase", mount: "ceiling", text: "The 1501 to 1503 use a wider 150 mm duct.", fans: f([["ASE-1003", 200, null, 150, null, 29, 100], ["ASE-1501", 270, null, 170, null, 34, 150], ["ASE-1502", 270, null, 170, null, 34, 150], ["ASE-1503", 300, null, 180, null, 34, 150]]) },
      { id: "apt", name: "APT", img: "apt", mount: "ceiling", text: "Moulded body with a slim square grille.", fans: f([["APT10-21S", 150, null, 100, 25, 33, 100], ["APT10-24SL", 200, null, 110, 30, 35, 100], ["APT15-27SL", 300, null, 120, 45, 33, 150]]) },
      { id: "asl", name: "ASL with light", img: "asl", mount: "ceiling", text: "Exhaust fan and a 15 W LED light in one.", fans: f([["ASL-1005", 200, null, null, 30, 33, 100]]) },
    ],
  },
  {
    id: "inline", title: "Inline duct fans", lead: "Fit in the middle of a duct run, away from the room, so one fan can serve several grilles and the noise stays above the ceiling.",
    families: [
      { id: "af", name: "AF mixed flow", img: "af", mount: "duct", text: "Two speeds, IP44 body. The largest choice of sizes.", fans: f([["AF-100", 198, 165, 156, 26, 31, 100], ["AF-125", 284, 248, 159, 33, 31, 125], ["AF-150", 530, 410, 300, 54, 33, 150], ["AF-200", 840, 690, 352, 128, 63, 200], ["AF-250", 1405, 1064, 488, 225, 66, 250], ["AF-315", 2206, 1750, 693, 390, 69, 315]]) },
      { id: "afb", name: "AFB Black Gold", img: "afb", mount: "duct", text: "The 200 moves as much air as an AF-200 on 70 W instead of 128 W.", fans: f([["AFB-200", 850, 700, 350, 70, 50, 200], ["AFB-250", 1500, 1100, 550, 170, 60, 250], ["AFB-315", 2300, 1800, 700, 320, 66, 315]]) },
      { id: "add", name: "ADD silent", img: "add", mount: "duct", text: "Full PVC body and ball-bearing motor, for bedrooms, meeting rooms and washrooms.", fans: f([["ADD-100P / 125P", 284, null, 159, 33, 25, 125], ["ADD-150P", 530, null, 300, 50, 31, 150], ["ADD-200P", 840, null, 352, 128, 35, 200]]) },
      { id: "aec", name: "AEC with EC motor", img: "aec", mount: "duct", text: "Speed set by a 0–10 V or PWM signal, for building controls.", fans: f([["AEC-150", 530, 20, 350, 50, null, 150], ["AEC-160", 798, 20, 542, 77, null, 160], ["AEC-200", 1292, 20, 485, 110, null, 200]]) },
      { id: "typhoon", name: "Typhoon", img: "typhoon", mount: "duct", text: "Two-speed compact fan on a clip-in bracket.", fans: f([["Typhoon 100/125", 250, 180, 190, 25, 40, 125], ["Typhoon 150/160", 570, 415, 305, 50, 49, 160]]) },
      { id: "aee", name: "AEE-G metal", img: "aee", mount: "duct", text: "Steel IP44 housing in seven duct sizes.", fans: f([["AEE-100G", 290, null, 290, 85, 48, 100], ["AEE-125G", 370, null, 350, 75, 49, 125], ["AEE-150G", 740, null, 325, 89, 49, 150], ["AEE-200G", 1020, null, 520, 127, 52, 200], ["AEE-250G", 1050, null, 550, 168, 52, 250], ["AEE-315G", 1600, null, 650, 223, 54, 315], ["AEE-400G", 2500, null, 325, 168, 55, 400]]) },
      { id: "asf", name: "ASF-25 slim box", img: "asf", mount: "duct", text: "Only 130 mm high, for a shallow false ceiling.", fans: f([["ASF-25", 250, null, 210, 35, 31, 100]]) },
      { id: "afvdp", name: "AFV-DP with filter", img: "afvdp", text: "Cabinet fan with a pre-filter, for bringing air in.", fans: f([["AFV-15DP", 370, 300, 105, 41, 27, 145], ["AFV-19DP", 770, 620, 140, 114, 31, 195], ["AFV-23DP", 1200, 900, 160, 230, 40, 240], ["AFV-28DP", 1900, 1600, 400, 290, 43, 240]]) },
      { id: "ahi", name: "AHI-SD 24 V", img: "ahi", mount: "duct", text: "Low-voltage EC booster with free speed control, pushed onto the pipe at both ends.", fans: f([["AHI-75SD", 165, null, 338, 21.6, null, 75], ["AHI-100SD", 170, null, 165, 6, null, 100], ["AHI-150SD", 452, null, 142, 19.2, null, 150], ["AHI-200SD", 815, null, 172, 43.2, null, 200]]) },
      { id: "amj", name: "AMJ-100B", img: "amj", mount: "duct", text: "A small booster for a 100 mm duct.", fans: f([["AMJ-100B", 147, null, 170, 36, 30, 100]]) },
    ],
  },
  {
    id: "kitchen", title: "Kitchen exhaust", lead: "From a home chimney duct to a hotel kitchen that has to clean its smoke before letting it out.",
    families: [
      { id: "aht", name: "AHT kitchen fan", img: "aht", mount: "duct", text: "Compact metal cube for home and small café kitchens, built to run all day.", fans: f([["AHT15-34", 450, null, 176, 55, 28, 150], ["AHT20-55", 900, null, 225, 126, 38, 200], ["AHT20-65", 1500, null, 313, 235, 41, 200]]) },
      { id: "scrub", name: "Dry scrubber (ESP)", img: "scrub", text: "An electrostatic filter that catches oil smoke from commercial kitchens. Astberg quotes 94 ± 2% removal of PM2.5.", fans: [{ model: "Dry scrubber range", flow: 91800, low: 3000 }] },
      { id: "washer", name: "Air washer", img: "washer", text: "Washes and cools incoming air for large kitchens and factory halls, in single or double skin.", fans: [{ model: "Air washer range", flow: 60000, low: 3000 }] },
    ],
  },
  {
    id: "industrial", title: "Industrial and large-duct fans", lead: "For factories, workshops, halls, basements and main ducts.",
    families: [
      { id: "aha12", name: "AHA shutter fan", img: "aha12", mount: "wall", text: "Wall fan whose shutter closes when it stops, keeping out dust and rain. For warehouses, workshops and sheds.", fans: f([["AHA-12", 590, null, 30, 30, 34, null], ["AHA-14", 710, null, 48, 33, 39, null], ["AHA-16", 1180, null, 59, 46, 44, null], ["AHA-20", 5950, null, 60, 98, null, null], ["AHA-26", 9350, null, 70, 132, null, null]]) },
      { id: "asht", name: "ASHT portable blower", img: "asht", text: "Carry it to a tank, basement or fresh paint job. Takes 5 or 10 m of canvas duct.", fans: f([["ASHT-200", 1300, null, 200, 110, 58, 200], ["ASHT-250", 2200, null, 230, 210, 62, 250], ["ASHT-300", 3200, null, 280, 320, 65, 300]]) },
      { id: "atmk", name: "ATMK", img: "atmk", mount: "duct", text: "Metal mixed-flow fan for main ducts.", fans: f([["ATMK-300 / 315", 3150, null, null, 320, 72, 315], ["ATMK-400", 7100, null, null, 1300, 83, 400]]) },
      { id: "asmk", name: "ASMK silenced", img: "asmk", mount: "duct", text: "A mixed-flow fan inside a sound-lined case.", fans: f([["ASMK-300", 3150, null, null, 320, null, 300], ["ASMK-355", 6450, null, null, null, null, 355], ["ASMK-400EC", 6800, null, null, 1200, null, 400], ["ASMK-400AC", 7100, null, null, 1300, null, 400]]) },
      { id: "abf", name: "ABF box fan", img: "abf", mount: "duct", text: "Cabinet fan for restaurants, showrooms and halls.", fans: f([["ABF-30P", 3000, null, 508, 750, 50, null], ["ABF-50P", 5000, null, 610, 1150, 55, null]]) },
      {
        id: "axa", name: "AXA tube axial", img: "axa", mount: "duct", text: "Large air volumes at low pressure, in a flanged tube.",
        fans: [[450, 5000, 5, 0.5], [600, 11000, 10, 1], [710, 18000, 10, 2], [800, 22000, 10, 3], [900, 30000, 10, 5], [1000, 42000, 15, 7.5]].map(([d, flow, wg, hp]) => ({ model: `AXA-${d}`, flow, pa: Math.round(wg * 9.81), duct: d, extra: `${hp} HP` })),
      },
      {
        id: "afu", name: "AFU cabinet blower", img: "afu", text: "Belt-driven centrifugal blower in a galvanised cabinet, for ducted exhaust or supply to a whole floor.",
        fans: [[200, 1400, 2000], [225, 1800, 2500], [250, 2200, 3200], [280, 2800, 4000], [315, 3500, 5000], [355, 4300, 6200], [400, 6000, 8200], [450, 8000, 12000], [500, 10000, 16000], [560, 15000, 22000], [630, 21000, 28000], [710, 26000, 36000], [800, 34000, 48000], [900, 46000, 60000], [1000, 58000, 72000]].map(([m, low, flow]) => ({ model: `AFU-${m}`, flow, low })),
      },
      {
        id: "aja", name: "AJA jet fan", img: "aja", text: "Pushes exhaust fumes along a basement car park without ducts. 400 V three phase, two speeds.",
        fans: [[315, 4600, 2300, 25, 1.1, 52], [355, 6500, 3200, 40, 1.35, 60], [400, 9000, 4500, 60, 2.2, 61], [450, 12000, 6000, 85, 3.3, 65]].map(([d, flow, low, n, kw, db]) => ({ model: `AJA-${d}`, flow, low, watts: kw * 1000, db, extra: `${n} N thrust` })),
      },
    ],
  },
];

export const FAMILIES = FAN_SECTIONS.flatMap((s) => s.families);
export const fanId = (m: string) => `astberg-${m.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}`;
export const MODEL_COUNT = FAMILIES.filter((x) => x.id !== "scrub" && x.id !== "washer").reduce((n, x) => n + x.fans.length, 0);

export const ACCESSORIES = ["Aluminium and PVC flexible duct", "HDPE double-wall duct, 63 and 93 mm bore", "Disc and step diffusers", "Weather cowls and grilles", "Gravity dampers", "Reducers and clamps", "Branch boxes", "Speed regulators"];

/* ── Fan finder ───────────────────────────────────────────────────────────── */

/** Air changes an hour used as a starting point. Typical design values, not a code requirement. */
export const ROOMS: { name: string; ach: number; size: [number, number, number]; mount: Mount }[] = [
  { name: "Bathroom", ach: 10, size: [2.5, 2, 2.7], mount: "wall" },
  { name: "Public toilet", ach: 15, size: [5, 4, 3], mount: "duct" },
  { name: "Home kitchen", ach: 15, size: [4, 3, 3], mount: "duct" },
  { name: "Restaurant kitchen", ach: 30, size: [6, 5, 3], mount: "duct" },
  { name: "Shop or office", ach: 6, size: [8, 6, 3], mount: "duct" },
  { name: "Workshop", ach: 10, size: [12, 8, 4], mount: "wall" },
];

/** Ducts, bends and grilles cost airflow, so ask for a quarter more than the room needs. */
export const DUCT_MARGIN = 1.25;

export const findFans = (need: number, mount: Mount) =>
  FAMILIES.filter((x) => x.mount === mount)
    .flatMap((x) => x.fans.map((fan) => ({ family: x, fan })))
    .filter((r) => r.fan.flow >= need)
    .sort((a, b) => a.fan.flow - b.fan.flow)
    // One model from each family, the smallest that is enough.
    .filter((r, i, all) => all.findIndex((q) => q.family.id === r.family.id) === i)
    .slice(0, 4);

export const FAN_GROUPS: RangeGroup[] = FAMILIES.map((x) => ({
  id: x.id, name: `Astberg ${x.name}${/fan|blower|scrubber|washer/i.test(x.name) ? "" : " exhaust fan"}`, category: "Ventilation Fan", description: x.text,
  items: x.fans.map((n) => ({
    id: fanId(n.model), brand: "Astberg", model: n.model, name: `Astberg ${n.model}`, img: `${FAN_IMG}/${x.img}.webp`, size: `${n.low ? `${n.low.toLocaleString("en-IN")} to ` : ""}${n.flow.toLocaleString("en-IN")} m³/h`,
    specs: [
      ["Maximum airflow", `${n.flow} m³/h`],
      ...(n.pa ? [["Static pressure", `${n.pa} Pa`]] : []),
      ...(n.watts ? [["Power", `${n.watts} W`]] : []),
      ...(n.db ? [["Sound level", `${n.db} dB`]] : []),
      ...(n.duct ? [["Duct size", `${n.duct} mm`]] : []),
    ] as [string, string][],
  })),
}));

export const FAN_FAQS = [
  { q: "How do I choose the size of an exhaust fan?", a: "Multiply the room's length, width and height in metres to get its volume, then multiply by the air changes you want in an hour. A 2.5 × 2 × 2.7 m bathroom is 13.5 m³. At 10 changes it needs 135 m³/h. Add about a quarter for the duct and choose the next fan up." },
  { q: "What is an inline fan?", a: "A fan that sits inside the duct run instead of on the wall. It can serve a bathroom with no outside wall, or several rooms at once, and the noise stays above the false ceiling." },
  { q: "How do I convert m³/h to CFM?", a: "Divide by 1.7. A 530 m³/h fan is about 312 CFM." },
  { q: "Which fan suits a restaurant kitchen?", a: "It depends on the hood size, the cooking and the duct length. Small cafés can use the AHT kitchen fans up to 1,500 m³/h. Larger kitchens need a cabinet blower, and often a dry scrubber to catch oil smoke before it leaves the building. We measure the hood and quote." },
  { q: "Why does my exhaust fan move so little air?", a: "Usually the duct. A long run, tight bends or a duct smaller than the fan's outlet can cut the airflow by half. So can a sealed room: air can only leave if some can enter, so leave a gap under the door." },
  { q: "Can you ventilate a basement or car park?", a: "Yes. Portable blowers suit temporary work. For a permanent car park system we use jet fans with supply and exhaust shafts, sized by drawing." },
  { q: "What is the difference between an exhaust fan and an ERV?", a: "An exhaust fan throws room air out, along with the cooling you paid for. An ERV brings fresh air in at the same time and passes the outgoing coolness to it. For air-conditioned rooms with many people, see our ventilation page." },
  { q: "Do you supply and install outside Bareilly?", a: "Yes, across Rohilkhand and West UP: Shahjahanpur, Pilibhit, Badaun, Rampur and Moradabad, and Rudrapur and Haldwani in Uttarakhand." },
];
