// Daikin wall split range for /brands/daikin. Models live in daikin-split-models.ts.
import { DAIKIN_SPLITS, type DaikinSplit } from "./daikin-split-models";

export { DAIKIN_SPLITS, type DaikinSplit };
export const DK_IMG = "/img/daikin";

export interface DaikinSplitGroup { id: string; name: string; note: string; image?: string }

export const DAIKIN_SPLIT_GROUPS: DaikinSplitGroup[] = [
  { id: "ftkf", name: "FTKF, highest efficiency", note: "ISEER up to 6.75 and an air throw of 20 to 25 m. PM 1.0 filter.", image: "ftkf" },
  { id: "jtkj", name: "JTKJ, Waizu", note: "Streamer discharge breaks down odours, and a motion sensor saves power in an empty room. App and voice control.", image: "jtkj" },
  { id: "ftkr", name: "FTKR, Wi-Fi 5 star", note: "App, Alexa and Google Home control. PM 2.5 filter.", image: "ftkr" },
  { id: "ftkm", name: "FTKM, premium 5 star", note: "3D airflow, PM 2.5 filter and a display that shows power use.", image: "ftkm" },
  { id: "ftku", name: "FTKU, standard 5 star", note: "The lowest-priced 5 star FT series. PM 2.5 filter and power-use display.", image: "ftku" },
  { id: "ftkp", name: "FTKP, 4 star", note: "4 star inverter. Ask us for a photo and the full specifications." },
  { id: "ftxf", name: "FTXF, hot and cold 4 star", note: "Heats in winter too. Daikin rates it to work from −15 °C to 54 °C outside.", image: "ftxf" },
  { id: "ftht", name: "FTHT, hot and cold 3 star", note: "Heats in winter too. Daikin rates it to work from −10 °C to 54 °C outside.", image: "ftht" },
  { id: "ftkn", name: "FTKN, Wi-Fi 3 star", note: "App, Alexa and Google Home control, with a PM 1.0 filter.", image: "ftkn" },
  { id: "ftkl", name: "FTKL, premium 3 star", note: "3D airflow and PM 2.5 filter. The widest choice of sizes, up to 2.5 ton.", image: "ftkl" },
  { id: "ftkc", name: "FTKC, standard 3 star", note: "The lowest-priced inverters in the FT range, with a power-use display.", image: "ftkc" },
  { id: "ftq", name: "FTQ, FTB and FTA, fixed speed", note: "No inverter, so a lower price and a higher electricity bill. The photo shows the FTQ.", image: "ftq" },
  { id: "builder", name: "Builder series", note: "Daikin's G series for builders and projects. Ask us for photos and specifications." },
];

export const isFixedSpeed = (m: DaikinSplit) => /^(FT|GT)[QBA]/.test(m.model);
export const isHeatPump = (m: DaikinSplit) => /^(FTXF|FTHT|GTHT)/.test(m.model);
export const daikinSplitName = (m: DaikinSplit) =>
  `Daikin ${m.model} ${m.ton} ton ${m.star} star ${isFixedSpeed(m) ? "fixed speed" : "inverter"} ${isHeatPump(m) ? "hot and cold " : ""}split AC`;
export const daikinSplitGroup = (m: DaikinSplit) => DAIKIN_SPLIT_GROUPS.find((g) => g.id === m.group)!;
/** Series photo. FTB and FTA share the FTQ group, but not its photo. */
export const daikinSplitImage = (m: DaikinSplit) => (/^FT[BA]/.test(m.model) ? undefined : daikinSplitGroup(m).image);

export const DAIKIN_SPLITS_PRICED = DAIKIN_SPLITS.filter((m) => m.price);
/** Lowest price outside the builder series. */
export const DAIKIN_SPLIT_LOWEST = Math.min(...DAIKIN_SPLITS_PRICED.filter((m) => m.group !== "builder").map((m) => m.price!));
export const DAIKIN_SPLIT_KW = DAIKIN_SPLITS.flatMap((m) => (m.watts ? [m.watts / 1000] : []));

export const DAIKIN_SIZES: { id: string; label: string; has: (ton: number) => boolean }[] = [
  { id: "1", label: "Up to 1 ton", has: (t) => t <= 1 },
  { id: "1.5", label: "1.2 to 1.5 ton", has: (t) => t > 1 && t <= 1.5 },
  { id: "1.8", label: "1.8 ton", has: (t) => t === 1.8 },
  { id: "2", label: "2 ton and above", has: (t) => t >= 2 },
];

/** Hours a year behind the units figure on the BEE label. */
export const BEE_HOURS = 1600;
/** Priced models with a rated units figure, for the cost-to-own chart. */
export const DAIKIN_COST_SIZES = [1, 1.5, 1.8];
export const daikinCostModels = (ton: number) => DAIKIN_SPLITS_PRICED.filter((m) => m.ton === ton && m.units);

export const daikinSpecs = (m: DaikinSplit): [string, string][] => {
  const out: [string, string | undefined][] = [
    ["Outdoor unit", m.odu],
    ["Rated cooling", m.watts && `${m.watts.toLocaleString("en-IN")} W (${(m.watts / 3517).toFixed(2)} TR)`],
    ["ISEER", m.iseer && String(m.iseer)],
    ["Units a year", m.units && m.units.toLocaleString("en-IN")],
    ["Indoor sound", m.quiet && `${m.quiet} to ${m.loud} dB`],
    ["Air throw", m.throw && `${m.throw} m`],
    ["Airflow", m.airflow && `${m.airflow} m³/min`],
    ["Cools up to", m.maxC && `${m.maxC} °C outside`],
    ["Compressor", m.compressor],
    ["Refrigerant", m.watts && "R-32"],
    ["Current", m.amps && `${m.amps} A`],
    ["MCB", m.mcb && `${m.mcb} A`],
    ["Voltage range", m.volts && `${m.volts} V`],
    ["Indoor unit, H x W x D", m.idu && `${m.idu} mm, ${m.iduKg} kg`],
    ["Outdoor unit, H x W x D", m.oduDim && `${m.oduDim} mm, ${m.oduKg} kg`],
    ["Longest pipe / height", m.pipe && `${m.pipe.replace("/", " / ")} m`],
  ].map(([k, v]) => [k as string, v ? String(v) : undefined]);
  return out.filter((x): x is [string, string] => !!x[1]);
};
