// The Daikin range for /brands/daikin. Every capacity and price is derived from the data behind
// the product pages (Daikin price list w.e.f. 1 October 2026 and Daikin catalogues), so this page
// cannot drift from them. Wall splits come from daikin-split.ts at our price, GST included. The other list prices are MRP before GST.
import { CAS_IMG, CAS_LOWEST_SET_MRP, CAS_MAX_TR, CAS_MIN_TR } from "./cassette";
import { CHILLER_IMG, CHILLER_SERIES, seriesRange } from "./chillers";
import { DUCT_FAMILIES, DUCT_IMG, DUCT_MODELS, KW_PER_TR, PRICE_LIST_DATE, familyOf, lowestMrp } from "./ductable";
import { FS_IMG, TOWERS, towerSetMrp } from "./floor-standing";
import { INDOOR_MODEL_COUNT, VRV_IMG, VRV_SYSTEMS } from "./vrv";
import { UHA_MODELS } from "./heat-pump";
import { DAIKIN_SPLIT_KW, DAIKIN_SPLIT_LOWEST, DK_IMG } from "./daikin-split";
import { projectsUsing } from "./projects";

export { PRICE_LIST_DATE };

export interface DaikinSystem {
  id: string;
  name: string;
  /** Where it fits, in a few words. */
  use: string;
  tr: [number, number];
  image: string;
  href: string;
  /** Lowest set MRP before GST. */
  from?: number;
  /** Our lowest price, GST included. */
  ourFrom?: number;
}

const ducts = DUCT_MODELS.filter((m) => familyOf(m).brand === "Daikin");
const towers = TOWERS.filter((t) => t.brand === "Daikin");
const chillers = CHILLER_SERIES.filter((s) => s.brand === "Daikin").map(seriesRange).filter((r) => r !== null);
const min = (a: (number | undefined)[]) => Math.min(...a.filter((n): n is number => !!n));
const round1 = (n: number) => Math.round(n * 10) / 10;
const vrvKw = VRV_SYSTEMS.map((s) => s.coolingKw);

export const DAIKIN_VRV_HP: [number, number] = [VRV_SYSTEMS[0].hp, VRV_SYSTEMS[VRV_SYSTEMS.length - 1].hp];

export const DAIKIN_SYSTEMS: DaikinSystem[] = [
  { id: "split", name: "Wall split", use: "One room at home or a small office", tr: [round1(Math.min(...DAIKIN_SPLIT_KW) / KW_PER_TR), round1(Math.max(...DAIKIN_SPLIT_KW) / KW_PER_TR)], image: `${DK_IMG}/jtkj.webp`, href: "/brands/daikin#splits", ourFrom: DAIKIN_SPLIT_LOWEST },
  { id: "cassette", name: "Cassette", use: "Offices, clinics and shops with a false ceiling", tr: [CAS_MIN_TR, CAS_MAX_TR], image: `${CAS_IMG}/round-flow.webp`, href: "/products/cassette-ac", from: CAS_LOWEST_SET_MRP },
  { id: "ductable", name: "Ductable", use: "Halls, showrooms and villas with hidden ducts", tr: [min(ducts.map((m) => m.tr)), Math.max(...ducts.map((m) => m.tr))], image: `${DUCT_IMG}/fdmf.webp`, href: "/products/ductable-ac", from: min(ducts.map(lowestMrp)) },
  { id: "tower", name: "Floor standing", use: "Lobbies and banquets with no ceiling space", tr: [min(towers.map((t) => t.tr)), Math.max(...towers.map((t) => t.tr))], image: `${FS_IMG}/daikin-fvfs.webp`, href: "/products/floor-standing-ac", from: min(towers.map(towerSetMrp)) },
  { id: "vrv", name: "VRV", use: "Hotels, hospitals and offices, room by room", tr: [round1(Math.min(...vrvKw) / KW_PER_TR), Math.round(Math.max(...vrvKw) / KW_PER_TR)], image: `${VRV_IMG}/odu-1240.webp`, href: "/products/vrv-system" },
  { id: "chiller", name: "Chiller", use: "Campuses, malls and factories", tr: [min(chillers.map((c) => c.min ?? undefined)), Math.max(...chillers.map((c) => c.max))], image: `${CHILLER_IMG}/daikin-screw-range.webp`, href: "/products/chiller-system" },
];

