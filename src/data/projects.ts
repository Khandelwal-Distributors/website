// Project portfolio from the 2026 HVAC Projects Portfolio brochure (pages 6–10).
// The homepage shows FEATURED; the /projects page shows every sector.
import type { Tone } from "@/components/kd";
import haat from "@/assets/projects/haat.jpg";
import surgiwear from "@/assets/projects/surgiwear.jpg";
import dwarikesh from "@/assets/projects/dwarikesh.jpg";
import srms from "@/assets/projects/srms.jpg";
import clgupta from "@/assets/projects/clgupta.jpg";
import marriott from "@/assets/projects/marriott.jpg";

// Sector photos cropped from the brochure pages (HP badge removed).
const SECTOR_PHOTOS = import.meta.glob<string>("../assets/projects/sectors/*.jpg", { eager: true, import: "default" });
const photo = (slug: string) => SECTOR_PHOTOS[`../assets/projects/sectors/${slug}.jpg`];

export interface PortfolioProject {
  name: string;
  /** Installed capacity. Most are HP; a few are quoted in TR. */
  hp: number;
  unit?: "HP" | "TR";
  /** Type · city · group, shown in mono caps. */
  meta: string;
  blurb: string;
  tags: string[];
  image?: string;
  city: string;
  ongoing?: boolean;
}

/** One-line entries from the "More …" lists. */
export interface MinorProject {
  name: string;
  city?: string;
  hp: number;
  unit?: "HP" | "TR";
  ongoing?: boolean;
  /** System tags, so product pages can count the project. */
  tags?: string[];
}

export interface SectorGroup {
  title: string;
  summary?: string;
  projects: PortfolioProject[];
}

export interface Sector {
  id: string;
  name: string;
  /** Long title used on the sector panel. */
  title: string;
  eyebrow: string;
  projects: string;
  hp: string;
  tone: Tone;
  groups: SectorGroup[];
  moreTitle: string;
  more: MinorProject[];
  /** Brochure caption for the system diagram on that sector's page. */
  system?: { title: string; tags: string };
}

export const FEATURED: PortfolioProject[] = [
  {
    name: "Bareilly Haat",
    hp: 2000,
    meta: "Convention centre · Bareilly · BDA",
    blurb: "Bareilly's first convention centre: showrooms, banquet, food mall and offices under one centrally air-conditioned roof.",
    tags: ["VRV X", "ISEER 6+", "Centralised AC"],
    image: haat,
    city: "Bareilly",
  },
  {
    name: "G. Surgiwear Limited",
    hp: 1500,
    meta: "Industrial campus · Shahjahanpur",
    blurb: "Leading maker of medical devices and sterile surgical consumables.",
    tags: ["VRV Alpha", "AHU", "TFA", "HRV"],
    image: surgiwear,
    city: "Shahjahanpur",
  },
  {
    name: "Dwarikesh Sugar Industries",
    hp: 1200,
    meta: "Industrial · Bareilly & Bijnor",
    blurb: "Integrated sugar and bio-energy manufacturer across UP plants.",
    tags: ["Chiller", "AHU", "TFA"],
    image: dwarikesh,
    city: "Bareilly & Bijnor",
  },
  {
    name: "SRMS Institute of Medical Sciences",
    hp: 900,
    meta: "Medical college · Bareilly",
    blurb: "Leading institution in medical care, education and research.",
    tags: ["VRV", "Heat pump", "Central RO"],
    image: srms,
    city: "Bareilly",
  },
  {
    name: "CL Gupta Exports",
    hp: 850,
    meta: "Industrial campus · Moradabad",
    blurb: "55–65 acre campus with 3.5 million sq ft under cover.",
    tags: ["Chiller", "AHU", "TFA"],
    image: clgupta,
    city: "Moradabad",
  },
  {
    name: "Jim Corbett Marriott Resort & Spa",
    hp: 770,
    meta: "Resort · Ramnagar · Marriott",
    blurb: "5-star eco-resort by Jim Corbett National Park.",
    tags: ["VRV", "AHU", "TFA"],
    image: marriott,
    city: "Ramnagar",
  },
];

