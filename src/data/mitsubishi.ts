// Mitsubishi Heavy Industries (MHI) air conditioners for /brands/mitsubishi-heavy.
//
// Prices: IAPL Group customer price lists. MRP there already INCLUDES 18% GST.
//   - SRK new series and DXK series hi-wall: w.e.f. 9 October 2026
//   - Thailand series hi-wall: w.e.f. 7 October 2026
//   - Commercial (cassette, ductable, ceiling suspended): w.e.f. 18 September 2026
// Our price is 12% below MRP (user, 2026-12-24).
//
// Specs: SRK Hybrid/Hyper master catalogue 2026, Hyper Inverter folder (Feb 2025), One Way
// Cassette catalogue 2025. Models on a price list but in no catalogue carry no specs. Star
// ratings: the 2026 lists and catalogue for the new series; the 2025 folders print the 2025
// label, so those are marked `starYear: 2025`.
// VRF: KXZ2 / KXZ2 Plus catalogue 2026 (26KX02E). It prints no prices.

export const MHI_IMG = "/img/mitsubishi";
export const MHI_DISCOUNT = 0.12;
/** Standard hi-wall installation on the MHI lists ("extra at actual @Rs.2500"). */
export const MHI_INSTALL = 2500;
export const MHI_WIRED_REMOTE = 7200;

export type MhiKind = "wall" | "cassette" | "ductable" | "suspended";

export interface MhiSpec {
  star?: number;
  starYear?: 2025 | 2026;
  iseer?: number;
  /** Rated cooling, W. */
  watts?: number;
  /** Room area range printed in the catalogue, m². */
  area?: [number, number];
  /** "Long reach airflow up to", m. */
  reach?: number;
  /** Indoor airflow, m³/h. */
  airflow?: number;
  /** Quietest printed indoor sound level, dB. */
  quiet?: number;
  /** Indoor unit H × W × D, mm. */
  indoor?: string;
  outdoor?: string;
}

export interface MhiModel extends MhiSpec {
  id: string;
  group: string;
  model: string;
  odu?: string;
  ton: number;
  range?: string;
  mrp: number;
  refrigerant: "R32" | "R410A";
  phase: 1 | 3;
  image: string;
  wifi?: boolean;
  soon?: boolean;
  /** Existing /product/ page. */
  slug?: string;
}

export interface MhiGroup {
  id: string;
  kind: MhiKind;
  name: string;
  note: string;
  inverter: boolean;
  heat?: boolean;
  image: string;
  /** Price list date. */
  list: string;
}

const L_NEW = "9 October 2026";
const L_THAI = "7 October 2026";
const L_COM = "18 September 2026";
const img = (f: string) => `${MHI_IMG}/${f}.webp`;

