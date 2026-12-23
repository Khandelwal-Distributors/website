// LEO pumps for /products/pumps.
//
// Source: "LEO Group general catalogue 2026 V1.0" (~/Downloads/LEO PUMPS.pdf), an image-only PDF.
// Every figure below was read off its product pages (catalogue page numbers in `page`).
// - The catalogue prints no prices, so nothing here is priced and the page quotes on request.
// - Flow is stored in m³/h. The catalogue prints l/min for small pumps and m³/s for the very large
//   ones; those are converted (l/min × 0.06, m³/s × 3600). Head is metres of water.
// - Flow and head are each model's MAXIMUM across its sizes, not a duty point. They are never
//   reached together: pick from the pump curve.
// - The catalogue's Garden Machinery section (tillers, lawnmowers) is not pumps and is left out.
// - Product photos are cropped from the catalogue into public/img/pumps.

export const PUMP_IMG = "/img/pumps";

export type Section = "domestic" | "commercial" | "solar" | "industrial";

export const SECTIONS: { id: Section; label: string; blurb: string }[] = [
  { id: "domestic", label: "Domestic", blurb: "Home water supply, wells and boreholes, drainage, garden and pools." },
  { id: "commercial", label: "Commercial", blurb: "Buildings: booster sets, circulation, end-suction and in-line pumps, sewage and dewatering." },
  { id: "solar", label: "Solar", blurb: "Surface and submersible pumps with solar pump inverters, for sites with no grid supply." },
  { id: "industrial", label: "Industrial", blurb: "Split-case, multistage, flood-control and API 610 process pumps." },
];

export interface Pump {
  id: string;
  /** Model code as printed. */
  name: string;
  /** Pump type as printed. */
  type: string;
  section: Section;
  /** Our grouping inside the section, for the filter chips. */
  kind: string;
  /** Maximum flow, m³/h. */
  flow?: number;
  /** Maximum head, m. */
  head?: number;
  /** Motor power range as printed. */
  power?: string;
  /** Connection or discharge size as printed. */
  size?: string;
  /** Applications, as the catalogue words them. */
  uses: string[];
  features: string[];
  img?: string;
  page: number;
}

const lpm = (n: number) => Math.round(n * 0.06 * 100) / 100;
const m3s = (n: number) => Math.round(n * 3600);

