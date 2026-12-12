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
      { name: "Inverter Split AC", path: "/products/inverter-split-ac" },
      { name: "Non-Inverter Split AC", path: "/products/non-inverter-split-ac" },
      { name: "Window AC", path: "/products/window-ac" },
      { name: "Portable AC", path: "/products/portable-ac" },
      { name: "Stabilizers", path: "/products/stabilizers" },
    ],
  },
  {
    id: "heating",
    name: "Heating",
    short: "Heat pumps · HWG",
    tone: "orange",
    icon: Flame,
    categories: [
      { name: "Heat Pumps", path: "/products/heat-pump" },
      { name: "Solar Water Heaters", path: "/products/solar-water-heater" },
    ],
  },
  {
    id: "air",
    name: "Air & Ventilation",
    short: "AHU · HRV · TFA",
    tone: "green",
    icon: Waves,
    categories: [
      { name: "Air Handling Units", path: "/products/ahu-system" },
      { name: "Ventilation & HRV", path: "/products/ventilation-hrv" },
      { name: "Modular Operation Theatres", path: "/products/modular-ot" },
      { name: "Air Purifiers & Water Softeners", path: "/products/air-purifier" },
    ],
  },
  {
    id: "cold-water",
    name: "Cold Chain & Water",
    short: "Cold rooms · Coolers",
    tone: "blue",
    icon: Droplet,
    categories: [
      { name: "Cold Rooms", path: "/products/cold-room" },
      { name: "Deep Freezers", path: "/products/deep-freezers" },
      { name: "Water Coolers", path: "/products/water-cooler" },
      { name: "Alkaline RO", path: "/products/alkaline-ro" },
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