export const MHI_GROUPS: MhiGroup[] = [
  { id: "srk-inverter", kind: "wall", name: "SRK Hyper Inverter, 2026 series", note: "Cooling only. Runs on 145 to 285 V.", inverter: true, image: img("srk-yamda"), list: L_NEW },
  { id: "srk-fixed", kind: "wall", name: "SRK Hybrid, 2026 series", note: "Fixed speed, cooling only. Rated to 52 °C outdoors.", inverter: false, image: img("srk-capda"), list: L_NEW },
  { id: "dxk-inverter", kind: "wall", name: "DXK Jetta Hyper Inverter", note: "Cooling only.", inverter: true, image: img("srk-yamda"), list: L_NEW },
  { id: "dxk-fixed", kind: "wall", name: "DXK Jetta Hybrid", note: "Fixed speed, cooling only.", inverter: false, image: img("srk-capda"), list: L_NEW },
  { id: "thai-inverter", kind: "wall", name: "Thailand series Hyper Inverter", note: "Made in Thailand, cooling only.", inverter: true, image: img("srk24-yym"), list: L_THAI },
  { id: "thai-fixed", kind: "wall", name: "Thailand series Hybrid Heavy Duty", note: "Fixed speed, cooling only.", inverter: false, image: img("srk-yvs"), list: L_THAI },
  { id: "thai-heat", kind: "wall", name: "Hyper Inverter, cooling and heating", note: "On the list as coming soon.", inverter: true, heat: true, image: img("srk-ya"), list: L_THAI },
  { id: "cas-oneway", kind: "cassette", name: "1-way cassette, Hyper Inverter", note: "Cooling and heating. The body is 220 mm high.", inverter: true, heat: true, image: img("fdts"), list: L_COM },
  { id: "cas-inverter", kind: "cassette", name: "4-way cassette, Hyper Inverter", note: "Cooling only, single phase up to 4 ton.", inverter: true, image: img("fdt"), list: L_COM },
  { id: "cas-fixed", kind: "cassette", name: "4-way cassette, Hybrid", note: "Fixed speed, cooling only.", inverter: false, image: img("fdt"), list: L_COM },
  { id: "duct-inverter", kind: "ductable", name: "Ductable, Hyper Inverter", note: "Low to middle static, with a built-in drain pump.", inverter: true, image: img("fdu"), list: L_COM },
  { id: "duct-fixed", kind: "ductable", name: "Ductable, Hybrid", note: "Fixed speed, with a built-in drain pump. The filter is extra.", inverter: false, image: img("fdum"), list: L_COM },
  { id: "sus-inverter", kind: "suspended", name: "Ceiling suspended, Hyper Inverter", note: "Cooling only, single phase.", inverter: true, image: img("fde"), list: L_COM },
  { id: "sus-fixed", kind: "suspended", name: "Ceiling suspended, Hybrid", note: "Fixed speed, cooling only.", inverter: false, image: img("fde"), list: L_COM },
];

type Extra = Partial<Omit<MhiModel, "id" | "group" | "model" | "ton" | "mrp">>;
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const m = (group: string, model: string, ton: number, mrp: number, extra: Extra = {}): MhiModel => ({
  id: slugify(model),
  group,
  model,
  ton,
  mrp,
  refrigerant: "R32",
  phase: 1,
  image: MHI_GROUPS.find((g) => g.id === group)!.image,
  ...extra,
});
const R410 = { refrigerant: "R410A" } as const;
const THREE = { refrigerant: "R410A", phase: 3 } as const;

