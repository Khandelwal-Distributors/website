// Cities we serve outside Bareilly, one page each at /areas/:slug.
// Every project named here comes from src/data/projects.ts. Don't add a city without real work to show.
import { ALL_PROJECTS, SECTORS, type MinorProject, type PortfolioProject } from "@/data/projects";
import { SITE } from "@/lib/site";

export interface AreaSystem {
  name: string;
  path: string;
  text: string;
}

export interface Area {
  slug: string;
  name: string;
  state: "Uttar Pradesh" | "Uttarakhand";
  /** Search title and description. */
  title: string;
  description: string;
  lead: string;
  /** Who looks after the city. */
  base: string;
  systems: AreaSystem[];
  /** Names of projects in nearby towns, from the portfolio. */
  nearby: string[];
}

export const AREAS: Area[] = [
  {
    slug: "shahjahanpur",
    name: "Shahjahanpur",
    state: "Uttar Pradesh",
    title: "AC Dealer & HVAC Contractor in Shahjahanpur | Daikin",
    description: "AC showroom on Bahadurganj Road, Shahjahanpur. VRV, chillers and AHUs for G. Surgiwear, Guru Nanak Sewa Hospital and Varun Arjun Medical College.",
    lead: "Our second showroom is in Sadar Bazar. In the city we have air-conditioned a surgical-products factory, a super-speciality hospital and a medical college.",
    base: `Visit the showroom on ${SITE.offices[1].address.replace(", Shahjahanpur", "")}, or call it on ${SITE.offices[1].phone.display}.`,
    systems: [
      { name: "AHU and fresh air", path: "/products/ahu-system", text: "G. Surgiwear makes sterile surgical products. Its 1,500 HP system combines VRV with AHU, TFA and heat recovery units." },
      { name: "Modular operation theatres", path: "/products/modular-ot", text: "Guru Nanak Sewa Hospital has 5 modular OTs and a 25-bed ICU on a 450 HP system." },
      { name: "Chillers", path: "/products/chiller-system", text: "Water chillers and AHUs cool the 1,050-bed Varun Arjun Medical College on NH 24." },
      { name: "Home and shop ACs", path: "/shop", text: "Split, cassette and floor standing ACs with prices online, or see them at the showroom." },
    ],
    nearby: ["Dr. Shroff's Charity Eye Hospital"],
  },
  {
    slug: "moradabad",
    name: "Moradabad",
    state: "Uttar Pradesh",
    title: "HVAC Contractor in Moradabad | VRV, Chillers & ACs",
    description: "HVAC contractor for Moradabad: 850 HP at CL Gupta Exports, 650 HP at C.L. Gupta World School and 450 HP at CL Gupta Eye Institute. VRV, chillers, ACs.",
    lead: "Our largest work in Moradabad is for the CL Gupta group: an export factory, a boarding school and an eye hospital.",
    base: "We have a service team in Moradabad. Project design is done from our Bareilly office.",
    systems: [
      { name: "Chillers for factories", path: "/products/chiller-system", text: "CL Gupta Exports runs chillers with AHU and TFA units. The campus has 3.5 million sq ft under cover." },
      { name: "VRV for campuses", path: "/products/vrv-system", text: "C.L. Gupta World School uses VRV, ductable and cassette units, 650 HP in all." },
      { name: "Hospital ventilation", path: "/products/ventilation-hrv", text: "CL Gupta Eye Institute pairs Daikin VRV and cassettes with heat recovery ventilation." },
      { name: "Home and shop ACs", path: "/shop", text: "Split, cassette and floor standing ACs, with prices online." },
    ],
    nearby: ["Omi Lala Farm House"],
  },
  {
    slug: "rampur",
    name: "Rampur",
    state: "Uttar Pradesh",
    title: "AC Dealer & HVAC Contractor for Rampur, UP | Daikin",
    description: "Daikin, Mitsubishi Heavy and Godrej ACs for Rampur, with VRV, chillers and cold rooms for larger sites. Free shipping across UP. Call for a site visit.",
    lead: "Rampur lies between our Bareilly office and our Moradabad service team. We supply and install home ACs there, and full systems for larger buildings.",
    base: "Site visits and installation are arranged from Bareilly.",
    systems: [
      { name: "Home and shop ACs", path: "/shop", text: "Split, cassette and floor standing ACs, with prices online and free shipping across UP." },
      { name: "VRV for hotels and hospitals", path: "/products/vrv-system", text: "One outdoor system runs many rooms, each with its own temperature." },
      { name: "Ductable AC", path: "/products/ductable-ac", text: "Hidden units for showrooms and banquet halls." },
      { name: "Cold rooms", path: "/products/cold-room", text: "Walk-in chillers and freezers for food, dairy and medicine storage." },
    ],
    nearby: ["CL Gupta Exports", "Bareilly Haat", "SRMS Institute of Medical Sciences"],
  },
  {
    slug: "rudrapur",
    name: "Rudrapur",
    state: "Uttarakhand",
    title: "HVAC Contractor in Rudrapur | Chillers, VRV & ACs",
    description: "HVAC contractor for Rudrapur and Pantnagar: 600 HP of chillers, AHU and TFA at MediCity Hospital, plus Moti Mahal and Hotel Sonia. Chillers, VRV and ACs.",
    lead: "In Rudrapur we built the 600 HP plant at MediCity, a 150+ bed NABH-certified hospital, and air-conditioned two hotels.",
    base: "Project design and site visits are handled from our Bareilly office.",
    systems: [
      { name: "Chillers", path: "/products/chiller-system", text: "MediCity Hospital runs on chillers with AHU and TFA units." },
      { name: "AHU and fresh air", path: "/products/ahu-system", text: "Filtered fresh air for theatres, ICUs and clean production areas." },
      { name: "VRV for hotels", path: "/products/vrv-system", text: "Room-by-room control for hotels and banquet halls." },
      { name: "Hot water for hotels and hospitals", path: "/products/heat-pump", text: "Heat pumps that make hot water with less electricity than geysers." },
    ],
    nearby: ["Metalman Micro Turners"],
  },
  {
    slug: "pilibhit",
    name: "Pilibhit",
    state: "Uttar Pradesh",
    title: "AC Dealer & HVAC Contractor in Pilibhit | Daikin VRV",
    description: "AC sales and HVAC projects in Pilibhit, including 250 HP at Royal Kingdom Resort. Split ACs, VRV, ductable and heat pumps, with a service team in the city.",
    lead: "Royal Kingdom Resort, one of Pilibhit's leading hotels, runs on a 250 HP system we installed, with VRV, ductable units and a heat pump.",
    base: "We have a service team in Pilibhit. Projects are designed from our Bareilly office.",
    systems: [
      { name: "Ductable AC for banquets", path: "/products/ductable-ac", text: "Hidden units that cool a full hall evenly, as at Royal Kingdom Resort." },
      { name: "VRV for hotel rooms", path: "/products/vrv-system", text: "Each guest sets their own room, from one outdoor system." },
      { name: "Heat pumps", path: "/products/heat-pump", text: "Hot water for hotels, hospitals and homes." },
      { name: "Home and shop ACs", path: "/shop", text: "Split, cassette and floor standing ACs, with prices online." },
    ],
    nearby: [],
  },
  {
    slug: "badaun",
    name: "Badaun",
    state: "Uttar Pradesh",
    title: "AC Dealer & HVAC Contractor in Badaun (Budaun), UP",
    description: "AC sales and HVAC projects in Badaun (Budaun), including the 100 HP ductable system at Tika Ram & Sons jewellers. Split, ductable and VRV, with local service.",
    lead: "In Badaun we cooled the Tika Ram & Sons jewellery showroom with a 100 HP high-static ductable system, so no units show on the sales floor.",
    base: "We have a service team in Badaun. Projects are designed from our Bareilly office.",
    systems: [
      { name: "Ductable AC for showrooms", path: "/products/ductable-ac", text: "High-static units push air through long ducts, so only the grilles are visible." },
      { name: "Cassette AC", path: "/products/cassette-ac", text: "Four-way cooling from the ceiling for shops, clinics and offices." },
      { name: "VRV", path: "/products/vrv-system", text: "One system for a whole building, with control in every room." },
      { name: "Home and shop ACs", path: "/shop", text: "Split, cassette and floor standing ACs, with prices online." },
    ],
    nearby: ["Omi Lala Farm House"],
  },
  {
    slug: "haldwani",
    name: "Haldwani",
    state: "Uttarakhand",
    title: "HVAC Contractor in Haldwani | Hotels & Hospitals",
    description: "HVAC contractor for Haldwani: 120 HP at Shri Sai hospital, 108 HP at Clarks Inn, and 770 HP at Jim Corbett Marriott, Ramnagar. VRV, AHU and hot water.",
    lead: "We have air-conditioned Shri Sai hospital and the Clarks Inn hotel in Haldwani, and the Jim Corbett Marriott Resort at Ramnagar.",
    base: "Project design and site visits are handled from our Bareilly office.",
    systems: [
      { name: "VRV for hotels", path: "/products/vrv-system", text: "Quiet cooling with control in every room. The Marriott at Ramnagar uses VRV with AHU and TFA units." },
      { name: "Hot water for hotels", path: "/products/heat-pump", text: "Heat pumps for guest rooms, kitchens and laundries." },
      { name: "AHU and fresh air", path: "/products/ahu-system", text: "Filtered fresh air for hospitals, restaurants and banquet halls." },
      { name: "Solar water heaters", path: "/products/solar-water-heater", text: "Hot water from the roof, from 100 to 500 litres." },
    ],
    nearby: ["Jim Corbett Marriott Resort & Spa"],
  },
];