export const DAIKIN_DUCT_FAMILIES = DUCT_FAMILIES.filter((f) => f.brand === "Daikin").length;
export const DAIKIN_INDOOR = INDOOR_MODEL_COUNT;

export const coversTr = (s: DaikinSystem, tr: number) => tr >= s.tr[0] * 0.98 && tr <= s.tr[1] * 1.02; // 2% covers slider rounding

/** Building presets for the chart. Loads are our planning examples, not a design. */
export const DAIKIN_PLACES = [
  { label: "Bedroom", tr: 1.5 },
  { label: "Shop", tr: 4 },
  { label: "Showroom", tr: 10 },
  { label: "Hotel floor", tr: 30 },
  { label: "Hospital", tr: 150 },
];

export const DAIKIN_BEYOND = [
  { name: "Fresh air (HRV)", text: "Brings in outdoor air and recovers most of the cooling from the stale air going out.", image: "/img/ventilation/vam.webp", href: "/products/ventilation-hrv" },
  { name: "Air handling units", text: "Filtered, conditioned air for operation theatres, halls and clean areas.", image: "/img/ahu/daikin-ahu.webp", href: "/products/ahu-system" },
  { name: "Hot water heat pumps", text: `UHA units from ${UHA_MODELS[0].kw} to ${UHA_MODELS[UHA_MODELS.length - 1].kw} kW for hotels, hostels and hospitals.`, image: "/img/heat-pump/daikin-uha.webp", href: "/products/heat-pump" },
  { name: "Cold rooms", text: "Condensing units and air coolers for chilled and frozen storage.", image: "/img/cold-room/cu-single.webp", href: "/products/cold-room" },
];

export const DAIKIN_PROJECTS = projectsUsing(/vrv/i, 6);

export const DAIKIN_FAQS = [
  {
    q: "What is a Daikin Solution Plaza?",
    a: "It is Daikin's name for an authorised partner that sells, installs and services the full range, from wall splits to VRV and chillers. Khandelwal Distributors is a Daikin Solution Plaza in Bareilly.",
  },
  {
    q: "Do the prices include GST?",
    a: `Wall split prices and shop prices include GST. The cassette, ductable and floor standing prices on this page are Daikin's MRP for a set from the list of ${PRICE_LIST_DATE}, and 18% GST is added to them.`,
  },
  {
    q: "What warranty do Daikin wall splits carry?",
    a: "For 2026 inverter splits, Daikin's store lists 1 year on the product, 5 years on the PCB and 10 years on the compressor. Fixed-speed FTQ splits have 1 year on the product and 5 years on the compressor.",
  },
  {
    q: "Do Daikin splits need a stabilizer?",
    a: "Daikin rates its 2026 inverter splits for 130 to 285 V and the fixed-speed FTQ for 160 to 264 V. If your supply goes outside that range, add a stabilizer. We can check the voltage during the site visit.",
  },
  {
    q: "VRV or several split ACs: which is better?",
    a: "For a few rooms, splits cost less to buy. Once a building needs many rooms cooled, VRV puts them on a small number of outdoor units, allows long pipe runs and lets each room set its own temperature. We compare both on your drawings before quoting.",
  },
  {
    q: "Which areas do you cover?",
    a: "Bareilly and West Uttar Pradesh, including Shahjahanpur, Pilibhit, Badaun, Rampur and Moradabad, and nearby Uttarakhand towns such as Rudrapur and Haldwani.",
  },
];