export const MHI_MODELS: MhiModel[] = [
  // ── SRK 2026 Hyper Inverter ──
  m("srk-inverter", "SRK13YAMDA-W", 1, 48000, { odu: "SRC13YAMDA-W", range: "0.25–1.12", star: 3, starYear: 2026, iseer: 4.5, watts: 3450, area: [11, 15], reach: 14, airflow: 780, quiet: 34, indoor: "295 × 800 × 230", image: img("srk13-yamda") }),
  m("srk-inverter", "SRK18YAMDA-W", 1.5, 60500, { odu: "SRC18YAMDA-W", range: "0.30–1.7", star: 3, starYear: 2026, iseer: 4.5, watts: 5150, area: [15.97, 20.9], reach: 16, airflow: 1080, quiet: 35, indoor: "295 × 1000 × 230" }),
  // The spec page prints 27.88–37.17 m² for this model and the coverage table "up to 27.17": the lower figure is used.
  m("srk-inverter", "SRK21YAMDA-W", 1.75, 64500, { odu: "SRC21YAMDA-W", range: "0.35–1.95", star: 3, starYear: 2026, iseer: 4.43, watts: 6100, area: [20.9, 27.17], reach: 16, airflow: 1080, quiet: 36, indoor: "295 × 1000 × 230" }),
  m("srk-inverter", "SRK27YAMDA-W", 2.25, 90000, { odu: "SRC27YAMDA-W", range: "0.40–2.51", star: 3, starYear: 2026, iseer: 4.55, watts: 7900, area: [27.87, 41.8], reach: 19, airflow: 1250, quiet: 45, indoor: "330 × 1100 × 250", image: img("srk27-yamda") }),
  // ── SRK 2026 Hybrid (fixed speed) ──
  m("srk-fixed", "SRK15CAPDA-W", 1.2, 52000, { odu: "SRC15CAPDA-W", star: 2, starYear: 2026, iseer: 3.9, watts: 4050, area: [12.54, 17.18], reach: 16, airflow: 1100, quiet: 35, indoor: "295 × 1000 × 230" }),
  m("srk-fixed", "SRK18CAPDA-W", 1.5, 59500, { odu: "SRC18CAPDA-W", star: 2, starYear: 2026, iseer: 3.9, watts: 5100, area: [15.97, 20.9], reach: 16, airflow: 1100, quiet: 39, indoor: "295 × 1000 × 230" }),
  m("srk-fixed", "SRK20CAPDA-W", 1.6, 62500, { odu: "SRC20CAPDA-W", star: 2, starYear: 2026, iseer: 3.9, watts: 5400, area: [17, 23], reach: 19, airflow: 1350, quiet: 40, indoor: "330 × 1100 × 250" }),
  m("srk-fixed", "SRK25CAPDA-W", 2.15, 83000, { odu: "SRC25CAPDA-W", star: 2, starYear: 2026, iseer: 3.88, watts: 7200, area: [23, 37.5], reach: 19, airflow: 1350, quiet: 48, indoor: "330 × 1100 × 250" }),
  // ── DXK ──
  m("dxk-inverter", "DXK13YAMDA-W", 1, 48000, { range: "0.25–1.12", star: 3, starYear: 2026, image: img("srk13-yamda") }),
  m("dxk-inverter", "DXK18YAMDA-W", 1.5, 60500, { range: "0.30–1.7", star: 3, starYear: 2026 }),
  m("dxk-inverter", "DXK21YAMDA-W", 1.75, 64500, { range: "0.35–1.95", star: 3, starYear: 2026 }),
  m("dxk-inverter", "DXK27YAMDA-W", 2.25, 90000, { range: "0.40–2.51", star: 3, starYear: 2026, image: img("srk27-yamda") }),
  m("dxk-fixed", "DXK15CAPDA-W", 1.2, 52000, { star: 2, starYear: 2026 }),
  m("dxk-fixed", "DXK18CAPDA-W", 1.5, 59500, { star: 2, starYear: 2026 }),
  m("dxk-fixed", "DXK20CAPDA-W", 1.6, 62500, { star: 2, starYear: 2026 }),
  m("dxk-fixed", "DXK25CAPDA-W", 2.15, 83000, { star: 2, starYear: 2026 }),
  // ── Thailand Hyper Inverter ──
  m("thai-inverter", "SRK13YXP-W6", 1, 48500, { odu: "SRC13YXP-W6", range: "0.23–1.05", star: 3, starYear: 2025, iseer: 4.2, watts: 3640, area: [10, 13.95], reach: 5, airflow: 700, quiet: 22, indoor: "262 × 769 × 230", image: img("srk-yxp") }),
  m("thai-inverter", "SRK13YYM-W6", 1, 52000, { odu: "SRC13YYM-W6", range: "0.25–1.05", star: 3, starYear: 2025, iseer: 4.39, watts: 3525, area: [10, 15.8], reach: 4, airflow: 760, quiet: 20, indoor: "294 × 798 × 210", image: img("srk13-yym") }),
  m("thai-inverter", "SRK13YXS-W6", 1.1, 57200, { odu: "SRC13YXS-W6", range: "0.25–1.25", star: 5, starYear: 2025, iseer: 5.1, watts: 3810, area: [12, 15.79], reach: 5.18, airflow: 850, quiet: 19, indoor: "290 × 870 × 230", image: img("srk-yxs") }),
  m("thai-inverter", "SRK18YXP-W6", 1.5, 63300, { range: "0.37–1.51" }),
  m("thai-inverter", "SRK18YYM-W6", 1.6, 70800, { range: "0.37–1.68" }),
  m("thai-inverter", "SRK18YYS-W6", 1.6, 74000, { range: "0.37–1.62", wifi: true, image: img("srk-ya") }),
  m("thai-inverter", "SRK18YXS2-W6", 1.65, 74000, { range: "0.48–1.96", image: img("srk-yvs") }),
  m("thai-inverter", "SRK20YYM-W6", 1.8, 80800, { odu: "SRC20YYM-W6", range: "0.37–1.90", star: 5, starYear: 2025, iseer: 5.14, watts: 6480, area: [18.58, 26], reach: 15, airflow: 1350, quiet: 21, indoor: "294 × 998 × 230" }),
  m("thai-inverter", "SRK24YYM-W6", 2.1, 99900, { odu: "SRC24YYM-W6", range: "0.37–2.20", star: 4, starYear: 2025, iseer: 4.67, watts: 7455, area: [26, 30.2], reach: 15.25, airflow: 1300, quiet: 21, indoor: "294 × 998 × 230" }),
  m("thai-inverter", "SRK24YVS-W6", 2.2, 112000, { odu: "SRC24YVS-W6", range: "0.65–2.36", star: 5, starYear: 2025, iseer: 5.41, watts: 7700, area: [27.8, 41.8], reach: 18.28, airflow: 1450, quiet: 24, indoor: "339 × 1197 × 262", image: img("srk-yvs") }),
  m("thai-inverter", "SRK24YYS-W6", 2.2, 124000, { odu: "SRC24YYS-W6", range: "0.25–2.44", star: 5, starYear: 2025, iseer: 5.55, watts: 7600, area: [27.8, 41.8], reach: 17, airflow: 1368, quiet: 23, indoor: "339 × 1197 × 262", wifi: true, image: img("srk-ya") }),
  m("thai-inverter", "SRK100YA-W6", 3, 147000, { odu: "FDC100YNA-W6", range: "0.56–3.12", star: 4, starYear: 2025, iseer: 4.85, watts: 10414, area: [41.8, 55.74], reach: 20, airflow: 1600, quiet: 27, indoor: "339 × 1197 × 262", image: img("srk-ya") }),
  // ── Thailand fixed speed ──
  m("thai-fixed", "SRK13CRS-S6", 1.1, 53500, { ...R410, slug: "mitsubishi-heavy-1-1-ton-3-star-heavy-duty-srk13crs-s6" }),
  m("thai-fixed", "SRK15CXS-W6", 1.3, 56600, { slug: "mitsubishi-heavy-1-3-ton-split-ac-srk-15cxs-w6" }),
  m("thai-fixed", "SRK20CXS-W6", 1.6, 69000),
  m("thai-fixed", "SRK20CSS-S6/A", 1.6, 72000, { ...R410, slug: "mitsubishi-heavy-1-6-ton-eco-smart-hybrid-srk20css-s6a" }),
  m("thai-fixed", "SRK24CW-S6", 1.95, 81000, { ...R410, slug: "mitsubishi-heavy-1-95-ton-eco-smart-heavy-duty-srk24cw-s6" }),
  m("thai-fixed", "SRK25CWX-S6", 1.95, 86900, R410),
  m("thai-fixed", "SRK25CSS-S6/A", 2.2, 93500, { ...R410, slug: "mitsubishi-heavy-2-2-ton-3-star-non-inverter-split-ac" }),
  // ── Cooling and heating, coming soon (the list does not name the refrigerant; the shop row for 71ZR says R-32) ──
  m("thai-heat", "SRK50ZS-S6", 1.5, 95000, { soon: true }),
  m("thai-heat", "SRK71ZR", 2.1, 115900, { soon: true, slug: "mitsubishi-heavy-2-1-ton-5-star-heating-cooling-inverter-split-ac" }),
  m("thai-heat", "SRK100ZR", 3.1, 149000, { soon: true }),
  // ── Cassettes ──
  m("cas-oneway", "FDTS50GA-W6", 1.5, 155000, { odu: "FDC50GNA-W6", range: "0.3–1.6", star: 4, starYear: 2025, iseer: 4.83, watts: 5000, area: [13.94, 18.58], reach: 5, airflow: 1050, quiet: 34, indoor: "220 × 1150 × 565" }),
  m("cas-oneway", "FDTS71GA-W6", 2, 170000, { odu: "FDC71GNA-W6", range: "0.4–2.1", star: 3, starYear: 2025, iseer: 4.22, watts: 7100, area: [18.58, 25.54], reach: 6, airflow: 1225, quiet: 34, indoor: "220 × 1150 × 565" }),
  m("cas-inverter", "FDT71YA-W6", 2.1, 150000, { odu: "FDC71YNA-W6", range: "0.37–2.2" }),
  m("cas-inverter", "FDT100YA-W6", 3, 180000, { odu: "FDC100YNA-W6", range: "0.56–3.3" }),
  m("cas-inverter", "FDT125YA-W6", 3.55, 195000, { odu: "FDC125YNA-W6", range: "0.88–3.64" }),
  m("cas-inverter", "FDT140YA-W6", 4, 218000, { odu: "FDC140YNA-W6", range: "0.90–4.12" }),
  m("cas-fixed", "FDT50CNV-S6", 1.5, 99900, { ...R410, odu: "FDC50CNV-S6" }),
  m("cas-fixed", "FDT71CNV-S6", 2.1, 125000, { ...R410, odu: "FDC71CNV-S6" }),
  m("cas-fixed", "FDT100CSV-S6", 3, 174000, { ...THREE, odu: "FDC100CSV-S6" }),
  m("cas-fixed", "FDT125CSV-S6", 3.7, 187000, { ...THREE, odu: "FDC125CSV-S6" }),
  m("cas-fixed", "FDT140CSV-S6", 4.12, 199900, { ...THREE, odu: "FDC140CSV-S6" }),
  // ── Ductable (the list prints no phase for the fixed-speed ductables; it follows the shared outdoor unit) ──
  m("duct-inverter", "FDU100YA-W6", 3, 197400, { odu: "FDC100YNA-W6", range: "0.56–3.3" }),
  m("duct-fixed", "FDUM50CNV-S6", 1.5, 95000, { ...R410, odu: "FDC50CNV-S6" }),
  m("duct-fixed", "FDUM71CNV-S6", 2, 116000, { ...R410, odu: "FDC71CNV-S6" }),
  m("duct-fixed", "FDUM100CSV-S6", 3, 174000, { ...THREE, odu: "FDC100CSV-S6" }),
  m("duct-fixed", "FDUM125CSV-S6", 3.7, 186000, { ...THREE, odu: "FDC125CSV-S6" }),
  m("duct-fixed", "FDUM140CSV-S6", 4.12, 205000, { ...THREE, odu: "FDC140CSV-S6" }),
  // ── Ceiling suspended ──
  m("sus-inverter", "FDE100YA-W6", 3, 170700, { odu: "FDC100YNA-W6", range: "0.56–3.26" }),
  m("sus-fixed", "FDE71CNVX6-S6", 2, 119000, { ...R410, odu: "FDC71CNVX-S6" }),
  m("sus-fixed", "FDE125CSV-S6", 3.55, 180000, { ...THREE, odu: "FDC125CSV-S6" }),
];