export const areaPath = (a: Area) => `/areas/${a.slug}`;

/** A project row, whether it has a full portfolio entry or only a name and size. */
export type AreaProject = MinorProject & Partial<Pick<PortfolioProject, "blurb" | "image" | "meta">>;

const EVERY: AreaProject[] = [...ALL_PROJECTS, ...SECTORS.flatMap((s) => s.more)];

export const areaProjects = (a: Area): AreaProject[] => EVERY.filter((p) => p.city === a.name).sort((x, y) => y.hp - x.hp);

export const areaNearby = (a: Area): AreaProject[] =>
  a.nearby.map((name) => {
    const p = EVERY.find((x) => x.name === name);
    if (!p) throw new Error(`areas.ts: no project called "${name}"`);
    return p;
  });

export const areaFaqs = (a: Area): { q: string; a: string }[] => [
  {
    q: `Do you have a showroom in ${a.name}?`,
    a:
      a.slug === "shahjahanpur"
        ? `Yes, on ${SITE.offices[1].address}. The phone number is ${SITE.offices[1].phone.display}.`
        : `No. Our nearest showrooms are in Bareilly (${SITE.offices[0].address.replace(", Bareilly", "")}) and Shahjahanpur. For a project we come to your site.`,
  },
  {
    q: `Do you deliver ACs to ${a.name}?`,
    a:
      a.state === "Uttar Pradesh"
        ? "Yes. Shop orders ship free anywhere in Uttar Pradesh."
        : `Yes. Free shipping covers Uttar Pradesh only, so ask us for the delivery charge to ${a.name} before you order.`,
  },
  {
    q: `Who do I call for service or an AMC in ${a.name}?`,
    a: `Call our service line on ${SITE.service.display}.`,
  },
];
