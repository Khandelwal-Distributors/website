// Air curtains for /products/air-curtains.
// Sources: "Birla Aircon Brochure .pdf" pp. 20-21; the ten series pages on mitzvah.in (read 28 Dec 2026).
// Mitzvah publishes price ranges on its own site; they are not our prices and are not used here.
import type { RangeGroup } from "@/lib/range";

export const AC_IMG = "/img/air-curtains";

export interface BirlaCurtain {
  id: string;
  model: string;
  ft: number;
  mm: number;
  watts: number;
}

const b = (ft: number, mm: number, watts: number): BirlaCurtain => ({ id: `birla-baac-${String(ft).replace(".", "-")}ft`, model: `BAAC${ft}FT`, ft, mm, watts });

export const BIRLA_CURTAINS: BirlaCurtain[] = [b(2, 600, 120), b(3, 900, 200), b(3.5, 1000, 200), b(4, 1200, 240), b(5, 1500, 320), b(6, 1800, 360), b(7, 2100, 440)];

export const BIRLA_REACH_FT = 8;
export const MITZVAH_REACH_FT = 10;

/** Common to every Mitzvah series on its site. */
export const MITZVAH = { high: 23, low: 16, db: 58, rpm: 2800 };

export interface Series {
  code: string;
  front: string;
  chassis: string;
  suction: "Top" | "Front";
  sizes: string;
  control: string;
  threePhase?: boolean;
}

export const MITZVAH_FAMILIES: { id: string; name: string; img: string; alt: string; text: string; series: Series[] }[] = [
  {
    id: "a", name: "A series", img: "mitzvah-a-series", alt: "Mitzvah A series white air curtain", text: "Slim white body for shops, clinics and offices. ARP comes with a remote.",
    series: [
      { code: "ARP", front: "Aluminium and plastic, white", chassis: "SS 304", suction: "Top", sizes: "2–6 ft", control: "Remote, 3 speeds" },
      { code: "ARS", front: "White", chassis: "Ask us", suction: "Top", sizes: "2–6 ft", control: "Switch, 2 speeds" },
      { code: "ASP", front: "White", chassis: "Ask us", suction: "Top", sizes: "2–7 ft", control: "Switch, 2 speeds", threePhase: true },
      { code: "ASS", front: "White", chassis: "Ask us", suction: "Top", sizes: "2–7 ft", control: "Switch, 2 speeds", threePhase: true },
    ],
  },
  {
    id: "r", name: "R series", img: "mitzvah-rsp", alt: "Mitzvah RSP curved white air curtain", text: "A curved metal front. Choose white, a steel front, or steel all through for wet and washed areas.",
    series: [
      { code: "RSP", front: "White metal", chassis: "Powder-coated", suction: "Top", sizes: "2–7 ft", control: "Switch, 2 speeds", threePhase: true },
      { code: "RSL", front: "Hairline SS 304", chassis: "Powder-coated", suction: "Top", sizes: "2–7 ft", control: "Switch, 2 speeds", threePhase: true },
      { code: "RSS", front: "SS 304", chassis: "SS 304", suction: "Top", sizes: "2–7 ft", control: "Switch, 2 speeds", threePhase: true },
    ],
  },
  {
    id: "s", name: "S series", img: "mitzvah-sss", alt: "Mitzvah SSS stainless steel air curtain with slotted front", text: "A slotted front that draws the air in, so they fit tight against a low ceiling.",
    series: [
      { code: "SSP", front: "White, slotted", chassis: "Powder-coated", suction: "Front", sizes: "2–7 ft", control: "Switch, 2 speeds", threePhase: true },
      { code: "SSL", front: "Hairline SS 304", chassis: "Powder-coated", suction: "Front", sizes: "2–7 ft", control: "Switch, 2 speeds", threePhase: true },
      { code: "SSS", front: "SS 304", chassis: "SS 304", suction: "Front", sizes: "2–7 ft", control: "Switch, 2 speeds", threePhase: true },
    ],
  },
];