export const MHI_KINDS: { id: MhiKind; label: string }[] = [
  { id: "wall", label: "Wall split" },
  { id: "cassette", label: "Cassette" },
  { id: "ductable", label: "Ductable" },
  { id: "suspended", label: "Ceiling suspended" },
];

export const mhiGroup = (x: MhiModel) => MHI_GROUPS.find((g) => g.id === x.group)!;
/** Our price: MRP less 12%, GST included. */
export const mhiPrice = (x: Pick<MhiModel, "mrp">) => Math.round(x.mrp * (1 - MHI_DISCOUNT));
export const mhiName = (x: MhiModel) => {
  const g = mhiGroup(x);
  const kind = { wall: "split AC", cassette: "cassette AC", ductable: "ductable AC", suspended: "ceiling suspended AC" }[g.kind];
  return `Mitsubishi Heavy ${x.model} ${x.ton} ton ${g.inverter ? "inverter" : "fixed speed"} ${kind}`;
};
export const MHI_ON_SALE = MHI_MODELS.filter((x) => !x.soon);
export const MHI_LOWEST = Math.min(...MHI_ON_SALE.map(mhiPrice));
export const lowestOf = (kind: MhiKind) => Math.min(...MHI_ON_SALE.filter((x) => mhiGroup(x).kind === kind).map(mhiPrice));