export const SECTORS: Sector[] = [
  {
    id: "healthcare",
    name: "Healthcare",
    title: "Hospitals & Medical Colleges",
    eyebrow: "Healthcare",
    projects: "50+",
    hp: "10,000+",
    tone: "red",
    system: { title: "Clean, controlled air for critical care", tags: "AHU · HEPA · TFA" },
    groups: [
      {
        title: "Hospitals & medical colleges",
        projects: [
          { name: "MediCity Hospital", image: photo("medicity"), hp: 600, meta: "Multi-speciality · Rudrapur", city: "Rudrapur", blurb: "150+ bed NABH-certified hospital, largest in Kumaon.", tags: ["Chiller", "AHU", "TFA"] },
          { name: "Rohilkhand Medical College", image: photo("rohilkhand"), hp: 500, meta: "Medical college · Bareilly", city: "Bareilly", blurb: "Tertiary medical college and hospital, est. 2006.", tags: ["VRV", "Central RO", "Heat pump"] },
          { name: "Guru Nanak Sewa Hospital", image: photo("gurunanak"), hp: 450, meta: "Super speciality · Shahjahanpur", city: "Shahjahanpur", blurb: "150 beds, 5 modular OTs and a 25-bed ICU.", tags: ["VRV", "TFA", "AHU"] },
          { name: "CL Gupta Eye Institute", image: photo("clgupta-eye"), hp: 450, meta: "Hospital · Moradabad", city: "Moradabad", blurb: "Leading eye-care institution of Moradabad.", tags: ["Daikin VRV", "Cassette", "HRV"] },
          { name: "Rajshree Medical Research Institute", image: photo("rajshree"), hp: 425, meta: "Medical college · Bareilly", city: "Bareilly", blurb: "Premier medical college of the Rajshree Group.", tags: ["VRV", "Ductable", "TFA"] },
          { name: "Varun Arjun Medical College", image: photo("varun-arjun"), hp: 300, meta: "Medical college · Shahjahanpur", city: "Shahjahanpur", blurb: "1050-bed hospital on NH 24, Delhi–Lucknow.", tags: ["Water chillers", "AHU", "HVAC"] },
          { name: "Dr. Shroff's Charity Eye Hospital", image: photo("shroff"), hp: 100, meta: "Hospital · Mohammadi", city: "Mohammadi", blurb: "Quality eye care for every section of society.", tags: ["VRV", "Cassette", "Ductable"] },
        ],
      },
    ],
    moreTitle: "More hospitals",
    more: [
      { name: "Clara Swain Mission", hp: 250, unit: "TR" },
      { name: "Focus Super Speciality", hp: 120 },
      { name: "Shri Sai", city: "Haldwani", hp: 120 },
      { name: "Kushlook Hospital", hp: 110 },
      { name: "Jindal", city: "Moradabad", hp: 58 },
    ],
  },
  {
    id: "hospitality",
    name: "Hospitality",
    title: "Hotels, Resorts & Banquets",
    eyebrow: "Hospitality",
    projects: "100+",
    hp: "8,000+",
    tone: "orange",
    system: { title: "Year-round comfort for every guest", tags: "VRV · AHU · TFA" },
    groups: [
      {
        title: "Hotels, resorts & banquets",
        projects: [
          { name: "Royal Kingdom Resort", image: photo("royal-kingdom"), hp: 250, meta: "Resort & banquet · Pilibhit", city: "Pilibhit", blurb: "Pilibhit's premier hotel with the city's finest banquet.", tags: ["Ductable", "VRV", "Heat pump"] },
          { name: "LA Hotel & Resort", image: photo("la-hotel"), hp: 200, meta: "Resort & banquet · Bareilly", city: "Bareilly", blurb: "Business hotel and banquet in Civil Lines since 1996.", tags: ["VRV", "Ductable"] },
          { name: "Hotel Le Parc", image: photo("le-parc"), hp: 150, meta: "Hotel & banquet · Dohara", city: "Dohara", blurb: "5-star hotel & banquets just off NH 9.", tags: ["VRV Alpha", "Daikin HWG", "HRV"] },
          { name: "Hotel Swarn Towers", image: photo("swarn-towers"), hp: 150, meta: "Hotel · Bareilly", city: "Bareilly", blurb: "Banquet hall, lounge, fine dining and luxury suites.", tags: ["Daikin VRV", "Ductable"] },
          { name: "Hotel Casa Divine", image: photo("casa-divine"), hp: 150, meta: "Hotel & banquet · Bareilly", city: "Bareilly", blurb: "Hotel and banquet with year-round comfort.", tags: ["VRV", "Heat pump", "HRV"] },
          { name: "The Manor", image: photo("the-manor"), hp: 140, meta: "Hotel · Bareilly · Leisure Hotels", city: "Bareilly", blurb: "Premium business hotel in Civil Lines.", tags: ["VRV", "Ductable", "Split"] },
          { name: "Country Green", image: photo("country-green"), hp: 138, meta: "Hotel & banquet · Bareilly", city: "Bareilly", blurb: "3-star hotel and event venue on Pilibhit Bypass.", tags: ["VRV", "Ductable", "Tower"] },
        ],
      },
    ],
    moreTitle: "More hotels",
    more: [
      { name: "Moti Mahal", city: "Rudrapur", hp: 120 },
      { name: "Clarks Inn", city: "Haldwani", hp: 108 },
      { name: "Hotel Sonia", city: "Rudrapur", hp: 108 },
      { name: "Jeevan Rekha Resorts", hp: 80 },
      { name: "Amaya", city: "Bareilly", hp: 78 },
    ],
  },
  {
    id: "education-industry",
    name: "Education & industry",
    title: "Campuses, Plants & Airports",
    eyebrow: "Education · Industry · Infrastructure",
    projects: "50+",
    hp: "7,000+",
    tone: "green",
    groups: [
      {
        title: "Universities & schools",
        summary: "6 projects · 1,390 HP",
        projects: [
          { name: "C.L. Gupta World School", image: photo("clgupta-school"), hp: 650, meta: "School · Moradabad", city: "Moradabad", blurb: "Premium K-12 day-cum-weekly boarding school.", tags: ["VRV", "Ductable", "Cassette"] },
          { name: "Future University", image: photo("future-university"), hp: 250, meta: "University · Faridpur", city: "Faridpur", blurb: "Acclaimed campus, from Technology to Ayurveda.", tags: ["Daikin VRV", "Cassette"] },
          { name: "Invertis University", image: photo("invertis"), hp: 200, meta: "University · Bareilly", city: "Bareilly", blurb: "The biggest university in Bareilly.", tags: ["Split", "Cassette", "Floor standing"] },
          { name: "SSVGI", image: photo("ssvgi"), hp: 160, meta: "University · Bareilly", city: "Bareilly", blurb: "One of the most prestigious universities of the region.", tags: ["Daikin split", "Ducted"] },
          { name: "Narayana e-Techno School", image: photo("narayana"), hp: 70, meta: "School · Bareilly", city: "Bareilly", blurb: "CBSE school in Dohara, Bareilly.", tags: ["Split", "Cassette"] },
          { name: "Jaipuria School", image: photo("jaipuria"), hp: 60, meta: "School · Bareilly", city: "Bareilly", blurb: "Part of Seth M.R. Jaipuria Schools, 60+ schools.", tags: ["Ductable", "Split", "Tower"] },
        ],
      },
      {
        title: "Industry & infrastructure",
        summary: "2 projects · 350 HP",
        projects: [
          { name: "Bareilly Airport", image: photo("bareilly-airport"), hp: 240, meta: "Airport · Bareilly", city: "Bareilly", blurb: "A privilege to air-condition the city's gateway airport.", tags: ["VRV", "TFA", "Central control"] },
          { name: "Khandelwal Edible Oils", image: photo("khandelwal-oils"), hp: 110, meta: "Industrial · Bareilly", city: "Bareilly", blurb: "Cooking-oil maker with automated processing.", tags: ["VRV", "AHU"] },
        ],
      },
    ],
    moreTitle: "More institutional & industrial projects",
    more: [
      { name: "Smart City Bareilly", city: "Bareilly", hp: 3500, ongoing: true, tags: ["VRV"] },
      { name: "L.I.C. Office", city: "Aligarh", hp: 150 },
      { name: "IOCL", city: "Bareilly", hp: 102 },
      { name: "Metalman Micro Turners", city: "Pantnagar", hp: 60 },
      { name: "Rivira", city: "Badaun", hp: 60 },
      { name: "R K Industries", city: "Bareilly", hp: 50 },
    ],
  },
  {
    id: "retail-dining",
    name: "Retail & dining",
    title: "Showrooms, Jewellers & Restobars",
    eyebrow: "Retail · Jewellery · Dining",
    projects: "150+",
    hp: "5,000+",
    tone: "sky",
    system: { title: "Invisible comfort for retail floors", tags: "Concealed ductable · VRV" },
    groups: [
      {
        title: "Showrooms, jewellers & restobars",
        projects: [
          { name: "Ashoka Foam Emporium", image: photo("ashoka-foam"), hp: 150, meta: "Retail store · Bareilly", city: "Bareilly", blurb: "One of Bareilly's largest home-furnishing showrooms.", tags: ["VRV", "Ductable", "Cassette"] },
          { name: "Ram Kumar Agarwala Jewellers & Virasat", image: photo("ram-kumar"), hp: 150, meta: "Multiple jewellery studios · Bareilly", city: "Bareilly", blurb: "Jeweller since 1965.", tags: ["VRV", "Ductable"] },
          { name: "Rangilal Girish Kumar", image: photo("rangilal"), hp: 132, meta: "Jewellery studio · Bareilly", city: "Bareilly", blurb: "Heritage jeweller with a 90-year legacy.", tags: ["Ductable", "Cassette", "HRV"] },
          { name: "Tika Ram & Sons", image: photo("tika-ram"), hp: 100, meta: "Jewellery studio · Badaun", city: "Badaun", blurb: "Jeweller with a 104-year retail legacy.", tags: ["High-static ductable"] },
          { name: "My Bar Headquarters", image: photo("my-bar"), hp: 80, meta: "Restobar · Bareilly", city: "Bareilly", blurb: "Bareilly's liveliest pub and restaurant.", tags: ["VRV", "HRV"] },
          { name: "Tangilal Jewellers", image: photo("tangilal"), hp: 60, meta: "Jewellery studio · Bareilly", city: "Bareilly", blurb: "Bareilly's first and largest artificial-jewellery showroom.", tags: ["VRV", "Ductable", "Cassette"] },
        ],
      },
    ],
    moreTitle: "More showrooms & venues",
    more: [
      { name: "Eternity Motors", city: "Bareilly", hp: 108 },
      { name: "Omi Lala Farm House", city: "Chandausi", hp: 106 },
      { name: "Pantaloons", city: "Bareilly", hp: 72 },
      { name: "Neelkamal Saree", city: "Bareilly", hp: 68 },
      { name: "Musaram & Sons", city: "Lakhimpur", hp: 64 },
      { name: "Mangalam Jewellers", city: "Bareilly", hp: 40 },
    ],
  },
];

export const formatCapacity = (p: { hp: number; unit?: "HP" | "TR" }) => `${p.hp.toLocaleString("en-IN")} ${p.unit ?? "HP"}`;

/** Every portfolio project (featured first, then each sector), de-duplicated by name. */
export const ALL_PROJECTS: PortfolioProject[] = [...FEATURED, ...SECTORS.flatMap((s) => s.groups.flatMap((g) => g.projects))].filter(
  (p, i, all) => all.findIndex((q) => q.name === p.name) === i,
);

/** One-line "More …" projects whose tags match, largest first. */
export const minorProjectsUsing = (match: RegExp): MinorProject[] =>
  SECTORS.flatMap((s) => s.more)
    .filter((m) => m.tags?.some((t) => match.test(t)))
    .sort((a, b) => b.hp - a.hp);

/**
 * Projects whose system tags match, largest first. Use on product pages to show
 * where a system is installed.
 */
export const projectsUsing = (match: RegExp, limit = 6): PortfolioProject[] =>
  ALL_PROJECTS.filter((p) => p.tags.some((t) => match.test(t)))
    .sort((a, b) => b.hp - a.hp)
    .slice(0, limit);
