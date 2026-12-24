// Godrej brand page content. Models live in godrej-models.ts.
import { GODREJ_MODELS, type GodrejModel } from "@/data/godrej-models";

export { GODREJ_MODELS, type GodrejModel };
export const GODREJ_IMG = "/img/godrej";
export const godrejImage = (name: string) => `${GODREJ_IMG}/${name}.webp`;

export type GodrejKind = "split" | "window" | "cassette" | "tower";
export const GODREJ_KINDS: { id: GodrejKind; label: string }[] = [
  { id: "split", label: "Split" },
  { id: "window", label: "Window" },
  { id: "cassette", label: "Cassette" },
  { id: "tower", label: "Tower" },
];

export interface GodrejGroup { id: string; kind: GodrejKind; name: string; note: string; image?: string }

export const GODREJ_GROUPS: GodrejGroup[] = [
  { id: "y", kind: "split", name: "Y Series", note: "3 star inverter in white with a chrome strip.", image: "hic18y3tgwa" },
  { id: "z", kind: "split", name: "Z Series", note: "3 star inverter. The Anti-Leak version uses Godrej's patented design to stop water dripping indoors.", image: "hic18z3tgwa" },
  { id: "q", kind: "split", name: "Q Series", note: "3 and 5 star inverters, with nano-coated anti-viral filtration on the 2 ton.", image: "hic18q3thwa" },
  { id: "n", kind: "split", name: "N Series", note: "3 star inverter. Ask us for a photo and the full specifications." },
  { id: "j", kind: "split", name: "J Series", note: "Mostly 5 star inverters. The 19J5 has an ISEER of 5.8, the highest here.", image: "hic18j5tgwa" },
  { id: "vogue", kind: "split", name: "Eon Vogue", note: "Wood and marble finish panels on a 1.5 ton inverter.", image: "hic18v3tgwatkiot4" },
  { id: "art", kind: "split", name: "Art Studio", note: "Ivy and wave patterns in beige or blue.", image: "hic18a3tgpail4" },
  { id: "magnus", kind: "split", name: "Eon Magnus", note: "Full-width panel with a side display, in four colours. App and voice control.", image: "hic19m3tgkmaiot4" },
  { id: "regalis", kind: "split", name: "Eon Regalis", note: "Smooth white panel. Comfort Flow models spread the air so it does not blow straight at you.", image: "hic18x3tgga" },
  { id: "turbo", kind: "split", name: "Turbo Cool", note: "In-between sizes: 1.2 and 1.7 ton, for rooms that a 1 or 1.5 ton just misses.", image: "hic20j5tgwatc4" },
  { id: "large", kind: "split", name: "K and B Series", note: "2.5 and 3 ton wall splits for halls and shops.", image: "hic30k3tgra4" },
  { id: "hot-cold", kind: "split", name: "Hot and Cold", note: "Cools up to 52 °C outside and heats down to −7 °C.", image: "sih18itc3wwssplit" },
  { id: "fixed", kind: "split", name: "Fixed speed", note: "R and K Series without an inverter.", image: "hfc18r2thwa" },
  { id: "classic", kind: "split", name: "Other 3 star inverters", note: "Models still shown on Godrej's website. Ask us about stock.", image: "sic18ttc3gwc" },
  { id: "window", kind: "window", name: "Window ACs", note: "1.5 ton. The T Series blows air from the top.", image: "wic18t5tswa4" },
  { id: "cas-oneway", kind: "cassette", name: "1-way cassette, inverter", note: "A slim 17 cm body, for a narrow false ceiling.", image: "cic24gtc31zp" },
  { id: "cas-inv", kind: "cassette", name: "4-way cassette, inverter", note: "Sends air in all directions from the middle of the ceiling.", image: "cic36d3tgwa4" },
  { id: "cas-fixed", kind: "cassette", name: "4-way cassette, fixed speed", note: "The same ceiling unit without an inverter.", image: "cfc24m2tgwa4" },
  { id: "tower", kind: "tower", name: "Tower ACs, inverter", note: "Stands on the floor, 185 cm tall. No wall or ceiling mounting for the indoor unit.", image: "tic36m3tgga4" },
];
export const kindOfGroup = (id: string) => GODREJ_GROUPS.find((g) => g.id === id)!.kind;
export const modelsOf = (kind: GodrejKind) => GODREJ_MODELS.filter((m) => kindOfGroup(m.group) === kind);
export const GODREJ_PRICED = GODREJ_MODELS.filter((m) => m.price);
export const lowestPrice = (kind?: GodrejKind) =>
  Math.min(...GODREJ_PRICED.filter((m) => !kind || kindOfGroup(m.group) === kind).map((m) => m.price!));
export const godrejGroup = (m: GodrejModel) => GODREJ_GROUPS.find((g) => g.id === m.group)!;
export const isFixedSpeed = (m: GodrejModel) => /^(HFC|CFC|WFC)/.test(m.model);
const NOUN: Record<GodrejKind, string> = { split: "split AC", window: "window AC", cassette: "cassette AC", tower: "tower AC" };
export const godrejName = (m: GodrejModel) =>
  `Godrej ${m.model} ${m.ton} ton ${m.star} star ${isFixedSpeed(m) ? "fixed speed" : "inverter"} ${NOUN[kindOfGroup(m.group)]}`;