/* ── Room finder: wall splits with a printed coverage range ───────────────── */

export const SQFT = 10.764;
export const MHI_SIZED = MHI_ON_SALE.filter((x) => x.area && mhiGroup(x).kind === "wall");
export const fitsRoom = (sqft: number, tech: "any" | "inverter" | "fixed") => {
  const m2 = sqft / SQFT;
  return MHI_SIZED.filter((x) => {
    const inv = mhiGroup(x).inverter;
    return m2 >= x.area![0] && m2 <= x.area![1] && (tech === "any" || inv === (tech === "inverter"));
  }).sort((a, b) => a.mrp - b.mrp);
};

/* ── KXZ VRF ──────────────────────────────────────────────────────────────── */

export const KXZ = [
  { name: "KXZ2 Plus", image: img("kxz-450"), hp: "10–60 HP", kw: "28–168 kW", text: "Cooling only. Rated to run up to 52 °C outdoors, with up to 80 indoor units on one system." },
  { name: "KXZ2", image: img("kxz-280"), hp: "10–60 HP", kw: "28–168 kW", text: "Heat pump: cools in summer and heats in winter on the same two pipes." },
  { name: "Micro KXZ", image: img("micro-kxz"), hp: "4–6 HP", kw: "11.2–15.5 kW", text: "R32 heat pump for a villa or a small office, with up to 10 indoor units." },
];
export const KXZ_PIPE = [
  { value: "160 m", label: "to the furthest indoor unit" },
  { value: "1,000 m", label: "of piping in one system" },
  { value: "90 m", label: "between outdoor and indoor units" },
];

