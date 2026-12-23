// Solar water heaters for /products/solar-water-heater.
// Source: "SUN-STELLAR-Master-Brochure.pdf" pp. 36-43 (~/Downloads): ETC size table and series (p. 37),
// features and warranty (p. 39), FPC collector and system specifications (pp. 40-41), hybrid (pp. 42-43).
// Inter Solar's leaflet ("inter solar.pdf") covers the solar + heat pump hybrid only.
// Neither brochure prints prices, so nothing here is priced.

export const SOLAR_IMG = "/img/solar";

export interface EtcSize {
  litres: number;
  variant?: string;
  tubes: number;
  /** Tube diameter × length, mm. */
  tube: string;
  /** Roof space, feet. */
  roof: [number, number];
}

export const ETC_SIZES: EtcSize[] = [
  { litres: 100, tubes: 10, tube: "58 × 1800", roof: [4, 6] },
  { litres: 150, tubes: 15, tube: "58 × 1800", roof: [5, 6] },
  { litres: 200, tubes: 20, tube: "58 × 1800", roof: [6, 6] },
  { litres: 250, tubes: 25, tube: "58 × 1800", roof: [7, 6] },
  { litres: 300, tubes: 30, tube: "58 × 1800", roof: [8, 6] },
  { litres: 500, variant: "35 long tubes", tubes: 35, tube: "58 × 2100", roof: [10, 7] },
  { litres: 500, variant: "50 tubes", tubes: 50, tube: "58 × 1800", roof: [13, 6] },
  { litres: 500, variant: "M type", tubes: 35, tube: "58 × 1800", roof: [13, 8] },
];

export type Water = "soft" | "hard" | "very-hard";

export const SERIES: { water: Water; waterLabel: string; name: string; tank: string; points: string[] }[] = [
  {
    water: "soft",
    waterLabel: "Soft",
    name: "Stellar Prime",
    tank: "SS 304-2B food-grade steel",
    points: ["Seam-welded joints, robotic argon-welded sockets", "Sacrificial anode against corrosion", "High-density PUF insulation"],
  },
  {
    water: "hard",
    waterLabel: "Hard",
    name: "Stellar Magic",
    tank: "Non-welded circular joints",
    points: ["Assistant tank takes the pressure off the main tank", "Push-insert connections", "High-density PUF insulation"],
  },
  {
    water: "very-hard",
    waterLabel: "Very hard",
    name: "Stellar Shield",
    tank: "Galvanised iron, marine-grade epoxy lining",
    points: ["Zinc and epoxy, two layers of protection", "MIG-welded joints", "Sturdy frame"],
  },
];

export const COMPARE: { label: string; etc: string; fpc: string }[] = [
  { label: "Collector", etc: "Vacuum glass tubes, 58 mm", fpc: "Copper-aluminium absorber under 4 mm toughened glass" },
  { label: "Home sizes", etc: "100, 150, 200, 250, 300, 500 L", fpc: "100, 200, 300, 400, 500 L" },
  { label: "Larger systems", etc: "From 500 L a day, manifold type", fpc: "1,000 L and above, customised" },
  { label: "Pressurised supply", etc: "Ask us for the right model", fpc: "Yes, 6 bar" },
  { label: "Tank", etc: "SS 304, or epoxy-lined GI", fpc: "SS 304, SS 316, SS 904 or glass-enamelled" },
  { label: "Good for", etc: "Homes and hostels with an overhead tank", fpc: "Pressure pumps, villas, hotels" },
];

export const FPC_SPECS: [string, string][] = [
  ["Collector size", "2.17 m²"],
  ["Absorber area", "2.01 m²"],
  ["Riser tubes", "9 per collector"],
  ["Glazing", "4 mm toughened clear glass"],
  ["Insulation", "Polyurethane / rockwool"],
  ["Outer cladding", "PPGI / aluminium"],
  ["Circulation", "Thermosyphon or forced"],
  ["Tank protection", "Magnesium anode"],
  ["Electric backup", "Optional"],
];

/** Rule of thumb for a bucket-and-shower Indian household. Ours, not the brochure's. */
export const LITRES_PER_PERSON = 50;

export const pickEtc = (litres: number): EtcSize => ETC_SIZES.find((s) => s.litres >= litres) ?? ETC_SIZES[5];

export const SOLAR_FAQS = [
  {
    q: "What size solar water heater does my family need?",
    a: "Allow about 50 litres a person a day. A family of two to three fits 150 L, four people 200 L and six people 300 L. Add a size if you have bathtubs or a large kitchen load.",
  },
  {
    q: "How much roof space does it take?",
    a: "Sun Stellar's 200 L tube system needs about 6 × 6 feet and the 300 L about 8 × 6 feet, facing south with no shade from mid-morning to afternoon. A 500 L system needs 10 × 7 to 13 × 8 feet depending on the tubes.",
  },
  {
    q: "Which one is right for hard water?",
    a: "Much of the groundwater around Bareilly is hard, so the tank matters more than the tubes. Sun Stellar recommends its Prime series (SS 304) for soft water, Magic (non-welded joints) for hard water and Shield (epoxy-lined) for extremely hard water. We test your water before we suggest one.",
  },
  {
    q: "Does it work in winter and on cloudy days?",
    a: "It works on any sunny winter day; vacuum tubes lose little heat to cold air. In fog or several cloudy days the water will only be lukewarm, so we fit an electric backup or pair the system with a heat pump.",
  },
  {
    q: "ETC or FPC: which should I buy?",
    a: "Evacuated tube (ETC) systems suit most homes with an overhead tank. Flat plate (FPC) systems use a metal absorber under toughened glass and come in pressurised versions up to 6 bar, which suits villas and hotels with pressure pumps.",
  },
  {
    q: "What is the warranty?",
    a: "Sun Stellar gives 5 or 7 years depending on the specification. We write the exact warranty for your model on the quotation.",
  },
  {
    q: "Can solar feed a hotel or hostel?",
    a: "Yes. Sun Stellar builds systems from 500 litres a day to several thousand. For round-the-clock supply we combine solar with a heat pump: the sun does the work on clear days and the heat pump covers the rest.",
  },
];