export const godrejById = (id: string) => GODREJ_MODELS.find((m) => m.id === id)!;

/** Front panels for the picker. `swatch` is a CSS background that suggests the finish. */
export const GODREJ_FRONTS: { id: string; label: string; series: string; sizes: string; swatch: string }[] = [
  { id: "hic18v3tgwatkiot4", label: "Teak", series: "Eon Vogue", sizes: "1.5 ton", swatch: "#a4511f" },
  { id: "hic18v3tgwamgiot4", label: "Mahogany", series: "Eon Vogue", sizes: "1.5 ton", swatch: "#4a241b" },
  { id: "hic18v3tgwacyiot4", label: "Cypress", series: "Eon Vogue", sizes: "1.5 ton", swatch: "#dfa65b" },
  { id: "hic18v3tgwamwiot4", label: "Marble white", series: "Eon Vogue", sizes: "1.5 ton", swatch: "linear-gradient(135deg,#f3f3f3,#c9cbce 45%,#f0f0f0)" },
  { id: "sic18vtc3wzqmbbiot", label: "Marble beige", series: "Eon Vogue", sizes: "1.5 ton", swatch: "linear-gradient(135deg,#eadfce,#c08a66 48%,#e6d9c6 54%)" },
  { id: "hic19m3tgkmaiot4", label: "Onyx black mirror", series: "Eon Magnus", sizes: "1.6 ton", swatch: "#121212" },
  { id: "hic19m3tggaiot4", label: "Champagne gold", series: "Eon Magnus", sizes: "1.6 ton", swatch: "#a3946f" },
  { id: "hic19m3tgsaiot4", label: "Silver", series: "Eon Magnus", sizes: "1.6 ton", swatch: "#a2a3a5" },
  { id: "hic18a3tgpaig4", label: "Ivy beige", series: "Art Studio", sizes: "1 and 1.5 ton", swatch: "linear-gradient(135deg,#a8893a 0 40%,#f1f1f0 40%)" },
  { id: "hic18a3tgpail4", label: "Ivy blue", series: "Art Studio", sizes: "1 and 1.5 ton", swatch: "linear-gradient(135deg,#2e7c9c 0 40%,#f1f1f0 40%)" },
  { id: "hic18a3tgpawg4", label: "Wave beige", series: "Art Studio", sizes: "1 and 1.5 ton", swatch: "linear-gradient(160deg,#f1f1f0 50%,#d3c096 50% 72%,#f1f1f0 72%)" },
  { id: "hic18a3tgpawliot4", label: "Wave blue", series: "Art Studio", sizes: "1 and 1.5 ton", swatch: "linear-gradient(160deg,#f1f1f0 50%,#9cc3d6 50% 72%,#f1f1f0 72%)" },
];

/** 1.5 ton splits on both Godrej's website and our price list, for the running-cost comparison. */
export const GODREJ_COMPARE = ["hfc18r2thwa", "hic18y3tgwa", "hic18q3thwa", "hic18j5tgwa"].map(godrejById);
/** Hours a year used on the BEE label */
export const BEE_HOURS = 1600;

export const GODREJ_FEATURES: { name: string; text: string; where: string }[] = [
  { name: "5-in-1 convertible", text: "Run the inverter at five levels, from 40% to 110% of its capacity, to match the room and the bill.", where: "Inverter models" },
  { name: "i-Sense", text: "A sensor in the remote reads the temperature where you sit, and the AC cools to that.", where: "Most inverter splits" },
  { name: "Cools at 52 °C", text: "Inverter splits are rated to work up to 52 °C outside. Window and fixed-speed models are rated to 48 °C.", where: "Inverter splits" },
  { name: "App and voice control", text: "Models with IOT in the name connect to Godrej's app.", where: "IOT models" },
  { name: "Anti-Leak", text: "Godrej's patented design stops water dripping from the indoor unit.", where: "Z Series, GA AL" },
  { name: "Error codes on display", text: "The AC shows a code when something is wrong. Send it to us and we know what to bring.", where: "Most models" },
];

export const GODREJ_FAQS: { q: string; a: string }[] = [
  { q: "What do the prices include?", a: "Our price is for the AC with GST included. Installation is separate. Message us the model you want and we confirm that it is in stock." },
  { q: "Why do some models have no price?", a: "They are on Godrej's website but not on our current price list. Ask and we check the price and availability with Godrej." },
  { q: "How do I read a Godrej model number?", a: "In HIC 18J5TG WA IOT4, HIC is a split inverter (HFC is fixed speed), 18 means about 1.5 ton, J is the series, 5 is the star rating and IOT means app control. 12 is about 1 ton and 24 is about 2 ton." },
  { q: "Is the 5-year comprehensive warranty free?", a: "Yes, on home split ACs bought by individual and retail customers. You must register on Godrej's website within 30 days, through a Godrej-authorised service provider's installation. Godrej can withdraw the offer, so we confirm it when you buy." },
  { q: "Does the free warranty cover an office or hotel?", a: "Godrej limits the free 5-year comprehensive warranty on splits to individual and retail customers. For a business purchase, ask us for the terms in writing before you order." },
];