type Spec = Omit<Pump, "id" | "section" | "kind" | "page">;
const sec =
  (section: Section, kind: string) =>
  (page: number, name: string, type: string, rest: Partial<Spec> = {}): Pump => ({
    id: `${section}-${name}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    name,
    type,
    section,
    kind,
    uses: [],
    features: [],
    ...rest,
    page,
  });

/* ── Domestic ─────────────────────────────────────────────────────────────── */

const peri = sec("domestic", "Peripheral");
const jet = sec("domestic", "Jet & self-priming");
const cent = sec("domestic", "Centrifugal");
const multi = sec("domestic", "Multistage");
const subm = sec("domestic", "Submersible & drainage");
const bore = sec("domestic", "Borehole");
const pool = sec("domestic", "Pool & fountain");
const engine = sec("domestic", "Engine-driven");
const boost = sec("domestic", "Booster");

export const DOMESTIC: Pump[] = [
  peri(1, "SP(m)", "Peripheral Pump", { flow: lpm(33.4), head: 40, power: "0.37 kW (0.5 HP)", size: '1"', uses: ["Small living water supply", "Automatic sprinklers, small AC systems"], features: ["Copper winding", "Brass impeller", "IPX8"] }),
  peri(1, "AQm", "Peripheral Pump", { flow: lpm(45), head: 75, power: "0.37–0.75 kW (0.5–1 HP)", size: '1"', uses: ["Small living water supply", "Automatic sprinklers, small AC systems"], features: ["Copper winding", "Brass impeller", "AISI 304 shaft", "IPX4"], img: "aqm" }),
  peri(1, "AP(m)", "Peripheral Pump", { flow: lpm(90), head: 125, power: "0.3–2.2 kW (0.4–3 HP)", size: '¾"–1¼"', uses: ["Small living water supply", "Automatic sprinklers, small AC systems"], features: ["Copper winding", "Brass impeller", "AISI 304 shaft", "IPX4"], img: "ap-m" }),
  jet(2, "LKSm-A / LKSm", "Self-priming Peripheral Pump", { flow: lpm(70), head: 60, power: "0.125–1.1 kW (0.17–1.5 HP)", size: '1"–1½"', uses: ["Small living water supply", "Automatic sprinklers, small AC systems"], features: ["Copper winding", "Brass impeller", "Cast iron connector", "IPX4"], img: "lksm" }),
  jet(1, "APSm", "Self-priming Peripheral Pump", { flow: lpm(70), head: 65, power: "0.37–1.1 kW (0.5–1.5 HP)", size: '1"–1¼"', uses: ["Small living water supply", "Automatic sprinklers, small AC systems"], features: ["Brass impeller", "Anti-block impeller system", "Cast iron connector", "IPX4"] }),
  jet(2, "APSm-AT", "Self-priming Peripheral Pump", { flow: lpm(45), head: 50, power: "0.25–0.75 kW (0.33–1 HP)", size: '1"', uses: ["Small living water supply", "Automatic sprinklers, small AC systems"], features: ["2-second delayed start", "Detects no water at the inlet", "Anti-blocking protection", "Operation status display"] }),
  jet(2, "AJm-S", "Stainless Steel Jet Pump", { flow: lpm(60), head: 48, power: "0.3–0.9 kW (0.4–1.2 HP)", size: '1"', uses: ["Lifting water from a well", "Garden sprinkling, pressure boosting"], features: ["Stainless steel body and impeller", "Copper winding", "IPX4"], img: "ajm-s" }),
  jet(2, "AJm-P", "Jet Pump", { flow: lpm(60), head: 48, power: "0.3–0.9 kW (0.4–1.2 HP)", size: '1"', uses: ["Lifting water from a well", "Garden sprinkling, pressure boosting"], features: ["Plastic body", "Stainless steel impeller", "Copper winding", "IPX4"] }),
  jet(3, "AJm", "Jet Pump", { flow: lpm(140), head: 85, power: "0.3–2.2 kW (0.4–3 HP)", size: '1"–1½"', uses: ["Lifting water from a well", "Garden sprinkling, pressure boosting"], features: ["Stainless steel impeller", "Copper winding", "IPX4"] }),
  jet(3, "AJDm", "Jet Pump for Deep Wells", { flow: lpm(34), head: 75, power: "0.55–1.1 kW (0.75–1.5 HP)", size: '1"–1¼"', uses: ["Lifting water from a well", "Garden sprinkling, pressure boosting"], features: ["Suction up to 40 m", "Stainless steel impeller", "IPX4"] }),
  jet(8, "EKJ", "Garden Jet Pump", { flow: 4.8, head: 48, power: "600–1200 W", uses: ["Water supply and drainage in the garden", "Pressure boosting"], features: ["Built-in thermal protector", "IPX4"], img: "ekj" }),
  cent(3, "AC(m) / AC(m)-C", "Centrifugal Pump", { flow: lpm(900), head: 56.5, power: "0.25–7.5 kW (0.3–10 HP)", size: '1"–4"', uses: ["Industrial and urban water supply", "Pressure boosting, fire fighting", "Heating, ventilation and air conditioning circulation"], features: ["Copper winding", "AISI 304 shaft", "IPX4"], img: "ac-m-c" }),
  cent(4, "AC(m)-BF / B2 / B3 / B4", "Centrifugal Pump", { flow: lpm(1600), head: 23.9, power: "0.8–4 kW (0.8–5.5 HP)", size: '2"–4"', uses: ["Industrial and urban water supply", "Heating, ventilation and air conditioning circulation"], features: ["Built-in thermal protector", "AISI 304 shaft", "IPX4"], img: "ac-m-bf" }),
  cent(4, "XG(m)", "Centrifugal Pump", { flow: lpm(245), head: 17.5, power: "0.6–0.75 kW (0.8–1 HP)", size: '1½"', uses: ["Industrial and urban water supply", "Cold and hot water circulation and boosting"], features: ["Copper winding", "AISI 304 shaft", "IPX4"], img: "xgm" }),
  cent(5, "XHS(m)", "Self-priming Centrifugal Pump", { flow: lpm(1660), head: 33, power: "1.1–7.5 kW (1.5–10 HP)", size: '2"–3"', uses: ["Pumping from lake, river and well", "Industrial use and agricultural irrigation"], features: ["Copper winding", "Open cast iron impeller", "IPX4"] }),
  multi(3, "2ACm / 3ACm / 4ACm", "Multistage Centrifugal Pump", { flow: lpm(250), head: 82, power: "0.45–4 kW (0.6–5.5 HP)", size: '1"–1½"', uses: ["Industrial and urban water supply", "Pressure boosting for high buildings", "Air conditioning, circulation of cold and hot water"], features: ["Copper winding", "AISI 304 shaft", "IPX4"], img: "2acm" }),
  multi(4, "2ACm-S … 5ACm-S", "Stainless Steel Multistage Centrifugal Pump", { flow: lpm(100), head: 55, power: "0.37–0.9 kW (0.5–1.25 HP)", size: '1"', uses: ["Industrial and urban water supply", "Domestic supply, high-rise buildings"], features: ["Stainless steel", "Copper winding", "IPX4"] }),
  multi(4, "3ACSm / 4ACSm / 5ACSm", "Self-priming Multistage Centrifugal Pump", { flow: lpm(100), head: 55, power: "0.6–0.9 kW (0.8–1.25 HP)", size: '1"', uses: ["Industrial and urban water supply", "Domestic supply, high-rise buildings"], features: ["Self-priming", "Copper winding", "IPX4"], img: "3acsm" }),
  multi(5, "2XCm-C … 5XC(m)-C", "Stainless Steel Multistage Centrifugal Pump", { flow: lpm(84), head: 56.5, power: "0.37–0.9 kW (0.5–1.2 HP)", size: '1"', uses: ["Industrial and urban water supply", "Domestic supply, high-rise buildings"], features: ["Stainless steel", "Copper winding", "IPX4"], img: "2xc" }),
  pool(6, "XKP", "Swimming Pool Pump", { flow: 30, head: 19.9, power: "250–2200 W (0.33–3 HP)", size: "40–63 mm, 1½\"", uses: ["Pool water circulation with filter function"], features: ["Built-in terminal protector", "Engineering plastic body", "IPX5"] }),
  pool(6, "XKP07BP", "Intelligent Variable Frequency Swimming Pool Pump", { flow: lpm(717), head: 24, power: "750–2200 W (1–3 HP)", size: '60.3–75 mm, 2"', uses: ["Pool water circulation with filter function"], features: ["Variable frequency", "Engineering plastic body", "IPX5"] }),
  pool(5, "LSPA", "Swimming Pool Pump", { flow: lpm(430), head: 12, power: "600–1300 W (0.8–1.7 HP)", size: "32 mm, 50 mm", uses: ["Hydromassage, swimming pool, fish farming", "Bath and pool water supply"], features: ["Engineering plastic body", "Air switch", "S1 duty", "IPX5"] }),
  pool(8, "XKF", "Fountain Pump", { flow: lpm(62.5), head: 3.7, power: "15–110 W input", size: "13–19 mm", uses: ["Fountains and waterfalls", "Aeration"], features: ["5 fountain heads", "10 m cable"] }),
  boost(5, "MAC", "Intelligent pump", { flow: 4.8, head: 40, power: "max 550 W", size: 'G1"', uses: ["Water supply and pressure boosting", "Garden watering, agriculture"], features: ["Permanent magnet motor", "Protective functions", "Low noise"], img: "mac" }),
  subm(6, "USC / AEFV", "Submersible Sewage Pump", { flow: 22.5, head: 11.5, power: "0.25–0.56 kW", size: '1.5"', uses: ["Lifting and draining basement water", "Dirty water transfer"], features: ["AISI 304 shaft", "IP68"], img: "usc" }),
  subm(6, "WC", "Domestic Lifting Station", { flow: lpm(100), head: 8.5, power: "600 W", uses: ["Wastewater from toilets, basins, washing machines", "Basements and private dwellings"], features: ["Maintenance-free", "Carbon filter", "Low-voltage protection"], img: "wc" }),
  subm(7, "QDX-(L)", "Submersible Pump", { flow: lpm(1250), head: 33.5, power: "0.25–2.2 kW (0.3–3 HP)", uses: ["Urban well water pumping", "Field and garden irrigation", "Drainage"], features: ["Float switch auto start/stop", "Copper winding", "IP68"], img: "qdx" }),
  subm(7, "LSW", "Stainless Steel Submersible Sewage Pump", { flow: lpm(575), head: 23, power: "0.18–2.2 kW (0.25–3 HP)", size: '1¼"–2"', uses: ["Buildings, hospitals, residential quarters", "Wastewater, rainwater and sewage with solids"], features: ["Float switch auto start/stop", "AISI 304 shaft", "IPX8"], img: "lsw" }),
  subm(7, "AKS", "Garden Submersible Pump", { flow: 13.6, head: 7.4, power: "250–750 W", size: '1.25"–1.5"', uses: ["Clean or dirty water", "Basement drainage, ponds"], features: ["Built-in thermal protector", "IPX8"] }),
  subm(7, "LKS", "Garden Submersible Pump", { flow: 7, head: 52, power: "900–1300 W", size: '1"', uses: ["Traditional wells, water deposits, collection tanks", "Small-scale irrigation"], features: ["Built-in thermal protector", "IPX8"] }),
  subm(8, "LKS-SE", "Garden Submersible Pump", { flow: 6, head: 45, power: "900–1100 W", size: '1"', uses: ["Clean water transfer", "Small water supply systems"], features: ["Integrated electronics", "Automatic start/stop", "Dry-running protection", "IPX8"] }),
  bore(8, "4DWP", "Submersible Borehole Pump", { flow: lpm(45), head: 110, power: "0.75–1.5 kW (1–2 HP)", uses: ["Lifting water from wells or reservoirs", "Garden use and irrigation"], features: ["Min. well 4\"", "Max. immersion 50 m", "Rewindable motor"] }),
  bore(9, "5DW", "Submersible Borehole Pump", { flow: lpm(183), head: 99, power: "0.55–1.5 kW (0.75–2 HP)", uses: ["Lifting water from wells or reservoirs", "Garden use and irrigation"], features: ["Min. well 5\"", "Max. immersion 20 m", "IP68"] }),
  bore(9, "LDW", "Submersible Borehole Pump", { flow: 6, head: 55, power: "1.1 kW", uses: ["Transferring water from a deep well", "Domestic supply, irrigation"], features: ["Automatic ON/OFF", "Dry-running protection", "Max. immersion 19 m"] }),
  bore(10, '4"/6" XRS', "Submersible Borehole Pump", { flow: lpm(1300), head: 561, power: "0.37–30 kW (0.5–40 HP)", uses: ["Water supply from wells or reservoirs", "Agricultural irrigation"], features: ["Min. well 4\"", "Max. immersion 80 m"], img: "xrs" }),
  bore(10, '3"/4"/6" QJ', "High Efficiency Intelligent Borehole Pump", { flow: lpm(2583), head: 704, power: "0.37–18.5 kW (0.5–25 HP)", uses: ["Water supply from wells or reservoirs", "Agricultural irrigation"], features: ["Min. well 3\"", "Max. immersion 150 m", "Intelligent control box available"], img: "qj" }),
  bore(9, "4LST", "Submersible Borehole Pump", { flow: lpm(400), head: 367, uses: ["Wells and reservoirs", "Domestic, industrial and garden use"], features: ["Sand resistant, up to 0.1 % solids", "Min. well 4\"", "NEMA dimensions"], img: "4lst" }),
  bore(9, '3"/4"/6" XR(P)', "Submersible Borehole Pump", { flow: lpm(1200), head: 450, power: "0.18–30 kW (0.25–40 HP)", uses: ["Water supply from wells or reservoirs", "Agricultural irrigation"], features: ["Min. well 3\"", "Max. immersion 80 m"] }),
  bore(10, '6" LN', "Submersible Borehole Pump", { flow: 80, head: 408, power: "4–37 kW", uses: ["Clean water from wells or reservoirs", "Domestic and industrial use"], features: ["Engineering plastic (Noryl) impeller", "Built-in check valve", "NEMA connection"] }),
  bore(10, '6"/8"/10" LS', "Submersible Borehole Pump", { flow: 270, head: 515, power: "0.55–37 kW", uses: ["Clean water from wells or reservoirs", "Domestic and industrial use"], features: ["AISI 304 wetted parts", "Built-in check valve", "NEMA connection"] }),
  bore(11, '6"/8"/10" LC', "Submersible Borehole Pump", { flow: 378, head: 446, power: "6–250 kW", uses: ["Clean water from wells or reservoirs", "Domestic and industrial use"], features: ["Cast iron wetted parts", "Built-in check valve", "NEMA connection"] }),
  engine(11, "LGP", "Gasoline Engine Pump", { flow: 72, head: 35, power: "1.6–6.5 HP", size: '1"–4"', uses: ["Clean water 0–40 °C", "Factories, mines, municipal facilities"], features: ["High efficiency hydraulic system", "Forged steel crankshaft"], img: "lgp" }),
  engine(12, "LDP", "Diesel Engine Pump", { flow: 60, head: 30, power: "6.5 HP", size: '2"–3"', uses: ["Clean water 0–40 °C", "Factories, mines, municipal facilities"], features: ["Unique mechanical seal", "Low fuel consumption"], img: "ldp" }),
  engine(12, "LGP20i-A", "Gasoline Engine Pump", { flow: 50, head: 50, power: "6.5 HP", size: '2"–3"', uses: ["Clean water and similar liquids", "Fire fighting"], features: ["Cast iron body with e-coating"] }),
  engine(11, "LGP-H", "Gasoline Engine Pump", { flow: 30, head: 80, power: "6.5 HP", size: '2"×1.5"', uses: ["Longer distance and greater height water transfer", "Fire fighting, field irrigation"], features: ["Forged steel crankshaft"] }),
  engine(11, "LGP-T", "Gasoline Engine Pump", { flow: 75, head: 25, power: "5 HP, 9 HP", size: '2", 3"', uses: ["Sewage water transfer", "Factories, mines, municipal facilities"], features: ["Aluminium alloy body", "Honda engine"] }),
  engine(12, "LGP-W", "Gasoline Engine Pump", { flow: 60, head: 30, power: "6.5 HP", size: '3"', uses: ["Field irrigation and drainage", "Water with foreign objects, civil sites"], features: ["Aluminium alloy body"] }),
];

/* ── Commercial ───────────────────────────────────────────────────────────── */

const cmulti = sec("commercial", "Multistage");
const cset = sec("commercial", "Booster sets");
const cend = sec("commercial", "End-suction & in-line");
const ccirc = sec("commercial", "Circulation");
const csew = sec("commercial", "Sewage & dewatering");

export const COMMERCIAL: Pump[] = [
  cmulti(14, "ECH / ECHS", "Stainless Steel Horizontal Multistage Pump", { flow: lpm(517), head: 55, power: "0.37–4 kW (0.5–5.5 HP)", size: "DN 25–50", uses: ["Household water supply, pipeline pressurization", "Central air conditioning and heating circulation"], features: ["Copper winding", "IP55"], img: "ech" }),
  cmulti(14, "EDH", "Stainless Steel Horizontal Multistage Pump", { flow: lpm(517), head: 63, power: "0.37–4 kW (0.5–5.5 HP)", size: "DN 25–50", uses: ["Household water supply, pipeline pressurization", "Central air conditioning and heating circulation"], features: ["Copper winding", "IP55"], img: "edh" }),
  cmulti(13, "EMH", "Stainless Steel Horizontal Multistage Pump", { flow: 40, head: 96, power: "0.25–7.5 kW (0.33–10 HP)", uses: ["Household water supply, pipeline pressurization", "Central air conditioning and heating circulation"], features: ["AISI 304 shaft", "IP55"] }),
  cmulti(13, "EMHm-SE", "Stainless Steel Horizontal Multistage Pump", { flow: 6.5, head: 57.5, power: "0.25–0.75 kW (0.33–1 HP)", uses: ["Household water supply, pipeline pressurization", "Central air conditioning and heating circulation"], features: ["AISI 304 shaft", "IPX4"] }),
  cmulti(15, "LVS / LVR", "Stainless Steel Vertical Multistage Pump", { flow: 240, head: 323, power: "0.37–110 kW (0.5–150 HP)", size: "DN 25–150", uses: ["High-rise water supply and pressure boosting", "Cooling water circulation, boiler feeding", "Fire fighting systems"], features: ["Liquid −20 to +120 °C", "Max. pressure 33 bar", "IP55"], img: "lvs" }),
  cmulti(15, "WTR / WTS", "Stainless Steel Vertical Multistage Pump", { flow: 28.5, head: 232, power: "0.37–15 kW (0.5–20 HP)", size: 'DN 2"', uses: ["RO systems", "High-rise water supply and pressure boosting", "Cooling water circulation, boiler feeding"], features: ["Easy maintenance", "Space saving"], img: "wtr" }),
  cmulti(15, "EVP", "Stainless Steel Vertical Multistage Pump", { flow: lpm(267), head: 150, power: "0.37–10 kW (0.4–13.6 HP)", size: "DN 25–38", uses: ["Pressure boosting for main pipes and high-rise buildings", "Air conditioning, cooling systems"], features: ["Max. pressure 10 bar", "Cast iron inlet and outlet"], img: "evp" }),
  cset(14, "BP-ECH / BP-EDH / BP-EMH", "Pressure Booster System", { flow: lpm(517), head: 84, power: "0.37–5.5 kW (0.5–7.5 HP)", uses: ["Pressure boosting in domestic and light commercial applications"], features: ["Constant pressure, integrated speed control", "Dry-running protection", "Built-in non-return valve"], img: "bp-ech" }),
  cset(14, "BP-LVR(S)", "Intelligent Variable Frequency Constant Pressure Pump Set", { flow: lpm(240), head: 245, power: "0.37–18.5 kW (0.5–25.16 HP)", uses: ["High-rise building water supply and boosting", "Ultrafiltration and RO systems"], features: ["Frequency conversion", "Antifreeze, water-shortage, leakage protection", "High pressure alarm"], img: "bp-lvr" }),
  cset(19, "BWS", "Pressure Booster System", { flow: 1080, head: 330, size: "DN 25–100", uses: ["Pressure boosting for fire fighting pumps", "Commercial complexes, hotels, industries, airports, metros"], features: [], img: "bws" }),
  cend(13, "ABK", "Stainless Steel Centrifugal Pump", { flow: 66, head: 17.5, power: "0.37–3 kW (0.5–4 HP)", uses: ["Circulation cleaning systems of production lines", "Media containing impurities"], features: ["Stainless steel body", "AISI 304 shaft", "IPX4"] }),
  cend(13, "AMS", "Stainless Steel Centrifugal Pump", { flow: lpm(520), head: 30.4, power: "0.37–2.2 kW (0.4–3 HP)", size: "DN 25–50", uses: ["Clean water transfer", "Water circulation and treatment", "Agricultural irrigation"], features: ["Stainless steel body", "IPX4"] }),
  cend(16, "LEP", "Bare Shaft End Suction Centrifugal Pump", { flow: 1584, head: 152, power: "0.55–200 kW (0.7–272 HP)", size: "DN 50–350", uses: ["Water supply, pressure boosting", "Heating systems for commercial buildings", "Fire fighting"], features: ["Max. operating pressure 10 bar", "Cast iron or stainless steel body", "Low noise bearings"], img: "lep" }),
  cend(16, "XST", "Standard Centrifugal Pump", { flow: 210, head: 95, power: "0.75–55 kW (1–75 HP)", size: "DN 32–100", uses: ["Water in air conditioning systems", "Circulation and transfer of water", "Agricultural irrigation"], features: ["Cast iron body", "Overload protection", "IP54"], img: "xst" }),
  cend(16, "XZS", "Standard Centrifugal Pump", { flow: 132, head: 58, power: "1.1–22 kW (1.5–30 HP)", size: "DN 32–65", uses: ["Water supply and irrigation", "Boiler feeding, pure water treatment", "Washing and cleaning"], features: ["IE2 motor", "Closed coupled", "IP55"], img: "xzs" }),
  cend(15, "LPP", "Vertical In-line Pump", { flow: 1200, head: 88, power: "0.37–132 kW (0.5–177 HP)", size: "DN 32–300", uses: ["HVAC: circulation of hot water, boiler mix-flow", "Air conditioning: cooling water circulation", "Fire fighting"], features: ["Max. pressure 10/16 bar", "Dry-running protection with mechanical seal"], img: "lpp" }),
  ccirc(16, "LP(m)", "Circulation Pump", { flow: lpm(533), head: 36, power: "0.125–2.2 kW (0.2–3 HP)", uses: ["Hot water circulation and heating", "Air-conditioning system", "General pressure boosting in household"], features: ["Copper winding", "IP44"], img: "lp-m" }),
  ccirc(17, "LPm", "Booster pump", { flow: lpm(325), head: 30.8, power: "0.125–0.75 kW (0.17–1 HP)", size: '1"–2.5"', uses: ["Hot water boosting for sauna, bathing", "Domestic water supply"], features: ["AISI 304 shaft", "IP44"], img: "lpm" }),
  ccirc(17, "LRP", "Circulation Pump", { flow: lpm(170), head: 12, power: "40–270 W", size: "DN 15–40, G1–G1.5", uses: ["HVAC and hot-water pressure boosting", "Central and district heating circulation", "Domestic hot water circulation"], features: ["Noryl impeller, heat resistant to 150 °C", "Three-speed motor", "Insulation class H"], img: "lrp" }),
  ccirc(17, "LRP-A", "Circulation Pump", { flow: lpm(25), head: 9, power: "123 W", uses: ["Domestic pressure boosting", "Floor heating, solar pumping system"], features: ["Automatic pressure boosting", "Heat resistant to 150 °C", "IP42"], img: "lrp-a" }),
  ccirc(17, "BRP", "Circulation Pump", { flow: 2.8, head: 7, power: "45–120 W", uses: ["Hot and cold water circulation", "Wall-mounted gas boilers, cooling systems"], features: ["Automatic exhaust valve", "Below 45 dB"], img: "brp" }),
  csew(18, "SW-L", "Submersible Sewage Pump", { flow: 83, head: 31.5, power: "0.55–4 kW (0.75–5.5 HP)", uses: ["Building and construction-site drainage", "Domestic and municipal drainage"], features: ["Enclosed, vortex or cutter impeller options", "Detachable cable", "IP68"], img: "sw-l" }),
  csew(18, "WQ", "Submersible Sewage Pump", { flow: 1080, head: 94, power: "0.18–45 kW (0.25–60 HP)", uses: ["Factory, site and commercial wastewater", "Municipal sewage plants and stations"], features: ["Leak-proof detector", "Dual mechanical seal", "Oil jacket", "IP68"], img: "wq" }),
  csew(18, "KBZ", "Submersible Dewatering Pump", { flow: 156, head: 56, power: "1.5–15 kW (2–20 HP)", uses: ["Civil engineering", "Mines, quarries, sewage treatment"], features: ["Max. immersion 25 m", "IP68"] }),
  csew(18, "KBS", "Submersible Slurry Pump", { flow: 192, head: 21.5, power: "4–9 kW (5.5–12 HP)", uses: ["Sludge and liquids with mud or bentonite", "Mines, quarries, coal ore"], features: ["Max. immersion 25 m", "IP68"] }),
  csew(19, "WT", "Sewage Lifting Equipment", { power: "0.25–7.5 kW", uses: ["Basements, toilets, shops, clubs, hotels, hospitals", "Pumped to the main sewage pipe"], features: ["Pump body HT250, SS304 or SS316", "Cabinet PE or SS304"], img: "wt" }),
];

/* ── Solar ────────────────────────────────────────────────────────────────── */

const ssurf = sec("solar", "Surface pumps");
const ssub = sec("solar", "Submersible");
const sinv = sec("solar", "Inverters");

export const SOLAR: Pump[] = [
  ssurf(20, "AP", "Solar Peripheral Pump", { flow: 3, head: 65, power: "210–750 W DC · 750 W hybrid AC/DC", uses: ["Remote areas with no grid supply", "Livestock feeding, domestic water lifting"], features: ["PMSM brushless motor", "Brass impeller", "IP55 PV inverter"], img: "solar-ap" }),
  ssurf(20, "AC", "Solar Centrifugal Pump", { head: 24, power: "550–1500 W DC · 750–2200 W hybrid", uses: ["Remote areas with no grid supply", "Agriculture irrigation"], features: ["Head 24 m DC, 17 m hybrid", "PMSM brushless motor", "Brass impeller"], img: "solar-ac" }),
  ssurf(20, "XKP", "Solar Swimming Pool Pump", { power: "500–1200 W DC · 900–1200 W hybrid", uses: ["Pool water circulation"], features: ["PMSM brushless motor", "Soft start and VFD"] }),
  ssub(20, '3" LDG', "Solar Screw Pump", { flow: 2.2, head: 180, power: "0.08–1.1 kW", uses: ["Clean water from wells or reservoirs", "Off-grid solar irrigation"], features: ["DC only", "PMSM brushless motor"] }),
  ssub(21, '3"/4" LDP', "Solar Submersible Pump", { flow: 20, head: 195, power: "0.2–1.5 kW", uses: ["Clean water from wells or reservoirs", "Off-grid solar irrigation"], features: ["DC only", "POM impeller and diffuser"] }),
  ssub(21, '3"/4"/6" LDS', "Solar Submersible Pump", { flow: 40, head: 203, power: "0.3–1.5 kW", uses: ["Clean water from wells or reservoirs", "Off-grid solar irrigation"], features: ["DC only", "AISI 304 impeller and diffuser"], img: "solar-lds" }),
  ssub(22, '3"/4"/5"/6" LPY', "Solar Submersible Pump", { flow: 45, head: 255, power: "max input 0.75–4 kW", uses: ["Clean water from wells or reservoirs", "Off-grid solar irrigation"], features: ["Hybrid AC/DC", "AISI 304 impeller and diffuser"], img: "solar-lpy" }),
  ssub(21, '3" LNP', "Solar Submersible Pump", { flow: 3.6, head: 106, power: "0.27–0.5 kW", uses: ["Agriculture irrigation, livestock feeding", "Domestic water lifting"], features: ["DC only", "Built-in MPPT inverter", "Oil-filled motor"] }),
  ssub(21, '3"/4" LPY-P', "Solar Submersible Pump", { flow: 22, head: 195, power: "0.75–2.2 kW", uses: ["Clean water from wells or reservoirs", "Off-grid solar irrigation"], features: ["Hybrid AC/DC", "IP55 PV inverter"] }),
  sinv(22, "DSDP", "IP55 DC Solar Pump Inverter", { power: "0.08–1.1 kW", uses: ["Solar pump systems", "Synchronous motor (3-phase)"], features: ["MPPT", "Soft start", "Fault self-diagnosis", "GPRS remote monitor optional"], img: "dsdp" }),
  sinv(22, "DSFP", "IP55 AC/DC Solar Pump Inverter", { power: "0.75–4 kW", uses: ["Solar pump systems", "Synchronous motor (3-phase)"], features: ["Hybrid AC/DC", "MPPT", "GPRS remote monitor optional"] }),
  sinv(22, "SPI", "IP20 Solar Pump Inverter", { power: "1.5–132 kW", uses: ["Solar pump systems", "Asynchronous and synchronous motors, 1- or 3-phase"], features: ["MPPT", "Soft start", "GPRS remote monitor optional"], img: "spi" }),
];

/* ── Industrial ───────────────────────────────────────────────────────────── */

const iw = sec("industrial", "Water supply & cooling");
const ifl = sec("industrial", "Flood & drainage");
const iapi = sec("industrial", "API 610 process");

export const INDUSTRIAL: Pump[] = [
  iw(23, "D / DF", "Multistage Pump", { flow: 864, head: 800, size: "DN 40–300", uses: ["Water drainage"], features: ["Flow 3–864 m³/h", "Head 50–800 m"], img: "ddf" }),
  iw(23, "DS", "Multistage Split Case Pump", { flow: 8000, head: 1600, uses: ["Farmland irrigation", "Flood and storm water drainage"], features: ["Flow 10–8000 m³/h", "Pressure up to 20 MPa", "Liquid −60 to +200 °C"], img: "ds" }),
  iw(23, "NDX", "End Suction Pump", { flow: 1650, head: 135, size: "DN 32–300", uses: ["Tap water intake and supply", "Booster, water supply and drainage", "Circulation cooling water"], features: ["Flow 5–1650 m³/h", "Head 5–135 m"], img: "ndx" }),
  iw(23, "GS", "Split Case Pump", { flow: 46000, head: 155, size: "DN 150–2000", uses: ["Circulation water", "CWP / ACWP / CCWP"], features: ["Flow 9000–46000 m³/h", "Head 17–155 m"], img: "gs" }),
  iw(24, "GSX", "Split Case Pump", { flow: 46000, head: 225, size: "DN 150–2000", uses: ["Tap water intake and supply, booster", "Water supply and drainage", "Circulation cooling water"], features: ["Flow 135–46000 m³/h", "Head 12–225 m"], img: "gsx" }),
  iw(24, "GLN", "Condensate Pump", { flow: 2200, head: 360, uses: ["Condensate water delivery"], features: ["Flow 120–2200 m³/h", "Head 36–360 m", "1480 rpm"], img: "gln" }),
  iw(24, "GLC", "Long Shaft Pump", { flow: 10000, head: 200, size: "DN 150–1000", uses: ["Circulation water intake", "Water supply and drainage", "Circulation cooling water"], features: ["Flow 100–10000 m³/h", "Head 10–200 m"], img: "glc" }),
  ifl(24, "LW", "Volute Flow Pump", { flow: m3s(30), head: 200, size: "inlet 450–3000 mm", uses: ["Circulation in power plants", "Large-scale water conservancy", "Drainage in mine, municipal and farmland"], features: ["Flow 0.53–30 m³/s", "Head 10–200 m"], img: "lw" }),
  ifl(25, "HLBK", "Mixed Flow Pump", { flow: m3s(20), head: 50, size: "DN 150–3500", uses: ["Farmland irrigation, flood and storm water drainage", "CWP / ACWP / CCWP"], features: ["Flow 0.5–20 m³/s", "Head 5–50 m"], img: "hlbk" }),
  ifl(25, "ZLB", "Axial Flow Pump", { flow: 36000, head: 11.5, size: "DN 150–5000", uses: ["Flood drainage", "Farmland irrigation"], features: ["Flow 180–36000 m³/h", "Head 0–11.5 m"], img: "zlb" }),
  ifl(25, "QHD / QZ", "Submersible Pump", { flow: 80000, head: 25, size: "DN 350–2400", uses: ["Farmland irrigation", "Flood and storm water drainage"], features: ["Flow 600–80000 m³/h", "Head 1–25 m"], img: "qhd" }),
  ifl(25, "WQ", "Submersible Pump", { flow: 12000, head: 60, size: "DN 50–900", uses: ["Sewage drainage", "Storm water drainage"], features: ["Flow 20–12000 m³/h", "Head 5–60 m"], img: "wq-ind" }),
  iapi(26, "OH (OH-1/2)", "Single Stage Overhung Pump", { flow: 2400, head: 250, uses: ["Process service to API 610"], features: ["Max. work pressure 10.0 MPa", "Liquid −80 to +450 °C"], img: "oh" }),
  iapi(26, "OH (OH-3)", "Vertical Piping Pump", { flow: 2400, head: 250, uses: ["Process service to API 610"], features: ["Max. work pressure 5 MPa", "Liquid −60 to +250 °C"] }),
  iapi(26, "A (BB1)", "Axial Split Horizontal Centrifugal Pump", { flow: 12000, head: 440, uses: ["Process service to API 610"], features: ["Max. work pressure 15.0 MPa", "Head 300 m single stage, 440 m two stage", "Flow 12000 m³/h single, 3600 two stage", "Liquid −60 to +200 °C"], img: "bb1" }),
  iapi(26, "HR (BB2)", "Radial Split Horizontal Centrifugal Pump", { flow: 4500, head: 250, uses: ["Process service to API 610"], features: ["Max. work pressure 15 MPa", "Liquid −80 to +450 °C"] }),
  iapi(27, "MA (BB3)", "Axial Split Horizontal Centrifugal Pump", { flow: 1400, head: 2000, uses: ["Process service to API 610"], features: ["Max. work pressure 25 MPa", "Liquid −60 to +200 °C"] }),
  iapi(27, "M (BB4)", "Radial Split Horizontal Centrifugal Pump", { flow: 1200, head: 2000, uses: ["Process service to API 610"], features: ["Max. work pressure 25.0 MPa", "Liquid −60 to +250 °C"] }),
  iapi(27, "T (BB5)", "Radial Split Horizontal Centrifugal Pump", { flow: 1400, head: 3600, uses: ["Process service to API 610"], features: ["Max. work pressure 42.0 MPa", "Liquid −80 to +450 °C"] }),
  iapi(28, "TV (VS1/VS6)", "Vertical Suspended Centrifugal Pump", { flow: 1000, head: 1000, uses: ["Process service to API 610"], features: ["Max. work pressure 15 MPa", "Liquid −100 to +250 °C"] }),
  iapi(27, "HT", "Hydraulic Power Recovery Turbine", { flow: 10000, head: 3500, uses: ["Process service to API 610"], features: ["Max. work pressure 35 MPa", "Liquid −80 to +450 °C"] }),
  iapi(27, "HY / HL / HRY (VS4)", "Vertical Centrifugal Pump", { flow: 1000, head: 125, uses: ["Process service to API 610"], features: ["Max. work pressure 2.5 MPa", "Liquid −80 to +500 °C"] }),
  iapi(28, "HLB / HNB (VS5)", "Vertical Centrifugal Pump", { flow: 1200, head: 60, uses: ["Process service to API 610"], features: ["Max. work pressure 2.5 MPa", "Liquid −20 to +200 °C", "Max. immersion 1.5 m"] }),
];

export const PUMPS: Pump[] = [...DOMESTIC, ...COMMERCIAL, ...SOLAR, ...INDUSTRIAL];

/* ── HVAC and building services: the pumps the catalogue itself points at air conditioning ─ */

export interface HvacGroup {
  id: string;
  title: string;
  lead: string;
  ids: string[];
}

export const HVAC_GROUPS: HvacGroup[] = [
  {
    id: "circulation",
    title: "Hot and chilled water circulation",
    lead: "Small in-line circulators for fan-coil and heating loops, up to vertical in-line pumps for plant rooms.",
    ids: ["commercial-lrp", "commercial-lp-m", "commercial-lpp", "commercial-ech-echs", "commercial-edh"],
  },
  {
    id: "plant",
    title: "Chilled, condenser and cooling water",
    lead: "End-suction and split-case pumps, the workhorses between a chiller, its cooling tower and the building.",
    ids: ["commercial-xst", "commercial-lep", "industrial-ndx", "industrial-gs", "industrial-gsx"],
  },
  {
    id: "boost",
    title: "Pressure boosting and fire fighting",
    lead: "Vertical multistage pumps and packaged booster sets for high-rise supply and fire-pump duty.",
    ids: ["commercial-lvs-lvr", "commercial-evp", "commercial-bp-lvr-s", "commercial-bws"],
  },
];

export const pumpById = (id: string) => PUMPS.find((p) => p.id === id);

/* ── Accessories (catalogue pp. 31–32) ────────────────────────────────────── */

export interface Accessory {
  name: string;
  img: string;
  specs: string[];
}

export const ACCESSORIES: Accessory[] = [
  { name: "Fix membrane tank", img: "tank-fix", specs: ["Horizontal, vertical, vertical with foot", "2–150 L", "Max. 16 bar, +99 °C", '1" BSP/NPT'] },
  { name: "Pressure tank", img: "tank", specs: ["Horizontal, vertical, vertical flat", "2–100 L", "Max. 8 bar, 60 °C", 'G½", G1"'] },
  { name: "Automatic pump controller", img: "controller", specs: ["Types PS-04A to PS-04T", "220–240 V / 110–120 V, up to 2.2 kW", "Start pressure 1.2–6.7 bar", "Max. 10 bar"] },
  { name: "Pressure switch", img: "pressure-switch", specs: ["Types PS-02A to PS-02D", "Adjustable 1.0–4.9 bar (15–71 PSI)", 'G¼", G⅜", NPT'] },
  { name: "Float switch", img: "float-switch", specs: ["Types FLO-01B, FLO-01B with balance block", "5(4) A 250 V, 10(8) A 125 V", "5,000 cycles"] },
  { name: "Foot valve", img: "foot-valve", specs: ["Types FVA1 to FVA3", '1"–3"', "Stainless steel mesh", "Also works as a check valve"] },
  { name: "Pressure gauge", img: "gauge", specs: ["40 mm: 0–6 bar", "50 mm: 0–10 or 0–6 bar", 'G¼", M10×1, back or bottom connection'] },
  { name: "Suction hose", img: "hose", specs: ["4 m, 5 m, 7 m", 'Dia. 1"', "Max. liquid temperature 35 °C"] },
  { name: "Water filter", img: "filter", specs: ["Types WF-01B, WF-02B", "1 L and 2 L", '1"×1"', "Max. 5 bar"] },
];

/** Also in the catalogue, not photographed here: flexible hose, 3-way / 5-way connectors, intelligent controller. */

/* ── Catalogue facts (catalogue pp. 2–3) ──────────────────────────────────── */

export const LEO_FACTS = {
  founded: 1995,
  countries: "160+",
  perYear: "6,000,000+",
  bases: 5,
  baseArea: "600,000 m²+",
  standards: ["ISO 9001:2015", "ISO 14001:2015", "ISO 45001:2018", "ISO 50001:2018", "CE", "GS", "UL", "CSA", "ETL"],
};

/* ── Pump finder ──────────────────────────────────────────────────────────── */

export const FLOW_STEPS = [1, 2, 3, 5, 8, 12, 20, 30, 50, 80, 120, 200, 400, 800];
export const HEAD_STEPS = [5, 10, 15, 20, 30, 40, 60, 80, 120, 200, 300];

/** Pumps whose maximum flow and head both reach the duty, tightest fit first. Solar and engine-driven are left out. */
export const findPumps = (flow: number, head: number): Pump[] =>
  PUMPS.filter(
    (p) =>
      p.flow !== undefined &&
      p.head !== undefined &&
      p.section !== "solar" &&
      p.kind !== "Engine-driven" &&
      p.flow >= flow &&
      p.head >= head,
  ).sort((a, b) => (a.flow! / flow) * (a.head! / head) - (b.flow! / flow) * (b.head! / head));

export const PUMP_FAQS: { q: string; a: string }[] = [
  {
    q: "How do I size a circulation pump for a chilled-water loop?",
    a: "Start from the flow. At a 5 °C rise across the chiller, each ton of refrigeration needs about 0.6 m³/h, so a 50 TR loop is near 30 m³/h. The head is the pipe, valve, coil and chiller losses at that flow. Send us both and we match a pump to the curve instead of to the maximum figures in the catalogue.",
  },
  {
    q: "Are the flow and head figures the pump's duty point?",
    a: "No. LEO prints each model's maximum flow and maximum head across all sizes in the family. A pump never delivers both at once. The finder above shows which models can reach your numbers; the duty point comes from the pump curve of the specific size.",
  },
  {
    q: "Which borehole pump fits my well?",
    a: "Two numbers decide it: the well's inside diameter and how deep the water sits. The catalogue gives a minimum well size and maximum immersion for each model, for example the 4DWP needs a 4-inch well and goes to 50 m, the 4-inch XRS goes to 80 m, and the 3-inch QJ goes to 150 m.",
  },
  {
    q: "Do you give prices on the page?",
    a: "No. LEO's catalogue carries no prices, and the final cost depends on the size, the motor and stock. Send us the model code from this page on WhatsApp and we reply with a price.",
  },
  {
    q: "What do IPX4, IP55 and IP68 mean on these pumps?",
    a: "They are ingress ratings. IPX4 is splash-proof, IP55 is dust-protected and withstands water jets, and IP68 allows continuous submersion, which is why submersible and sewage pumps carry it. The catalogue gives the rating for every model.",
  },
  {
    q: "Can I get a pump with a variable-speed drive?",
    a: "Yes, in several forms. The BP-LVR(S) is a constant-pressure set with frequency conversion, the XKP07BP is an inverter pool pump, and the solar range pairs pumps with MPPT inverters up to 132 kW.",
  },
];