/* ── Warranty, as printed on the price lists ──────────────────────────────── */

export const MHI_WARRANTY = [
  { type: "Inverter wall split, up to 2.25 ton", unit: 1, compressor: 9, pcb: 4 },
  { type: "Inverter wall split, above 2.25 ton", unit: 1, compressor: 2, pcb: 0 },
  { type: "Fixed-speed wall split", unit: 1, compressor: 4, pcb: 0 },
  { type: "Cassette, ductable, ceiling suspended", unit: 1, compressor: 2, pcb: 0 },
];

const rs = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const MHI_FAQS = [
  {
    q: "Do these prices include GST?",
    a: "Yes. Mitsubishi Heavy's MRP already includes 18% GST, and our price is 12% below that MRP. There is no tax to add.",
  },
  {
    q: "Is Mitsubishi Heavy the same as Mitsubishi Electric?",
    a: "No. They are separate companies that each make air conditioners. We are an authorised channel partner for Mitsubishi Heavy Industries, whose split ACs are sold here under the Heavy Duty name.",
  },
  {
    q: "Do I need a stabilizer?",
    a: "The 2026 SRK Hyper Inverter models are rated to run between 145 and 285 V. The fixed-speed models in that range need 207 to 253 V, so they need a stabilizer wherever the supply drops below that.",
  },
  {
    q: "How long is the compressor warranty?",
    a: "On inverter splits up to 2.25 ton it is 1 year plus 9 extended years. You must register the AC within 15 days of purchase, and from the second year two paid preventive services a year are needed to keep the extended cover. Other models have shorter cover, shown on this page.",
  },
  {
    q: "What does installation cost?",
    a: `The Mitsubishi Heavy list puts standard installation of a wall split at ${rs(MHI_INSTALL)}, separate from the price of the AC. Cassette, ductable and ceiling suspended units are quoted after we see the site.`,
  },
  {
    q: "Which models also heat?",
    a: "The 1-way cassettes FDTS50GA-W6 and FDTS71GA-W6 cool and heat. Three wall splits with heating are on the current list as coming soon. The other split, cassette and ductable models here are cooling only. For a whole building, the KXZ2 VRF is a heat pump.",
  },
];
