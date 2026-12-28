// Astberg energy recovery ventilators and fresh-air machines for /products/ventilation-hrv.
// Source: "astberg-ventilation-catalog-2026.pdf" (~/Desktop), pdf pages 6-17. Figures as printed, on high speed.
import type { RangeGroup } from "@/lib/range";

const IMG = "/img/ventilation";

export interface Erv {
  model: string;
  /** m³/h. */
  flow: number;
  pa: number;
  /** Heat or enthalpy recovery, %, as printed. */
  recovery: string;
  watts: number;
  db: string;
  kg?: number;
}

const e = (model: string, flow: number, pa: number, recovery: string, watts: number, db: string, kg?: number): Erv => ({ model, flow, pa, recovery, watts, db, kg });

export const ERV_FAMILIES: { id: string; name: string; img: string; text: string; units: Erv[] }[] = [
  {
    id: "erv-home", name: "Homes and small offices", img: "astberg-thp", text: "Slim ceiling units. The Darwin adds electrostatic purification and is under 260 mm high.",
    units: [
      e("AHE-D20THA", 200, 75, "55–69%", 117, "31.5", 25), e("AHE-25THP", 250, 98, "72–78%", 126.8, "35", 30), e("AHE-35THP", 350, 110, "72–78%", 164.4, "36", 37), e("AHE-50THP", 500, 175, "72–78%", 247.6, "38", 43),
      e("Darwin AVD-25", 250, 280, "80–85%", 110, "36"), e("Darwin AVD-35", 350, 310, "80–85%", 120, "38"), e("Darwin AVD-50", 500, 260, "80–85%", 140, "40"),
    ],
  },
  {
    id: "erv-commercial", name: "Shops, clinics and classrooms", img: "astberg-130", text: "One unit for several rooms through a short duct run.",
    units: [e("AHE-80THP", 800, 150, "75–77%", 320, "41", 74), e("AHE-100THP", 1000, 115, "75–77%", 450, "41", 89), e("AHE-130TH", 1300, 300, "70–75%", 490, "43", 65), e("AHE-150THB", 1500, 185, "over 78%", 580, "52", 90), e("AHE-200THB", 2000, 210, "over 78%", 880, "54", 110)],
  },
  {
    id: "erv-large", name: "Halls, hospitals and factories", img: "astberg-tl", text: "Up to 10,000 m³/h. Sizes from 4,000 m³/h run on 380 V three phase.",
    units: [
      e("AHE-300THB", 3000, 280, "over 78%", 1500, "60", 252), e("AHE-400THB", 4000, 300, "over 78%", 2000, "62", 270), e("AHE-500THB", 5000, 330, "over 78%", 2200, "64", 290), e("AHE-600THB", 6000, 350, "over 80%", 4400, "61", 290),
      e("AHE-600TL", 6000, 320, "72%", 3600, "66", 650), e("AHE-800TL", 8000, 350, "72%", 4400, "68", 950), e("AHE-1000TL", 10000, 350, "72%", 6000, "72", 1150),
    ],
  },
];

export const FRESH_AIR: { id: string; name: string; img: string; flow: string; text: string }[] = [
  { id: "at-501", name: "AT-501 single-room HRV", img: "astberg-room", flow: "28 to 35 CFM", text: "Fits through one 150 mm hole in an outside wall 250 to 450 mm thick. Up to 90% heat recovery, 20 to 30 dB, G3 or HEPA filter, Wi-Fi and remote. No ducts, so it suits a finished bedroom." },
  { id: "asf-50thp", name: "ASF-50THP standing ERV", img: "astberg-cabinet", flow: "500 m³/h", text: "A cabinet that stands in the room, with a HEPA H13 filter, 85% heat recovery and 20 to 35 dB. For a classroom or clinic with no false ceiling." },
  { id: "afv-df", name: "AFV fresh air purifier", img: "astberg-afv", flow: "450 or 650 m³/h", text: "Pushes filtered outdoor air in: pre-filter, HEPA H11, carbon and negative ions. For homes near a dusty road. It has no heat recovery." },
  { id: "afp-350r", name: "AFP 350R fresh air fan", img: "astberg-afp", flow: "350 m³/h", text: "A 6 kg ceiling box for a 150 mm duct, 150 W and 40 dB." },
];

export const ervId = (m: string) => `astberg-${m.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

export const ERV_GROUPS: RangeGroup[] = [
  ...ERV_FAMILIES.map((f) => ({
    id: f.id, name: `Astberg energy recovery ventilators for ${f.name[0].toLowerCase()}${f.name.slice(1)}`, category: "Energy Recovery Ventilator", description: f.text,
    items: f.units.map((u) => ({
      id: ervId(u.model), brand: "Astberg", model: u.model, name: `Astberg ${u.model} energy recovery ventilator`, img: `${IMG}/${f.img}.webp`, size: `${u.flow.toLocaleString("en-IN")} m³/h`, kg: u.kg,
      specs: [["Airflow", `${u.flow} m³/h`], ["Heat recovery", u.recovery], ["External static pressure", `${u.pa} Pa`], ["Power", `${u.watts} W`], ["Sound level", `${u.db} dB`]] as [string, string][],
    })),
  })),
  {
    id: "fresh-air", name: "Astberg fresh air machines", category: "Fresh Air System", description: "Single-room heat recovery, standing ERV and filtered fresh air units.",
    items: FRESH_AIR.map((u) => ({ id: ervId(u.id), brand: "Astberg", model: u.name.split(" ")[0], name: `Astberg ${u.name}`, img: `${IMG}/${u.img}.webp`, size: u.flow, specs: [["Airflow", u.flow]] as [string, string][] })),
  },
];
