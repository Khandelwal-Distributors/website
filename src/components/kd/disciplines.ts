import { Snowflake, Flame, Waves, Droplet, type LucideIcon } from "lucide-react";
import type { Tone } from "./tones";

export interface CategoryLink {
  name: string;
  path: string;
}

export interface Discipline {
  id: "cooling" | "heating" | "air" | "cold-water";
  name: string;
  short: string;
  tone: Tone;
  icon: LucideIcon;
  categories: CategoryLink[];
}

// The brochure's four disciplines, with every product category page filed under one.
export const DISCIPLINES: Discipline[] = [
  {
    id: "cooling",
    name: "Cooling",
    short: "VRV · Chillers · ACs",
    tone: "sky",
    icon: Snowflake,
    categories: [
      { name: "VRV / VRF Systems", path: "/products/vrv-system" },
      { name: "Chillers", path: "/products/chiller-system" },
      { name: "Ductable AC", path: "/products/ductable-ac" },
      { name: "Cassette AC", path: "/products/cassette-ac" },
      { name: "Floor Standing AC", path: "/products/floor-standing-ac" },
      { name: "Split AC", path: "/products/split-ac" },
      { name: "Window AC", path: "/products/window-ac" },
      { name: "Portable AC", path: "/products/portable-ac" },
      { name: "Industrial Cooling", path: "/products/industrial-cooling" },
      { name: "Stabilizers", path: "/products/stabilizers" },
    ],
  },
  {
    id: "heating",
    name: "Heating",
    short: "Heat pumps · Solar",
    tone: "orange",
    icon: Flame,
    categories: [
      { name: "Residential Water Heating", path: "/products/heat-pump#residential" },
      { name: "Commercial Heat Pumps", path: "/products/heat-pump#commercial" },
      { name: "Solar Water Heaters", path: "/products/solar-water-heater" },
    ],
  },
  {
    id: "air",
    name: "Air & Ventilation",
    short: "AHU · HRV · Fans",
    tone: "green",
    icon: Waves,
    categories: [
      { name: "Air Handling Units", path: "/products/ahu-system" },
      { name: "Fresh Air, HRV & ERV", path: "/products/ventilation-hrv" },
      { name: "Exhaust & Inline Fans", path: "/products/exhaust-fans" },
      { name: "Air Curtains", path: "/products/air-curtains" },
      { name: "Modular Operation Theatres", path: "/products/modular-ot" },
      { name: "Air Purifiers & Water Softeners", path: "/products/air-purifier" },
    ],
  },
  {
    id: "cold-water",
    name: "Cold Chain & Water",
    short: "Freezers · Water coolers",
    tone: "blue",
    icon: Droplet,
    categories: [
      { name: "Cold Rooms", path: "/products/cold-room" },
      { name: "Deep Freezers & Visi Coolers", path: "/products/deep-freezers" },
      { name: "Commercial Kitchen Refrigeration", path: "/products/commercial-kitchen-refrigeration" },
      { name: "Central Cold Water & RO", path: "/products/central-cold-water-ro" },
      { name: "Water Coolers & Dispensers", path: "/products/water-cooler" },
      { name: "Alkaline RO", path: "/products/alkaline-ro" },
      { name: "Pumps", path: "/products/pumps" },
    ],
  },
];

export const BRANDS: CategoryLink[] = [
  { name: "Daikin", path: "/brands/daikin" },
  { name: "Mitsubishi Heavy", path: "/brands/mitsubishi-heavy" },
  { name: "Carrier", path: "/brands/carrier" },
  { name: "Voltas", path: "/brands/voltas" },
  { name: "Midea", path: "/brands/midea" },
  { name: "Godrej", path: "/brands/godrej" },
  { name: "Cruise", path: "/brands/cruise" },
];