/** Sizes both makers build, ft. */
export const SIZES_FT = [2, 3, 4, 5, 6, 7];

/** Fewest units, all the same size, that span the door. */
export const pickCurtain = (widthFt: number, heightFt: number) => {
  const units = Math.ceil(widthFt / 7);
  const size = SIZES_FT.find((s) => s * units >= widthFt) ?? 7;
  const watts = BIRLA_CURTAINS.find((c) => c.ft === size)!.watts * units;
  return { units, size, watts, brands: heightFt <= BIRLA_REACH_FT ? ["Birla Aircon", "Mitzvah"] : heightFt <= MITZVAH_REACH_FT ? ["Mitzvah"] : [] };
};

export const CURTAIN_GROUPS: RangeGroup[] = [
  {
    id: "birla", name: "Birla Aircon air curtains", category: "Air Curtain", description: "Air curtains from 2 to 7 feet for doors up to 8 feet high, with an air direction controller.",
    items: BIRLA_CURTAINS.map((c) => ({ id: c.id, brand: "Birla Aircon", model: c.model, name: `Birla Aircon ${c.model} air curtain, ${c.ft} feet`, img: `${AC_IMG}/birla.webp`, size: `${c.ft} ft (${c.mm} mm)`, dims: [c.mm, 210, 230], specs: [["Power", `${c.watts} W`], ["Working height", "up to 8 ft"]] })),
  },
  {
    id: "mitzvah", name: "Mitzvah air curtains", category: "Air Curtain", description: "Ten series of air curtains in white or SS 304 for doors up to 10 feet high.",
    items: MITZVAH_FAMILIES.flatMap((f) => f.series.map((s) => ({ id: `mitzvah-${s.code.toLowerCase()}`, brand: "Mitzvah", model: s.code, name: `Mitzvah ${s.code} series air curtain`, img: `${AC_IMG}/${f.img}.webp`, size: s.sizes, specs: [["Front", s.front], ["Air intake", s.suction], ["Working height", "up to 10 ft"], ["Air speed", `${MITZVAH.high} m/s high, ${MITZVAH.low} m/s low`]] as [string, string][] }))),
  },
];

export const CURTAIN_FAQS = [
  { q: "What does an air curtain do?", a: "It blows a flat sheet of air down across an open door. That sheet slows the exchange of cool room air with hot outside air, and keeps out much of the dust, smoke and flying insects. People and trolleys still walk straight through." },
  { q: "What size air curtain do I need?", a: "The air curtain should be at least as wide as the door opening. A 4 foot door needs a 4 foot unit. For an opening wider than 7 feet, two or more units are fitted side by side with no gap." },
  { q: "How high can it be mounted?", a: "Birla Aircon rates its units for doors up to 8 feet and Mitzvah up to 10 feet. Above that the air is too slow by the time it reaches the floor, so a taller door needs an industrial unit. Send us the height." },
  { q: "Is it the same as an air conditioner?", a: "No. It does not cool air. It has only a fan, so it uses 120 to 440 W, and helps the AC you already have by keeping the cooled air inside." },
  { q: "White or stainless steel?", a: "White suits shops, clinics and offices. Choose SS 304 for food factories, kitchens, pharma units and any door that is washed down or stays damp." },
  { q: "Can it switch on when the door opens?", a: "Yes, a door switch can be wired to start it when the door opens and stop it when it closes. Tell us at the time of order so that we plan the wiring." },
  { q: "Should I use PVC strips or an air curtain for a cold room?", a: "Strip curtains suit a cold room door with low traffic. An air curtain keeps the view and the path clear for trolleys. Busy cold rooms often use both. We supply cold rooms too and can advise on the door." },
  { q: "Do you install air curtains outside Bareilly?", a: "Yes. We supply Bareilly, Shahjahanpur, Pilibhit, Badaun, Rampur, Moradabad, Rudrapur, Haldwani and nearby towns. You need a 220 V point and a firm wall or beam above the door." },
];
