import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Gauge, Minus, Moon, Phone, Plus, Power, Timer, Users, Wind, X, type LucideIcon } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import YouTubeVideos from "@/components/YouTubeVideos";
import ProjectCard from "@/components/projects/ProjectCard";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, Chip, Eyebrow, SectionHeading, kdButton } from "@/components/kd";
import {
  AIR_DENSITY,
  CO2_OUTDOOR_PPM,
  CO2_PER_PERSON_LS,
  INDEX_PER_HP,
  OA_COMMON,
  OA_RULES,
  OA_UNITS,
  SEASONS,
  SPACE_TYPES,
  VAM_MODELS,
  VENTILATION_FAQS,
  VENT_IMG,
  VKM_MODELS,
  VKM_RULES,
  VKM_WINTER,
  enthalpy,
  rhFrom,
  type Season,
  type SpaceType,
  type VamModel,
} from "@/data/ventilation";
import { VENTILATION_META, VENTILATION_PATH, VENTILATION_PROJECTS, buildVentilationJsonLd } from "@/seo/ventilation";
import { ERV_FAMILIES, FRESH_AIR, ervId } from "@/data/astberg-erv";
import { Price, SpecTable } from "@/components/range";
import { VRV_PATH } from "@/seo/vrv";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const fmt = (n: number, digits = 0) => n.toLocaleString("en-IN", { maximumFractionDigits: digits, minimumFractionDigits: digits });
const rng = (r: [number, number]) => (r[0] === r[1] ? `${r[0]}` : `${r[0]}–${r[1]}`);
/** kW to tonnes of refrigeration. */
const tr = (kw: number) => kw / 3.517;

const SKY = [79, 167, 219];
const MID = [222, 228, 236];
const ORANGE = [230, 136, 67];
/** Air colour by temperature within [lo, hi]: sky when cool, pale in between, orange when hot. */
const airColor = (t: number, lo: number, hi: number) => {
  const k = hi === lo ? 0.5 : Math.max(0, Math.min(1, (t - lo) / (hi - lo)));
  const [a, b, f] = k < 0.5 ? [SKY, MID, k * 2] : [MID, ORANGE, (k - 0.5) * 2];
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * f));
  return `rgb(${c.join(" ")})`;
};

/** Heat-exchange result for one ventilator at one season. */
const exchange = (m: VamModel, s: Season) => {
  const i = s.mode === "cooling" ? 0 : 1;
  const et = m.tempEff[i] / 100;
  const eh = m.enthEff[i] / 100;
  const hOa = enthalpy(s.outdoor.t, s.outdoor.rh);
  const hRa = enthalpy(s.room.t, s.room.rh);
  const saT = s.outdoor.t - et * (s.outdoor.t - s.room.t);
  const eaT = s.room.t + et * (s.outdoor.t - s.room.t);
  const saH = hOa - eh * (hOa - hRa);
  const eaH = hRa + eh * (hOa - hRa);
  const massKgS = (AIR_DENSITY * m.airflow) / 3600;
  const loadKw = massKgS * Math.abs(hOa - hRa);
  return {
    sa: { t: saT, rh: rhFrom(saT, saH) },
    ea: { t: eaT, rh: rhFrom(eaT, eaH) },
    loadKw,
    savedKw: loadKw * eh,
    fanKw: m.powerW[1] / 1000,
  };
};

const Stepper = ({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit,
  dark,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  dark?: boolean;
}) => (
  <div>
    <span className={cn("kd-mono text-[11px]", dark ? "text-kd-on-navy-muted" : "text-kd-ink/50")}>{label}</span>
    <div className={cn("mt-1.5 flex items-center justify-between rounded-[10px] border", dark ? "border-white/15 bg-white/5" : "border-kd-ink/15 bg-white")}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - step))}
        className={cn("grid h-10 w-9 flex-none place-items-center", dark ? "text-white/60 hover:text-white" : "text-kd-ink/60 hover:text-kd-ink")}
        aria-label={`Less ${label}`}
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className={cn("whitespace-nowrap font-display text-base font-extrabold tabular-nums sm:text-lg", dark ? "text-white" : "text-kd-ink")}>
        {fmt(value)}
        {unit && <span className={cn("ml-1 text-[12px] font-semibold", dark ? "text-white/50" : "text-kd-ink/50")}>{unit}</span>}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + step))}
        className={cn("grid h-10 w-9 flex-none place-items-center", dark ? "text-white/60 hover:text-white" : "text-kd-ink/60 hover:text-kd-ink")}
        aria-label={`More ${label}`}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  </div>
);

/* ── Hero: the exchanger, live ────────────────────────────────────────────── */

const AirTag = ({ code, label, t, rh, color, className }: { code: string; label: string; t: number; rh: number; color: string; className?: string }) => (
  <div className={className}>
    <p className="kd-mono text-[10px] text-kd-on-navy-muted sm:text-[11px]">
      <span className="font-semibold text-white">{code}</span> · {label}
    </p>
    <p className="font-display text-[clamp(1.5rem,4vw,2.25rem)] font-extrabold leading-none tabular-nums" style={{ color }}>
      {fmt(t, 1)}
      <span className="text-[0.55em]">°C</span>
    </p>
    <p className="kd-mono mt-0.5 text-[11px] text-kd-on-navy">{fmt(rh)}% RH</p>
  </div>
);

const Exchanger = () => {
  const [seasonId, setSeasonId] = useState(SEASONS[0].id);
  const [modelIdx, setModelIdx] = useState(4);
  const season = SEASONS.find((s) => s.id === seasonId) ?? SEASONS[0];
  const m = VAM_MODELS[modelIdx];
  const r = exchange(m, season);
  const oa = season.outdoor;
  const ra = season.room;
  const temps = [oa.t, ra.t, r.sa.t, r.ea.t];
  const col = (t: number) => airColor(t, Math.min(...temps), Math.max(...temps));

  return (
    <BlueprintPanel className="relative p-4 sm:p-6 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div role="tablist" aria-label="Season" className="flex gap-1 rounded-[10px] bg-white/5 p-1">
          {SEASONS.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={s.id === seasonId}
              onClick={() => setSeasonId(s.id)}
              className={cn(
                "rounded-[7px] px-2.5 py-1.5 text-[12px] font-semibold transition-colors sm:px-3 sm:text-[13px]",
                s.id === seasonId ? "bg-white text-kd-ink" : "text-kd-on-navy hover:text-white",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
        <label className="kd-mono flex items-center gap-2 text-[11px] text-kd-on-navy-muted">
          <span className="sr-only sm:not-sr-only">Unit</span>
          <select
            value={modelIdx}
            onChange={(e) => setModelIdx(Number(e.target.value))}
            className="rounded-[7px] border border-white/15 bg-kd-navy px-2 py-1.5 font-mono text-[12px] text-white"
          >
            {VAM_MODELS.map((v, i) => (
              <option key={v.model} value={i}>
                {v.model} · {fmt(v.airflow)} m³/h
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4">
        <AirTag code="EA" label="Exhaust" t={r.ea.t} rh={r.ea.rh} color={col(r.ea.t)} />
        <AirTag code="SA" label="To the room" t={r.sa.t} rh={r.sa.rh} color={col(r.sa.t)} className="text-right" />
      </div>
      <svg viewBox="0 0 400 190" className="my-2 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="vx-fresh" gradientUnits="userSpaceOnUse" x1="30" y1="180" x2="370" y2="10">
            <stop offset="0" stopColor={col(oa.t)} />
            <stop offset="0.4" stopColor={col(oa.t)} />
            <stop offset="0.6" stopColor={col(r.sa.t)} />
            <stop offset="1" stopColor={col(r.sa.t)} />
          </linearGradient>
          <linearGradient id="vx-stale" gradientUnits="userSpaceOnUse" x1="370" y1="180" x2="30" y2="10">
            <stop offset="0" stopColor={col(ra.t)} />
            <stop offset="0.4" stopColor={col(ra.t)} />
            <stop offset="0.6" stopColor={col(r.ea.t)} />
            <stop offset="1" stopColor={col(r.ea.t)} />
          </linearGradient>
          <marker id="vx-head-f" viewBox="0 0 10 10" refX="2" refY="5" markerUnits="userSpaceOnUse" markerWidth="26" markerHeight="26" orient="auto">
            <path d="M0 0 10 5 0 10z" fill={col(r.sa.t)} />
          </marker>
          <marker id="vx-head-s" viewBox="0 0 10 10" refX="2" refY="5" markerUnits="userSpaceOnUse" markerWidth="26" markerHeight="26" orient="auto">
            <path d="M0 0 10 5 0 10z" fill={col(r.ea.t)} />
          </marker>
          <pattern id="vx-fins" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="6" stroke="white" strokeOpacity="0.35" strokeWidth="1.2" />
          </pattern>
        </defs>
        <line x1="200" y1="0" x2="200" y2="190" stroke="white" strokeOpacity="0.18" strokeDasharray="4 5" />
        <text x="192" y="10" textAnchor="end" className="fill-white/50 font-mono text-[9px]">OUTDOORS</text>
        <text x="208" y="10" className="fill-white/50 font-mono text-[9px]">INDOORS</text>
        <path d="M40 176 L338 22" stroke="url(#vx-fresh)" strokeWidth="12" strokeLinecap="round" markerEnd="url(#vx-head-f)" />
        <path d="M360 176 L62 22" stroke="url(#vx-stale)" strokeWidth="12" strokeLinecap="round" markerEnd="url(#vx-head-s)" />
        <g transform="translate(200 99) rotate(45)">
          <rect x="-36" y="-36" width="72" height="72" rx="5" fill="hsl(var(--kd-navy))" stroke="white" strokeOpacity="0.55" strokeWidth="1.5" />
          <rect x="-36" y="-36" width="72" height="72" rx="5" fill="url(#vx-fins)" />
        </g>
        <text x="200" y="168" textAnchor="middle" className="fill-white/60 font-mono text-[9px]">PAPER ELEMENT</text>
      </svg>
      <div className="grid grid-cols-2 gap-4">
        <AirTag code="OA" label="Outdoor air" t={oa.t} rh={oa.rh} color={col(oa.t)} />
        <AirTag code="RA" label="From the room" t={ra.t} rh={ra.rh} color={col(ra.t)} className="text-right" />
      </div>

      <div className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-[12px] bg-white/10">
        <div className="bg-kd-navy p-3 sm:p-4">
          <p className="kd-mono text-[10px] text-kd-on-navy-muted sm:text-[11px]">Fresh-air load</p>
          <p className="font-display text-lg font-extrabold tabular-nums text-white sm:text-2xl">{fmt(r.loadKw, 1)} kW</p>
        </div>
        <div className="bg-kd-navy p-3 sm:p-4">
          <p className="kd-mono text-[10px] text-kd-eyebrow-dark sm:text-[11px]">Recovered</p>
          <p className="font-display text-lg font-extrabold tabular-nums text-kd-green sm:text-2xl">
            {fmt(r.savedKw, 1)} kW
            <span className="ml-1 hidden text-sm font-semibold text-kd-on-navy-muted sm:inline">≈ {fmt(tr(r.savedKw), 1)} TR</span>
          </p>
        </div>
        <div className="bg-kd-navy p-3 sm:p-4">
          <p className="kd-mono text-[10px] text-kd-on-navy-muted sm:text-[11px]">Fan power</p>
          <p className="font-display text-lg font-extrabold tabular-nums text-white sm:text-2xl">{fmt(r.fanKw, 2)} kW</p>
        </div>
      </div>
      <p className="mt-3 text-[12px] leading-snug text-kd-on-navy-muted">
        {season.note} Calculated from the {m.model}'s rated {season.mode} exchange efficiencies ({m.tempEff[season.mode === "cooling" ? 0 : 1]}% temperature,{" "}
        {m.enthEff[season.mode === "cooling" ? 0 : 1]}% enthalpy) at ultra-high speed.
      </p>
    </BlueprintPanel>
  );
};

const Hero = () => (
  <section className="relative overflow-hidden border-b border-kd-ink/10 bg-[radial-gradient(110%_90%_at_90%_0%,hsl(var(--kd-green)/0.12),transparent_60%)]">
    <div className="container mx-auto grid items-center gap-10 px-4 pb-10 pt-8 md:pb-14 md:pt-14 lg:grid-cols-[1fr_1fr] lg:gap-14">
      <div>
        <nav aria-label="Breadcrumb" className="kd-mono mb-5 text-[11px] text-kd-ink/50">
          <Link to="/" className="hover:text-kd-ink">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-kd-ink">Products</Link>
          <span className="mx-2">/</span>
          <span className="text-kd-green">HRV &amp; TFA</span>
        </nav>
        <Eyebrow tone="green">Daikin and Astberg fresh air</Eyebrow>
        <h1 className="kd-display text-[clamp(2.375rem,5.6vw,4.25rem)]">
          Fresh air in.
          <br />
          <span className="text-kd-green">Your cooling stays.</span>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-kd-body md:text-lg">
          Sealed, air-conditioned rooms go stale: CO₂ climbs, people get drowsy, smells linger. Opening a window throws your AC's work outside. A Daikin heat
          reclaim ventilator swaps stale air for fresh through a paper element that hands most of the cooling, and the dryness, to the incoming air.
        </p>
        <p className="mt-3 text-[15px] text-kd-body">
          No VRV, or a single room? See <a href="#astberg" className="font-semibold text-kd-green hover:underline">Astberg ventilators, 28 CFM to 10,000 m³/h</a>.
        </p>
        <div className="mt-7 grid grid-cols-3 gap-2">
          {[
            { href: "#vam", code: "VAM", note: "Heat recovery", range: "250–2,000 m³/h" },
            { href: "#vkm", code: "VKM", note: "Recovery + DX coil", range: "500–950 m³/h" },
            { href: "#tfa", code: "FXMQ-NF", note: "Treated fresh air", range: "1,260–2,340 m³/h" },
          ].map((l) => (
            <a key={l.href} href={l.href} className="group rounded-[12px] border border-kd-ink/10 bg-white p-3 transition-colors hover:border-kd-green sm:p-3.5">
              <span className="flex items-center justify-between font-display text-base font-extrabold text-kd-ink sm:text-lg">
                {l.code}
                <ArrowRight className="hidden h-4 w-4 text-kd-ink/30 transition-colors group-hover:text-kd-green sm:block" aria-hidden="true" />
              </span>
              <span className="block text-[12px] leading-snug text-kd-body sm:text-[13px]">{l.note}</span>
              <span className="kd-mono mt-1 hidden text-[11px] text-kd-green sm:block">{l.range}</span>
            </a>
          ))}
        </div>
      </div>
      <Exchanger />
    </div>
  </section>
);

/* ── Three ways to bring outdoor air in ───────────────────────────────────── */

const Venn = ({ on }: { on: [boolean, boolean, boolean] }) => {
  const circles = [
    { cx: 38, cy: 36, label: "Ventilation", fill: "hsl(var(--kd-green))" },
    { cx: 66, cy: 36, label: "Humidification", fill: "hsl(var(--kd-sky))" },
    { cx: 52, cy: 60, label: "Air processing", fill: "hsl(var(--kd-orange))" },
  ];
  return (
    <svg viewBox="0 0 104 92" className="h-24 w-28" role="img" aria-label={circles.filter((_, i) => on[i]).map((c) => c.label).join(", ")}>
      {circles.map((c, i) => (
        <circle
          key={c.label}
          cx={c.cx}
          cy={c.cy}
          r="24"
          fill={on[i] ? c.fill : "transparent"}
          fillOpacity={on[i] ? 0.35 : 0}
          stroke={on[i] ? c.fill : "hsl(var(--kd-ink))"}
          strokeOpacity={on[i] ? 1 : 0.15}
          strokeWidth="1.5"
          strokeDasharray={on[i] ? undefined : "3 3"}
        />
      ))}
    </svg>
  );
};

const COMPARE: {
  name: string;
  code: string;
  href: string;
  img: string;
  venn: [boolean, boolean, boolean];
  rows: (string | boolean)[];
  best: string;
}[] = [
  {
    name: "Heat reclaim ventilator",
    code: "VAM-HVE",
    href: "#vam",
    img: "vam.webp",
    venn: [true, false, false],
    rows: [false, true, "Supply + exhaust", true, false, false, "250–2,000"],
    best: "Offices, hotel rooms, clinics, restaurants: any AC'd space that needs fresh air. Works with any AC.",
  },
  {
    name: "Ventilator with DX coil",
    code: "VKM-GA(M)",
    href: "#vkm",
    img: "vkm.webp",
    venn: [true, true, true],
    rows: [true, true, "Supply + exhaust", true, true, "GAM models", "500–950"],
    best: "VRV buildings where fresh air must arrive at room temperature, with no cold draught in winter.",
  },
  {
    name: "Outdoor-air processing unit",
    code: "FXMQ-NF",
    href: "#tfa",
    img: "fxmq-oa.webp",
    venn: [false, false, true],
    rows: [true, true, "Supply only", false, true, false, "1,260–2,340"],
    best: "Large fresh-air loads on VRV: lobbies, halls, wards. Cools 100% outdoor air to 18 °C.",
  },
];
const COMPARE_ROWS = [
  "Refrigerant piping to VRV",
  "Wiring / control with VRV",
  "Ventilation",
  "Heat exchange element",
  "After-cool / after-heat",
  "Humidifier",
  "Airflow, m³/h",
];

const Compare = () => (
  <section id="compare" className="py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Choose the right box"
        title="Three ways to bring outdoor air in"
        lead="Daikin builds fresh air into the VRV family three ways. They differ in what they do to the air: recover energy from it, finish it on a DX coil, or fully treat it."
      />
      <div className="grid gap-4 md:grid-cols-3 md:gap-6">
        {COMPARE.map((c) => (
          <article key={c.code} className="flex flex-col rounded-[16px] border border-kd-ink/10 bg-white p-5 md:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="kd-mono text-[11px] text-kd-green">{c.code}</p>
                <h3 className="font-display text-xl font-extrabold text-kd-ink">{c.name}</h3>
              </div>
              <Venn on={c.venn} />
            </div>
            <div className="my-3 flex h-24 items-center justify-center">
              <img src={`${VENT_IMG}/${c.img}`} alt={`Daikin ${c.code}`} loading="lazy" className="max-h-full max-w-[85%] object-contain" />
            </div>
            <dl className="divide-y divide-border border-y border-border text-[14px]">
              {COMPARE_ROWS.map((label, i) => {
                const v = c.rows[i];
                return (
                  <div key={label} className="flex items-center justify-between gap-3 py-2">
                    <dt className="text-kd-body">{label}</dt>
                    <dd className="text-right font-semibold text-kd-ink">
                      {v === true ? (
                        <Check className="ml-auto h-4 w-4 text-kd-green" aria-label="Yes" />
                      ) : v === false ? (
                        <X className="ml-auto h-4 w-4 text-kd-ink/25" aria-label="No" />
                      ) : (
                        v
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
            <p className="mt-4 flex-1 text-[14px] leading-relaxed text-kd-body">{c.best}</p>
            <a href={c.href} className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-kd-green hover:underline">
              Specs <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-kd-body">
        <span className="flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-kd-green/60" /> Ventilation</span>
        <span className="flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-kd-sky/60" /> Humidification</span>
        <span className="flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-kd-orange/60" /> Air processing: outdoor air brought near room temperature</span>
      </div>
    </div>
  </section>
);

/* ── Fresh-air sizer ──────────────────────────────────────────────────────── */

type Target = "ashrae" | "co2";
const CO2_TARGET = 800;

/** Fewest VAM units that cover the airflow; the smallest model at that count. */
const pickVam = (m3h: number) => {
  const largest = VAM_MODELS[VAM_MODELS.length - 1];
  const count = Math.max(1, Math.ceil(m3h / largest.airflow));
  const model = VAM_MODELS.find((v) => v.airflow * count >= m3h) ?? largest;
  return { model, count, total: model.airflow * count };
};

const co2At = (people: number, m3h: number) => CO2_OUTDOOR_PPM + ((people * CO2_PER_PERSON_LS) / (m3h / 3.6)) * 1e6;

const Co2Bar = ({ ppm }: { ppm: number }) => {
  const max = 2000;
  const pos = Math.min(100, ((ppm - 400) / (max - 400)) * 100);
  const marks = [
    { v: 800, label: "800" },
    { v: 1000, label: "1,000" },
    { v: 1400, label: "1,400" },
  ];
  return (
    <div>
      <div className="relative h-3 rounded-full bg-[linear-gradient(90deg,hsl(var(--kd-green)),hsl(48_90%_55%)_45%,hsl(var(--kd-orange))_70%,hsl(var(--kd-red)))]">
        <span
          className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-kd-ink shadow-md transition-[left] duration-300"
          style={{ left: `${pos}%` }}
        />
      </div>
      <div className="kd-mono relative mt-2 h-4 text-[10px] text-kd-ink/50">
        {marks.map((mk) => (
          <span key={mk.v} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${((mk.v - 400) / (max - 400)) * 100}%` }}>
            {mk.label}
          </span>
        ))}
        <span className="absolute left-0">fresh</span>
        <span className="absolute right-0">stuffy</span>
      </div>
    </div>
  );
};

const Sizer = () => {
  const [space, setSpace] = useState<SpaceType>(SPACE_TYPES[0]);
  const [people, setPeople] = useState(SPACE_TYPES[0].people);
  const [area, setArea] = useState(SPACE_TYPES[0].areaM2);
  const [target, setTarget] = useState<Target>("ashrae");

  const choose = (s: SpaceType) => {
    setSpace(s);
    setPeople(s.people);
    setArea(s.areaM2);
  };

  const ashraeLs = space.rp * people + space.ra * area;
  const co2Ls = (people * CO2_PER_PERSON_LS) / ((CO2_TARGET - CO2_OUTDOOR_PPM) / 1e6);
  const needM3h = (target === "ashrae" ? ashraeLs : Math.max(ashraeLs, co2Ls)) * 3.6;
  const pick = pickVam(needM3h);
  const ppm = co2At(people, pick.total);
  const sea = exchange(pick.model, SEASONS[0]);

  return (
    <section id="sizer" className="bg-kd-soft py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Fresh-air sizer"
          title="How much outdoor air does your room need?"
          lead="ASHRAE 62.1 sets a rate per person plus a rate per square metre. Pick the space, set the headcount, and we'll pick the Daikin VAM."
        />
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
          <div className="rounded-[16px] border border-kd-ink/10 bg-white p-5 md:p-7">
            <p className="kd-mono text-[11px] text-kd-ink/50">Space</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {SPACE_TYPES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => choose(s)}
                  aria-pressed={s.id === space.id}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-[13px] font-semibold transition-colors",
                    s.id === space.id ? "border-kd-ink bg-kd-ink text-white" : "border-kd-ink/15 text-kd-ink hover:border-kd-ink/40",
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Stepper label="People" value={people} onChange={setPeople} min={1} max={400} step={people >= 50 ? 5 : 1} />
              <Stepper label="Floor area" value={area} onChange={setArea} min={10} max={3000} step={area >= 200 ? 25 : 5} unit="m²" />
            </div>
            <p className="kd-mono mt-6 text-[11px] text-kd-ink/50">Design to</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(
                [
                  { id: "ashrae", title: "ASHRAE 62.1 minimum", note: `${space.rp} L/s·person + ${space.ra} L/s·m²` },
                  { id: "co2", title: `CO₂ under ${fmt(CO2_TARGET)} ppm`, note: "For meeting rooms and classrooms" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTarget(t.id)}
                  aria-pressed={target === t.id}
                  className={cn(
                    "rounded-[12px] border p-3 text-left transition-colors",
                    target === t.id ? "border-kd-green bg-kd-green/10" : "border-kd-ink/15 hover:border-kd-ink/40",
                  )}
                >
                  <span className="block text-[14px] font-bold text-kd-ink">{t.title}</span>
                  <span className="mt-0.5 block text-[12px] text-kd-body">{t.note}</span>
                </button>
              ))}
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-border pt-5 text-[14px]">
              <div>
                <dt className="text-kd-body">ASHRAE minimum</dt>
                <dd className="font-display text-xl font-extrabold tabular-nums text-kd-ink">{fmt(ashraeLs * 3.6)} m³/h</dd>
              </div>
              <div>
                <dt className="text-kd-body">For {fmt(CO2_TARGET)} ppm</dt>
                <dd className="font-display text-xl font-extrabold tabular-nums text-kd-ink">{fmt(co2Ls * 3.6)} m³/h</dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col rounded-[16px] bg-kd-navy p-5 text-kd-on-navy md:p-7">
            <Eyebrow onDark>Our pick</Eyebrow>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-display text-[clamp(2rem,5vw,3rem)] font-extrabold leading-none text-white">
                  {pick.count > 1 && <span className="text-kd-green">{pick.count} × </span>}
                  {pick.model.model}
                </p>
                <p className="mt-2 text-[15px]">
                  {fmt(pick.total)} m³/h for a need of {fmt(needM3h)} m³/h
                </p>
              </div>
              <img src={`${VENT_IMG}/vam.webp`} alt="" className="h-16 w-auto opacity-90 sm:h-20" />
            </div>

            <div className="mt-7 rounded-[12px] bg-white p-4">
              <p className="mb-3 flex items-baseline justify-between text-[13px] text-kd-body">
                <span>Steady-state CO₂ in the room</span>
                <span className="font-display text-xl font-extrabold tabular-nums text-kd-ink">{fmt(Math.round(ppm / 10) * 10)} ppm</span>
              </p>
              <Co2Bar ppm={ppm} />
            </div>

            <dl className="mt-5 grid grid-cols-3 gap-3 text-[13px]">
              <div>
                <dt className="text-kd-on-navy-muted">Monsoon recovery</dt>
                <dd className="font-display text-lg font-extrabold tabular-nums text-kd-green">{fmt(sea.savedKw * pick.count, 1)} kW</dd>
              </div>
              <div>
                <dt className="text-kd-on-navy-muted">Fan power</dt>
                <dd className="font-display text-lg font-extrabold tabular-nums text-white">{fmt(sea.fanKw * pick.count, 2)} kW</dd>
              </div>
              <div>
                <dt className="text-kd-on-navy-muted">Sound</dt>
                <dd className="font-display text-lg font-extrabold tabular-nums text-white">{rng(pick.model.soundDb)} dBA</dd>
              </div>
            </dl>
            <p className="mt-auto pt-5 text-[12px] leading-snug text-kd-on-navy-muted">
              CO₂ assumes {fmt(CO2_PER_PERSON_LS * 1000, 1)} mL/s exhaled per seated adult and {CO2_OUTDOOR_PPM} ppm outdoors. A survey checks ceiling space, duct
              runs and where the fresh-air and exhaust grilles can go.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── VAM range ────────────────────────────────────────────────────────────── */

const EffBar = ({ label, value }: { label: string; value: number }) => (
  <div>
    <div className="flex justify-between text-[13px]">
      <span className="text-kd-body">{label}</span>
      <span className="font-semibold tabular-nums text-kd-ink">{value}%</span>
    </div>
    <div className="mt-1 h-2 rounded-full bg-kd-chip">
      <div className="h-full rounded-full bg-kd-green" style={{ width: `${value}%` }} />
    </div>
  </div>
);

const VamRange = () => {
  const [idx, setIdx] = useState(1);
  const m = VAM_MODELS[idx];
  const max = VAM_MODELS[VAM_MODELS.length - 1].airflow;

  return (
    <section id="vam" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="VAM-HVE · heat reclaim ventilators"
          title="Seven sizes, one paper element"
          lead="Air-to-air cross-flow, total heat exchange: the specially processed, non-flammable paper passes heat and moisture between the two airstreams while keeping them apart."
          aside={<img src={`${VENT_IMG}/vam.webp`} alt="Daikin VAM heat reclaim ventilator" loading="lazy" className="w-56 md:w-72" />}
        />
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-10">
          <div role="listbox" aria-label="VAM model" className="grid content-start gap-1.5">
            {VAM_MODELS.map((v, i) => (
              <button
                key={v.model}
                type="button"
                role="option"
                aria-selected={i === idx}
                onClick={() => setIdx(i)}
                className={cn(
                  "grid grid-cols-[100px_1fr_72px] items-center gap-3 rounded-[10px] px-3 py-2.5 text-left transition-colors sm:grid-cols-[120px_1fr_88px]",
                  i === idx ? "bg-kd-ink text-white" : "hover:bg-kd-soft",
                )}
              >
                <span className="font-mono text-[13px] font-semibold">{v.model}</span>
                <span className="block h-3 rounded-full bg-kd-green" style={{ width: `${(v.airflow / max) * 100}%`, minWidth: 8 }} />
                <span className={cn("whitespace-nowrap text-right font-mono text-[12px] tabular-nums", i === idx ? "text-white/80" : "text-kd-body")}>
                  {fmt(v.airflow)} m³/h
                </span>
              </button>
            ))}
          </div>

          <div className="rounded-[16px] border border-kd-ink/10 bg-white p-5 md:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-2xl font-extrabold text-kd-ink">{m.model}</h3>
              <Chip>{fmt(m.airflow)} m³/h · low {fmt(m.airflowLow)}</Chip>
            </div>
            <div className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              <EffBar label="Temperature, cooling" value={m.tempEff[0]} />
              <EffBar label="Temperature, heating" value={m.tempEff[1]} />
              <EffBar label="Enthalpy, cooling" value={m.enthEff[0]} />
              <EffBar label="Enthalpy, heating" value={m.enthEff[1]} />
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-x-6 border-t border-border text-[14px] sm:grid-cols-3">
              {[
                ["Power", `${rng(m.powerW)} W`],
                ["Static pressure", `${rng(m.espPa)} Pa`],
                ["Sound, low", `${rng(m.soundLowDb)} dBA`],
                ["Sound, ultra-high", `${rng(m.soundDb)} dBA`],
                ["Fan motors", m.motor],
                ["Weight", `${m.weightKg} kg`],
                ["H × W × D", `${m.dims.map((d) => fmt(d)).join(" × ")} mm`],
                ["Ducts", m.duct],
                ["Supply", "220–240 V, 1 ph"],
              ].map(([k, v]) => (
                <div key={k} className="border-b border-border py-2.5">
                  <dt className="kd-mono text-[10px] text-kd-ink/50">{k}</dt>
                  <dd className="font-semibold text-kd-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[12px] leading-snug text-kd-body">
              Efficiencies at ultra-high speed, 50 Hz, per JIS B 8628:2017. Power and sound span 220–240 V. Operating range −15 to 50 °C, 80% RH or less.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── VKM: recovery + DX coil + humidifier ─────────────────────────────────── */

const WINTER_STEPS = [
  { t: VKM_WINTER.outdoor, label: "Outdoor air", note: "January morning" },
  { t: VKM_WINTER.afterExchanger, label: "After heat exchange", note: "Warmed free by exhaust" },
  { t: VKM_WINTER.afterCoil, label: "After DX coil", note: "VRV heat pump" },
  { t: VKM_WINTER.supply, label: "Supply air", note: "After humidifier" },
];

const VkmProcess = () => {
  const lo = 0;
  const hi = 40;
  const y = (t: number) => 100 - ((t - lo) / (hi - lo)) * 100;
  return (
    <div className="rounded-[14px] bg-white/5 p-4 sm:p-5">
      <p className="kd-mono text-[11px] text-kd-eyebrow-dark">Winter, VKM100GAMV1 · Daikin's example</p>
      <div className="relative mt-4 h-48">
        <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {[10, 20, 30].map((t) => (
            <line key={t} x1="0" x2="300" y1={y(t)} y2={y(t)} stroke="white" strokeOpacity="0.08" vectorEffect="non-scaling-stroke" />
          ))}
          <line x1="0" x2="300" y1={y(VKM_WINTER.room)} y2={y(VKM_WINTER.room)} stroke="white" strokeOpacity="0.35" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />
          <polyline
            points={WINTER_STEPS.map((s, i) => `${i * 100},${y(s.t)}`).join(" ")}
            fill="none"
            stroke="hsl(var(--kd-orange))"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {WINTER_STEPS.map((s, i) => (
          <div
            key={s.label}
            className={cn("absolute -translate-y-[6px]", i === 0 ? "translate-x-0" : i === WINTER_STEPS.length - 1 ? "-translate-x-full text-right" : "-translate-x-1/2 text-center")}
            style={{ left: `${(i / (WINTER_STEPS.length - 1)) * 100}%`, top: `${y(s.t)}%` }}
          >
            <span className="mx-auto block h-3 w-3 rounded-full border-2 border-kd-navy" style={{ background: airColor(s.t, VKM_WINTER.outdoor, VKM_WINTER.afterCoil), marginLeft: i === 0 ? 0 : undefined, marginRight: i === WINTER_STEPS.length - 1 ? 0 : undefined }} />
            <span className="mt-1 block font-display text-lg font-extrabold tabular-nums text-white">{s.t}°</span>
          </div>
        ))}
        <span className="kd-mono absolute left-0 text-[10px] text-kd-on-navy-muted" style={{ top: `calc(${y(VKM_WINTER.room)}% - 16px)` }}>
          room {VKM_WINTER.room} °C
        </span>
      </div>
      <ol className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-4">
        {WINTER_STEPS.map((s, i) => (
          <li key={s.label} className="text-[12px] leading-snug">
            <span className="kd-mono text-kd-eyebrow-dark">0{i + 1}</span> <span className="font-semibold text-white">{s.label}</span>
            <span className="block text-kd-on-navy-muted">{s.note}</span>
          </li>
        ))}
      </ol>
      <p className="mt-4 border-t border-white/10 pt-3 text-[12px] text-kd-on-navy-muted">
        Room air leaves at {VKM_WINTER.room} °C and is exhausted at {VKM_WINTER.exhaust} °C: the difference went into the fresh air.
      </p>
    </div>
  );
};

const Vkm = () => {
  const [humid, setHumid] = useState(true);
  const rows = VKM_MODELS.filter((m) => m.humidifier === humid);
  return (
    <section id="vkm" className="scroll-mt-20 py-12 md:py-20">
      <div className="container mx-auto px-4">
        <BlueprintPanel>
          <SectionHeading
            onDark
            eyebrow="VKM-GA / GAM · ventilators with DX coil"
            title="Recovered, then finished on the VRV"
            lead="A VKM is a heat reclaim ventilator with a VRV DX coil after the element. Fresh air arrives at room temperature, so nobody sits under a cold draught in winter or a humid one in the monsoon. GAM models add a natural-evaporating humidifier."
          />
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-10">
            <div>
              <img
                src={`${VENT_IMG}/vkm-cutaway.webp`}
                alt="Cutaway of a Daikin VKM heat reclaim ventilator showing the heat exchange element, DX coil and humidifier"
                loading="lazy"
                className="w-full"
              />
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[13px] text-kd-on-navy">
                {["HEP anti-mould element", "Supply & exhaust sirocco fans", "DX coil on VRV refrigerant", "Pan-type humidifier (GAM)", "Motorised bypass damper", "High static pressure ducting"].map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 flex-none text-kd-green" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <VkmProcess />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl font-extrabold text-white">VKM line-up</h3>
            <div className="flex gap-1 rounded-[10px] bg-white/5 p-1" role="tablist" aria-label="Humidifier">
              {[
                { v: true, label: "With humidifier · GAM" },
                { v: false, label: "DX coil only · GA" },
              ].map((o) => (
                <button
                  key={o.label}
                  type="button"
                  role="tab"
                  aria-selected={humid === o.v}
                  onClick={() => setHumid(o.v)}
                  className={cn("rounded-[7px] px-3 py-1.5 text-[12px] font-semibold sm:text-[13px]", humid === o.v ? "bg-white text-kd-ink" : "text-kd-on-navy hover:text-white")}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-[14px]">
              <thead className="kd-mono text-[10px] text-kd-on-navy-muted">
                <tr className="border-b border-white/15">
                  <th className="py-2 pr-3 font-normal">Model</th>
                  <th className="py-2 pr-3 font-normal">Airflow</th>
                  <th className="py-2 pr-3 font-normal">DX cool / heat</th>
                  {humid && <th className="py-2 pr-3 font-normal">Humidifies</th>}
                  <th className="py-2 pr-3 font-normal">Temp. eff.</th>
                  <th className="py-2 pr-3 font-normal">ESP</th>
                  <th className="py-2 pr-3 font-normal">Sound</th>
                  <th className="py-2 pr-3 font-normal">Weight</th>
                </tr>
              </thead>
              <tbody className="tabular-nums text-kd-on-navy">
                {rows.map((m) => (
                  <tr key={m.model} className="border-b border-white/10">
                    <td className="py-2.5 pr-3 font-mono font-semibold text-white">{m.model}</td>
                    <td className="py-2.5 pr-3">{m.airflow} m³/h</td>
                    <td className="py-2.5 pr-3">{m.dxKw[0]} / {m.dxKw[1]} kW</td>
                    {humid && <td className="py-2.5 pr-3">{m.humidKgH} kg/h</td>}
                    <td className="py-2.5 pr-3">{m.tempEff}%</td>
                    <td className="py-2.5 pr-3">{m.espPa} Pa</td>
                    <td className="py-2.5 pr-3">{m.soundDb[0]}–{m.soundDb[2]} dBA</td>
                    <td className="py-2.5 pr-3">{m.weightKg} kg</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12px] text-kd-on-navy-muted">
            R-410A · 220–240 V 1 ph · H 387 × W 1,764 mm · capacity index {VKM_MODELS[0].capacityIndex} / {VKM_MODELS[1].capacityIndex} / {VKM_MODELS[2].capacityIndex} · total connection {VKM_RULES.totalMin}–
            {VKM_RULES.totalMax}% of the outdoor unit.
          </p>
        </BlueprintPanel>
      </div>
    </section>
  );
};

/* ── TFA: outdoor-air processing unit + connection checker ────────────────── */

const ConnectionChecker = () => {
  const [hp, setHp] = useState(20);
  const [indoorIndex, setIndoorIndex] = useState(350);
  const [counts, setCounts] = useState<number[]>([1, 0, 0]);

  const outdoorIndex = hp * INDEX_PER_HP;
  const oaIndex = OA_UNITS.reduce((sum, u, i) => sum + u.capacityIndex * counts[i], 0);
  const total = oaIndex + indoorIndex;
  const totalPct = (total / outdoorIndex) * 100;
  const oaPct = (oaIndex / outdoorIndex) * 100;
  const mixed = indoorIndex > 0 && oaIndex > 0;

  const checks = [
    { ok: totalPct >= OA_RULES.totalMin && totalPct <= OA_RULES.totalMax, text: `Total connection ${fmt(totalPct)}% (allowed ${OA_RULES.totalMin}–${OA_RULES.totalMax}%)` },
    {
      ok: !mixed || oaPct <= OA_RULES.oaMaxWhenMixed,
      text: mixed ? `Outdoor-air units ${fmt(oaPct)}% with indoor units (max ${OA_RULES.oaMaxWhenMixed}%)` : "Outdoor-air units alone: no 30% limit",
    },
    {
      ok: OA_UNITS.every((u, i) => counts[i] === 0 || hp >= u.minOutdoorHp),
      text: counts[2] > 0 ? `FXMQ250 needs a ${OA_UNITS[2].minOutdoorHp} HP+ outdoor unit` : `Outdoor unit size OK for these models`,
    },
  ];
  const allOk = oaIndex > 0 && checks.every((c) => c.ok);
  const scale = Math.max(110, totalPct + 5);

  return (
    <div className="rounded-[16px] border border-kd-ink/10 bg-white p-5 md:p-7">
      <p className="kd-mono text-[11px] text-kd-green">Connection checker</p>
      <h3 className="font-display text-xl font-extrabold text-kd-ink">Will it go on this outdoor unit?</h3>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <Stepper label="VRV outdoor unit" value={hp} onChange={setHp} min={6} max={78} step={2} unit="HP" />
        <Stepper label="Other indoor index" value={indoorIndex} onChange={setIndoorIndex} min={0} max={2000} step={25} />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {OA_UNITS.map((u, i) => (
          <Stepper
            key={u.model}
            label={u.model.replace("NFRV16", "")}
            value={counts[i]}
            onChange={(n) => setCounts((c) => c.map((x, j) => (j === i ? n : x)))}
            min={0}
            max={8}
          />
        ))}
      </div>

      <div className="mt-6">
        <div className="relative h-8 overflow-hidden rounded-[8px] bg-kd-chip">
          <div
            className="absolute inset-y-0 border-x-2 border-dashed border-kd-green/60 bg-kd-green/10"
            style={{ left: `${(OA_RULES.totalMin / scale) * 100}%`, width: `${((OA_RULES.totalMax - OA_RULES.totalMin) / scale) * 100}%` }}
          />
          <div className="absolute inset-y-1.5 left-0 flex overflow-hidden rounded-r-[4px]" style={{ width: `${(Math.min(totalPct, scale) / scale) * 100}%` }}>
            <span className="h-full bg-kd-orange transition-all" style={{ width: `${total ? (oaIndex / total) * 100 : 0}%` }} />
            <span className="h-full flex-1 bg-kd-blue transition-all" />
          </div>
        </div>
        <div className="kd-mono mt-1.5 flex justify-between text-[10px] text-kd-ink/50">
          <span>0%</span>
          <span>
            <i className="mr-1 inline-block h-2 w-2 rounded-full bg-kd-orange" />
            outdoor-air {oaIndex}
            <i className="mx-1 ml-3 inline-block h-2 w-2 rounded-full bg-kd-blue" />
            indoor {indoorIndex}
          </span>
          <span>of {outdoorIndex}</span>
        </div>
      </div>

      <ul className="mt-5 grid gap-2 text-[14px]">
        {checks.map((c) => (
          <li key={c.text} className="flex items-start gap-2">
            {c.ok ? <Check className="mt-0.5 h-4 w-4 flex-none text-kd-green" aria-hidden="true" /> : <X className="mt-0.5 h-4 w-4 flex-none text-kd-red" aria-hidden="true" />}
            <span className={c.ok ? "text-kd-ink" : "font-semibold text-kd-red"}>{c.text}</span>
          </li>
        ))}
      </ul>
      <p className={cn("mt-4 rounded-[10px] px-3 py-2.5 text-[14px] font-semibold", allOk ? "bg-kd-green/10 text-kd-green" : "bg-kd-soft text-kd-body")}>
        {oaIndex === 0
          ? "Add an outdoor-air processing unit to check it."
          : allOk
            ? `Works: ${fmt(OA_UNITS.reduce((s, u, i) => s + u.airflowM3min * 60 * counts[i], 0))} m³/h of treated fresh air on one ${hp} HP system.`
            : "Doesn't meet Daikin's rules. Change the outdoor unit or the mix."}
      </p>
      <p className="mt-3 text-[12px] text-kd-body">VRV capacity index = {INDEX_PER_HP} × HP. Final selection is checked in Daikin's selection software.</p>
    </div>
  );
};

const Tfa = () => (
  <section id="tfa" className="scroll-mt-20 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="FXMQ-NF · outdoor-air processing unit"
        title="Treated fresh air, straight off the VRV"
        lead="A TFA unit supplies 100% outdoor air, cooled and dried before it reaches the room. Daikin's outdoor-air processing unit does it on the same refrigerant line as your fan coils: no separate chiller, AHU or air balancing."
      />
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <div className="flex items-center gap-4 rounded-[16px] bg-kd-soft p-5 md:gap-8 md:p-7">
            <div className="flex-1">
              <p className="kd-mono text-[11px] text-kd-ink/50">In</p>
              <p className="font-display text-[clamp(2rem,6vw,3.25rem)] font-extrabold leading-none tabular-nums" style={{ color: airColor(OA_COMMON.rating.outdoorDb, OA_COMMON.rating.dischargeDb, OA_COMMON.rating.outdoorDb) }}>
                {OA_COMMON.rating.outdoorDb}°C
              </p>
              <p className="kd-mono mt-1 text-[12px] text-kd-body">{OA_COMMON.rating.outdoorRh}% RH outdoor air</p>
            </div>
            <div className="flex flex-none flex-col items-center gap-1">
              <img src={`${VENT_IMG}/fxmq-oa.webp`} alt="Daikin FXMQ-NF outdoor-air processing unit" loading="lazy" className="w-28 sm:w-40" />
              <ArrowRight className="h-5 w-5 text-kd-ink/30" aria-hidden="true" />
            </div>
            <div className="flex-1 text-right">
              <p className="kd-mono text-[11px] text-kd-ink/50">Out</p>
              <p className="font-display text-[clamp(2rem,6vw,3.25rem)] font-extrabold leading-none tabular-nums" style={{ color: airColor(OA_COMMON.rating.dischargeDb, OA_COMMON.rating.dischargeDb, OA_COMMON.rating.outdoorDb) }}>
                {OA_COMMON.rating.dischargeDb}°C
              </p>
              <p className="kd-mono mt-1 text-[12px] text-kd-body">fixed discharge</p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {OA_UNITS.map((u) => (
              <div key={u.model} className="rounded-[14px] border border-kd-ink/10 p-4">
                <p className="font-mono text-[13px] font-semibold text-kd-ink">{u.model}</p>
                <p className="mt-2 font-display text-3xl font-extrabold leading-none text-kd-ink">
                  {u.coolKw}
                  <span className="ml-1 text-base text-kd-ink/50">kW</span>
                </p>
                <dl className="mt-3 grid gap-1 text-[13px]">
                  {[
                    ["Fresh air", `${fmt(u.airflowM3min * 60)} m³/h`],
                    ["Heating", `${u.heatKw} kW`],
                    ["Static pressure", `${u.espPa} Pa`],
                    ["Sound", `${u.soundDb} dBA`],
                    ["Gas pipe", u.gasPipe],
                    ["Outdoor unit", `${u.minOutdoorHp} HP and up`],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-2">
                      <dt className="text-kd-body">{k}</dt>
                      <dd className="font-semibold text-kd-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[12px] leading-snug text-kd-body">
            All three: {OA_COMMON.dims.map((d) => fmt(d)).join(" × ")} mm (H × W × D), {OA_COMMON.weightKg} kg, {OA_COMMON.motorKw} kW fan, liquid pipe {OA_COMMON.liquidPipe}. Rated at{" "}
            {OA_COMMON.rating.outdoorDb} °C DB / {OA_COMMON.rating.outdoorWb} °C WB outdoors. No intake filter is supplied: we fit a long-life or high-efficiency filter (50%+ gravimetric) in the
            suction duct.
          </p>
          <p className="mt-4 text-[14px] text-kd-body">
            Running a chilled-water plant instead? Hospital and hotel TFA units on chillers are air handling units with 100% outdoor air:{" "}
            <Link to="/products/ahu-system" className="font-semibold text-kd-green hover:underline">
              see AHUs
            </Link>
            . Pairing with VRV:{" "}
            <Link to={VRV_PATH} className="font-semibold text-kd-green hover:underline">
              Daikin VRV Alpha
            </Link>
            .
          </p>
        </div>
        <ConnectionChecker />
      </div>
    </div>
  </section>
);

/* ── Controls & ventilation classes ───────────────────────────────────────── */

const CONTROLS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Gauge, title: "CO₂ demand control", text: "An optional CO₂ sensor speeds the fans up as a room fills and slows them as it empties. Daikin's example: a 40 m² meeting room of 13 people held near 550 ppm instead of 1,400." },
  { icon: Moon, title: "Night free cooling", text: "When it's cooler outside than in, the unit switches to bypass and flushes the building with outdoor air, so the AC starts the day with less to do." },
  { icon: Wind, title: "Auto bypass", text: "Switches automatically between total heat exchange and bypass, so outdoor air is never warmed or cooled when it would be better used as is." },
  { icon: Power, title: "AC interlock", text: "Starts and stops with the indoor units on one remote. Wired into a VRV system, one controller runs the AC and the ventilation." },
  { icon: Timer, title: "Pre-cool delay", text: "Holds the ventilator off for the first stretch after start-up, so the AC pulls the room down before warm outdoor air comes in." },
  { icon: Users, title: "Fresh-up modes", text: "Push supply above exhaust for slight positive pressure in clinics and clean areas, or exhaust above supply to keep smells in kitchens and toilets." },
];

const CLASSES = [
  { n: "Class 1", title: "Supply + exhaust fans", text: "Balanced, with heat recovery. What a VAM or VKM does.", fans: [true, true] },
  { n: "Class 2", title: "Supply fan only", text: "Positive pressure keeps dust out: clean rooms, OT corridors. What a TFA does.", fans: [true, false] },
  { n: "Class 3", title: "Exhaust fan only", text: "Negative pressure keeps smells in: kitchens, toilets.", fans: [false, true] },
];

const ClassDiagram = ({ fans }: { fans: [boolean, boolean] }) => {
  const arrow = (on: boolean, color: string) => (on ? { stroke: `hsl(var(--kd-${color}))`, head: `cls-${color}` } : { stroke: "hsl(var(--kd-ink) / 0.2)", head: "cls-off" });
  const sup = arrow(fans[0], "green");
  const exh = arrow(fans[1], "orange");
  return (
    <svg viewBox="0 0 120 60" className="h-14 w-full" aria-hidden="true">
      <defs>
        {[
          ["cls-green", "hsl(var(--kd-green))"],
          ["cls-orange", "hsl(var(--kd-orange))"],
          ["cls-off", "hsl(var(--kd-ink) / 0.2)"],
        ].map(([id, fill]) => (
          <marker key={id} id={id} viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0 0 10 5 0 10z" fill={fill} />
          </marker>
        ))}
      </defs>
      <rect x="22" y="8" width="76" height="44" rx="4" fill="none" stroke="hsl(var(--kd-ink))" strokeOpacity="0.25" />
      <path d="M2 22 H34" stroke={sup.stroke} strokeWidth="3" markerEnd={`url(#${sup.head})`} />
      <path d="M86 38 H116" stroke={exh.stroke} strokeWidth="3" markerEnd={`url(#${exh.head})`} />
      {!fans[0] && <text x="4" y="15" className="fill-kd-ink/40 font-mono text-[7px]">natural</text>}
      {!fans[1] && <text x="88" y="31" className="fill-kd-ink/40 font-mono text-[7px]">natural</text>}
    </svg>
  );
};

/** Astberg: smaller and larger than Daikin's range, and usable without VRV. */
const Astberg = () => (
  <section id="astberg" className="scroll-mt-20 border-t border-kd-ink/10 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        title="Astberg: one room to 10,000 m³/h"
        lead="Astberg's energy recovery ventilators work with any AC, or none. The range starts smaller than Daikin's and goes five times larger. All bring fresh air in and recover the coolness going out."
      />
      <div className="grid gap-12">
        {ERV_FAMILIES.map((f) => (
          <div key={f.id} id={f.id} className="grid scroll-mt-24 gap-5 border-t border-kd-ink/15 pt-8 lg:grid-cols-[0.7fr_1.6fr] lg:gap-12">
            <div>
              <h3 className="font-display text-2xl font-extrabold text-kd-ink">{f.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-kd-body">{f.text}</p>
              <img src={`${VENT_IMG}/${f.img}.webp`} alt={`Astberg energy recovery ventilator for ${f.name.toLowerCase()}`} loading="lazy" className="mt-4 h-40 w-full object-contain object-left" />
            </div>
            <SpecTable
              className="min-w-0"
              caption={`Astberg ERVs: ${f.name.toLowerCase()}`}
              columns={["Model", "Airflow, m³/h", "Heat recovery", "Pressure", "Power", "Sound"]}
              rows={f.units.map((u) => ({ id: ervId(u.model), name: `Astberg ${u.model} ERV`, head: u.model, cells: [fmt(u.flow), u.recovery, `${u.pa} Pa`, `${u.watts.toLocaleString("en-IN")} W`, `${u.db} dB`] }))}
            />
          </div>
        ))}
      </div>
      <div id="fresh-air" className="mt-16 scroll-mt-24">
        <h3 className="kd-display text-[clamp(1.5rem,3vw,2.25rem)] text-kd-ink">Fresh air without a ducted system</h3>
        <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
          {FRESH_AIR.map((u) => (
            <li key={u.id} className="grid grid-cols-[104px_1fr] gap-4 border-t border-kd-ink/15 py-6 sm:grid-cols-[150px_1fr] sm:gap-6">
              <img src={`${VENT_IMG}/${u.img}.webp`} alt={`Astberg ${u.name}`} loading="lazy" className="h-28 w-full object-contain sm:h-36" />
              <div>
                <h4 className="font-display text-lg font-extrabold text-kd-ink">{u.name}</h4>
                <p className="text-[14px] font-semibold tabular-nums text-kd-ink">{u.flow}</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-kd-body">{u.text}</p>
                <Price id={ervId(u.id)} name={`Astberg ${u.name}`} className="mt-2 inline-block" />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[16px] text-kd-body">
          Only need to push stale air out? See <Link to="/products/exhaust-fans" className="font-semibold text-kd-blue hover:underline">exhaust and inline fans</Link>. For an open shop door, see <Link to="/products/air-curtains" className="font-semibold text-kd-blue hover:underline">air curtains</Link>.
        </p>
      </div>
    </div>
  </section>
);

const Controls = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading eyebrow="Controls" title="Ventilation that runs itself" lead="Fresh air should follow occupancy and the weather, not a switch someone forgets." />
      <div className="grid gap-px overflow-hidden rounded-[16px] border border-kd-ink/10 bg-kd-ink/10 sm:grid-cols-2 lg:grid-cols-3">
        {CONTROLS.map((c) => (
          <div key={c.title} className="bg-white p-5 md:p-6">
            <c.icon className="h-6 w-6 text-kd-green" aria-hidden="true" />
            <h3 className="mt-3 font-display text-lg font-bold text-kd-ink">{c.title}</h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-kd-body">{c.text}</p>
          </div>
        ))}
      </div>

      <h3 className="mt-12 font-display text-xl font-extrabold text-kd-ink md:mt-16">The three classes of mechanical ventilation</h3>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {CLASSES.map((c) => (
          <div key={c.n} className="rounded-[14px] border border-kd-ink/10 bg-white p-4">
            <ClassDiagram fans={c.fans as [boolean, boolean]} />
            <p className="kd-mono mt-2 text-[11px] text-kd-green">{c.n}</p>
            <p className="font-bold text-kd-ink">{c.title}</p>
            <p className="mt-1 text-[13px] text-kd-body">{c.text}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[13px] text-kd-body">
        Accessories: high-efficiency filters, PM2.5 filtration units and CO₂ sensors for the smaller VAMs; BRC1H wired remote for VRV-linked systems.
      </p>
    </div>
  </section>
);

/* ── Projects, FAQ ────────────────────────────────────────────────────────── */

const Projects = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Installed by us"
        title="Fresh air at hospitals, hotels and campuses we've built"
        aside={
          <Link to="/projects" className={kdButton.outline}>
            All projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      <div className="grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {VENTILATION_PROJECTS.map((p) => (
          <ProjectCard key={p.name} project={p} tone="green" />
        ))}
      </div>
    </div>
  </section>
);

const Faq = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
      <div>
        <Eyebrow tone="green">FAQ</Eyebrow>
        <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">Fresh air questions, answered</h2>
        <Link to="/blogs/ahu-tfa-hrv-differences-ventilation-guide" className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-kd-green hover:underline">
          Read: AHU vs TFA vs HRV <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="border-t-2 border-kd-ink">
        {VENTILATION_FAQS.map((f) => (
          <details key={f.q} className="group border-b border-border">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 font-display text-lg font-bold text-kd-ink [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus className="mt-1 h-5 w-5 flex-none text-kd-green transition-transform group-open:rotate-45" aria-hidden="true" />
            </summary>
            <p className="-mt-1 pb-5 text-[15px] leading-relaxed text-kd-body md:text-base">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

/* ── Page ─────────────────────────────────────────────────────────────────── */

const VentilationHRV = () => {
  const jsonLd = useMemo(() => jsonLdString(buildVentilationJsonLd()), []);
  const url = abs(VENTILATION_PATH);

  return (
    <>
      <Helmet>
        <title>{VENTILATION_META.title}</title>
        <meta name="description" content={VENTILATION_META.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={VENTILATION_META.title} />
        <meta property="og:description" content={VENTILATION_META.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(VENTILATION_META.ogImage)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={VENTILATION_META.title} />
        <meta name="twitter:description" content={VENTILATION_META.description} />
        <script type="application/ld+json">{jsonLd}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Compare />
          <Sizer />
          <VamRange />
          <Vkm />
          <Tfa />
          <Astberg />
          <Controls />
          {VENTILATION_PROJECTS.length > 0 && <Projects />}
          <Faq />
          <YouTubeVideos category="ventilation-hrv" title="Fresh air systems in action" description="Installations and explainers from our team." />

          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <Eyebrow onDark>Stuffy meeting rooms? Smells in the restaurant?</Eyebrow>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">Get a fresh-air survey</h2>
                  <p className="mt-3 max-w-xl text-kd-on-navy-muted">
                    We count heads, measure CO₂, check the ceiling void and size the ventilator or TFA unit to ASHRAE 62.1, with duct routes drawn.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={`tel:${SITE.phoneAlt.tel}`} className={kdButton.primary}>
                    <Phone className="h-4 w-4" aria-hidden="true" /> Book a survey
                  </a>
                  <a
                    href={whatsappLink("Hi, I'd like a quote for a fresh air / HRV system.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={kdButton.ghost}
                  >
                    <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> WhatsApp us
                  </a>
                </div>
              </BlueprintPanel>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default VentilationHRV;
