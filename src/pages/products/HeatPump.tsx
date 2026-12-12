import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, Building2, Droplets, Home, Minus, Phone, Plus, ShieldCheck, Waves, Zap, type LucideIcon } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import YouTubeVideos from "@/components/YouTubeVideos";
import ProjectCard from "@/components/projects/ProjectCard";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, Chip, Eyebrow, SectionHeading, kdButton } from "@/components/kd";
import {
  HEAT_PUMP_FAQS,
  HP_IMG,
  OCCUPANCY,
  RACOLD_COMMERCIAL,
  RACOLD_DOMESTIC,
  RACOLD_DOMESTIC_SPECS,
  SIZING,
  UHA_AMBIENT,
  UHA_MAX_UNITS,
  UHA_MODELS,
  UHA_PERFORMANCE,
  UHA_RANGE,
  uhaAt,
} from "@/data/heat-pump";
import { HEAT_PUMP_META, HEAT_PUMP_PATH, HEAT_PUMP_PROJECTS, buildHeatPumpJsonLd } from "@/seo/heat-pump";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const fmt = (n: number, digits = 0) => n.toLocaleString("en-IN", { maximumFractionDigits: digits });
const inr = (n: number) => `₹${fmt(Math.round(n / 100) * 100)}`;
const price = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** kWh of heat to warm one litre by 1 K. */
const KWH_PER_L_K = 4.186 / 3600;

/* ── Hero ─────────────────────────────────────────────────────────────────── */

const SCALES: { href: string; icon: LucideIcon; label: string; range: string; note: string }[] = [
  { href: "#homes", icon: Home, label: "Homes", range: "200–500 L", note: "Racold · Sun Stellar · Inter Solar" },
  { href: "#commercial", icon: Building2, label: "Commercial", range: "161–1,031 L/h", note: "Racold R HPWH, 7.5–48 kW" },
  { href: "#central-plant", icon: Droplets, label: "Central plant", range: "Up to 27,520 L/h", note: "Daikin UHA, 16 × 80 kW" },
  { href: "#pool", icon: Waves, label: "Pools", range: "COP ≈ 5", note: "Racold pool heat pumps" },
];

const Hero = () => {
  const ref = UHA_MODELS[1];
  const free = ref.kw - ref.inputKw;
  return (
    <section className="relative overflow-hidden border-b border-kd-ink/10 bg-[radial-gradient(120%_90%_at_85%_10%,hsl(var(--kd-orange)/0.12),transparent_60%)]">
      <div className="container mx-auto grid items-center gap-10 px-4 pb-10 pt-8 md:pb-14 md:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <nav aria-label="Breadcrumb" className="kd-mono mb-5 text-[11px] text-kd-ink/50">
            <Link to="/" className="hover:text-kd-ink">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="hover:text-kd-ink">Products</Link>
            <span className="mx-2">/</span>
            <span className="text-kd-orange">Heat Pumps</span>
          </nav>
          <Eyebrow tone="orange">Heat pump water heaters</Eyebrow>
          <h1 className="kd-display text-[clamp(2.4rem,6vw,4.5rem)] text-kd-ink">
            Hot water on a
            <br />
            <span className="text-kd-orange">quarter of the power.</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-kd-ink/70 md:mt-5 md:text-[19px]">
            A heat pump doesn't burn anything. It pulls warmth out of the outside air and pumps it into your water, so three-quarters of the
            energy arrives free. From a 200 L tank for a family to a 16-module Daikin plant for a 500-bed hospital, we size it, plumb it and
            look after it.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
            <a href="#savings" className={kdButton.primary}>
              Work out your savings <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={`tel:${SITE.phoneAlt.tel}`} className={kdButton.outline}>
              <Phone className="h-4 w-4" aria-hidden="true" /> Talk to an engineer
            </a>
          </div>
        </div>

        <figure className="relative">
          <img
            src={`${HP_IMG}/daikin-uha.webp`}
            alt="Daikin UHA modular air source heat pump water heater"
            width={720}
            height={967}
            fetchPriority="high"
            className="mx-auto h-auto w-[58%] max-w-[300px] drop-shadow-[0_30px_40px_rgba(15,23,42,0.25)]"
          />
          <figcaption className="mt-6 rounded-[14px] border border-kd-ink/10 bg-white/90 p-4 shadow-sm backdrop-blur md:p-5">
            <p className="kd-mono text-[11px] text-kd-ink/50">Daikin {ref.model} at 20 °C outside</p>
            <div className="mt-3 flex h-9 overflow-hidden rounded-lg text-[12px] font-semibold text-white md:text-[13px]">
              <div className="flex items-center gap-1.5 bg-kd-ink px-2.5" style={{ width: `${(ref.inputKw / ref.kw) * 100}%` }}>
                <Zap className="h-3.5 w-3.5 flex-none" aria-hidden="true" /> {ref.inputKw}
              </div>
              <div className="flex flex-1 items-center bg-kd-sky px-3">+ {fmt(free, 2)} kW pulled from the air</div>
            </div>
            <p className="mt-3 text-[14px] text-kd-ink/70">
              <strong className="text-kd-ink">{ref.inputKw} kW</strong> of electricity puts <strong className="text-kd-ink">{ref.kw} kW</strong> of heat into
              the water. That ratio, <strong className="text-kd-orange">COP {ref.cop}</strong>, is what you save.
            </p>
          </figcaption>
        </figure>
      </div>

      <nav aria-label="Heat pump ranges" className="container mx-auto px-4 pb-10 md:pb-14">
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {SCALES.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                className="group flex h-full flex-col rounded-[14px] border border-kd-ink/10 bg-white p-4 transition-colors hover:border-kd-orange md:p-5"
              >
                <s.icon className="h-5 w-5 text-kd-orange" aria-hidden="true" />
                <span className="mt-3 font-display text-lg font-extrabold text-kd-ink">{s.label}</span>
                <span className="font-display text-[15px] font-bold text-kd-orange">{s.range}</span>
                <span className="mt-1 text-[13px] text-kd-ink/60">{s.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
};

/* ── Savings calculator ──────────────────────────────────────────────────── */

const LITRE_STEPS = [100, 200, 300, 500, 750, 1000, 1500, 2000, 3000, 5000, 7500, 10000, 15000, 20000];

const FUELS = {
  electric: { label: "Electric geyser", unit: "₹/kWh", price: 8, kwhPerUnit: 0.95 },
  lpg: { label: "LPG boiler", unit: "₹/kg", price: 100, kwhPerUnit: 12.8 * 0.85 },
  diesel: { label: "Diesel boiler", unit: "₹/litre", price: 90, kwhPerUnit: 10 * 0.8 },
} as const;
type Fuel = keyof typeof FUELS;

/** Year-round average for a heat pump in the West UP climate (Daikin: 3.8 at 7 °C, 4.9 at 25 °C). */
const SEASONAL_COP = 4;
const SAVINGS_DELTA_T = 35; // 20 °C supply to 55 °C

const PriceInput = ({ label, unit, value, onChange }: { label: string; unit: string; value: number; onChange: (n: number) => void }) => (
  <label className="block">
    <span className="kd-mono text-[11px] text-kd-ink/50">{label}</span>
    <span className="mt-1.5 flex items-center rounded-[10px] border border-kd-ink/15 bg-white focus-within:border-kd-orange">
      <input
        type="number"
        inputMode="decimal"
        min={0}
        step="any"
        value={value}
        onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))}
        className="w-full bg-transparent px-3 py-2.5 font-display text-lg font-bold text-kd-ink outline-none"
      />
      <span className="pr-3 text-[13px] text-kd-ink/50">{unit}</span>
    </span>
  </label>
);

const Savings = () => {
  const [step, setStep] = useState(5);
  const [fuel, setFuel] = useState<Fuel>("electric");
  const [prices, setPrices] = useState<Record<Fuel, number>>({ electric: 8, lpg: 100, diesel: 90 });
  const litres = LITRE_STEPS[step];

  const heatKwhDay = litres * KWH_PER_L_K * SAVINGS_DELTA_T;
  const current = (heatKwhDay / FUELS[fuel].kwhPerUnit) * prices[fuel] * 365;
  const heatPump = (heatKwhDay / SEASONAL_COP) * prices.electric * 365;
  const saving = Math.max(0, current - heatPump);
  const pct = current > 0 ? Math.round((saving / current) * 100) : 0;

  return (
    <section id="savings" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Savings calculator"
          title="What would a heat pump save you?"
          lead="Tell us how much hot water you use and what heats it today. Change the prices to match your own bills."
        />
        <div className="grid overflow-hidden rounded-[18px] border border-kd-ink/10 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-7 bg-kd-soft p-5 md:p-8">
            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="litres" className="kd-mono text-[11px] text-kd-ink/50">Hot water per day</label>
                <span className="font-display text-2xl font-extrabold text-kd-ink">
                  {fmt(litres)} <span className="text-base text-kd-ink/50">litres</span>
                </span>
              </div>
              <input
                id="litres"
                type="range"
                min={0}
                max={LITRE_STEPS.length - 1}
                value={step}
                onChange={(e) => setStep(Number(e.target.value))}
                aria-valuetext={`${fmt(litres)} litres a day`}
                className="mt-3 w-full accent-[hsl(var(--kd-orange))]"
              />
              <p className="mt-1.5 text-[13px] text-kd-ink/55">
                A family of four uses about 200 L; a 40-room hotel about 5,000 L.
              </p>
            </div>

            <fieldset>
              <legend className="kd-mono text-[11px] text-kd-ink/50">Heated today by</legend>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(Object.keys(FUELS) as Fuel[]).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFuel(f)}
                    aria-pressed={fuel === f}
                    className={cn(
                      "rounded-[10px] border px-2 py-2.5 text-[13px] font-semibold transition-colors md:text-sm",
                      fuel === f ? "border-kd-orange bg-kd-orange text-white" : "border-kd-ink/15 bg-white text-kd-ink hover:border-kd-ink/40",
                    )}
                  >
                    {FUELS[f].label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="grid grid-cols-2 gap-3">
              <PriceInput label="Electricity" unit="₹/kWh" value={prices.electric} onChange={(n) => setPrices((p) => ({ ...p, electric: n }))} />
              {fuel !== "electric" && (
                <PriceInput
                  label={fuel === "lpg" ? "LPG" : "Diesel"}
                  unit={FUELS[fuel].unit}
                  value={prices[fuel]}
                  onChange={(n) => setPrices((p) => ({ ...p, [fuel]: n }))}
                />
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 bg-white p-5 md:p-8" aria-live="polite">
            <div>
              <p className="kd-mono text-[11px] text-kd-ink/50">You'd save about</p>
              <p className="kd-display mt-1 text-[clamp(2.75rem,7vw,4.75rem)] leading-none text-kd-ink">
                {inr(saving)}
                <span className="ml-2 text-[0.4em] text-kd-ink/50">a year</span>
              </p>
              <p className="mt-2 text-[15px] text-kd-ink/70">
                That's <strong className="text-kd-orange">{pct}% less</strong> than your {FUELS[fuel].label.toLowerCase()}, about {inr(saving / 12)} every month.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { label: FUELS[fuel].label, value: current, cls: "bg-kd-ink/80" },
                { label: "Heat pump", value: heatPump, cls: "bg-kd-orange" },
              ].map((r) => (
                <div key={r.label}>
                  <div className="flex items-baseline justify-between text-[14px]">
                    <span className="font-semibold text-kd-ink">{r.label}</span>
                    <span className="font-display font-bold tabular-nums text-kd-ink">{inr(r.value)} / yr</span>
                  </div>
                  <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-kd-ink/[0.06]">
                    <div className={cn("h-full rounded-full transition-[width] duration-300", r.cls)} style={{ width: `${current > 0 ? (r.value / current) * 100 : 0}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[12px] leading-relaxed text-kd-ink/50">
              Estimate. Water heated from 20 °C to 55 °C ({fmt(heatKwhDay, 1)} kWh of heat a day), heat pump at a year-round COP of {SEASONAL_COP},
              geyser 95% efficient, LPG and diesel boilers 85% and 80%. We confirm real figures after a site survey.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Daikin UHA central plant ────────────────────────────────────────────── */

const CLIMATE_MARKS = [
  { c: 7, label: "Jan morning" },
  { c: 25, label: "Year average" },
  { c: 40, label: "May afternoon" },
];

const CopCurve = ({ model, ambient }: { model: string; ambient: number }) => {
  const W = 640;
  const H = 230;
  const pad = { l: 36, r: 16, t: 18, b: 30 };
  const x = (c: number) => pad.l + ((c - UHA_RANGE.minC) / (UHA_RANGE.maxC - UHA_RANGE.minC)) * (W - pad.l - pad.r);
  const y = (cop: number) => pad.t + (1 - (cop - 2) / 4) * (H - pad.t - pad.b);
  const cops = UHA_PERFORMANCE[model].cop;
  const line = UHA_AMBIENT.map((c, i) => `${x(c)},${y(cops[i])}`).join(" ");
  const area = `${x(UHA_AMBIENT[0])},${y(2)} ${line} ${x(UHA_AMBIENT[UHA_AMBIENT.length - 1])},${y(2)}`;
  const cop = uhaAt(model, "cop", ambient);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`COP of ${model} from ${UHA_RANGE.minC} to ${UHA_RANGE.maxC} °C outdoor temperature`}>
      {[2, 3, 4, 5, 6].map((v) => (
        <g key={v}>
          <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} stroke="currentColor" strokeOpacity={0.12} />
          <text x={pad.l - 8} y={y(v) + 4} textAnchor="end" className="fill-kd-on-navy-muted font-mono text-[11px]">{v}</text>
        </g>
      ))}
      {[-10, 0, 10, 20, 30, 40].map((c) => (
        <text key={c} x={x(c)} y={H - 8} textAnchor="middle" className="fill-kd-on-navy-muted font-mono text-[11px]">{c}°</text>
      ))}
      {CLIMATE_MARKS.map((m) => (
        <line key={m.c} x1={x(m.c)} x2={x(m.c)} y1={pad.t} y2={H - pad.b} stroke="currentColor" strokeOpacity={0.25} strokeDasharray="3 4" />
      ))}
      <polygon points={area} className="fill-kd-orange/15" />
      <polyline points={line} fill="none" className="stroke-kd-orange" strokeWidth={3} strokeLinejoin="round" />
      <line x1={x(ambient)} x2={x(ambient)} y1={pad.t} y2={H - pad.b} className="stroke-white" strokeWidth={1.5} />
      <circle cx={x(ambient)} cy={y(cop)} r={7} className="fill-kd-orange stroke-white" strokeWidth={3} />
    </svg>
  );
};

const CentralPlant = () => {
  const [model, setModel] = useState(UHA_MODELS[1].model);
  const [ambient, setAmbient] = useState(7);
  const [units, setUnits] = useState(4);
  const kw = uhaAt(model, "kw", ambient);
  const cop = uhaAt(model, "cop", ambient);
  const lph = uhaAt(model, "m3h", ambient) * 1000;

  return (
    <section id="central-plant" className="scroll-mt-20 pb-12 md:pb-24">
      <div className="container mx-auto px-4">
        <BlueprintPanel>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <div>
              <Eyebrow onDark>Daikin UHA · central hot water plant</Eyebrow>
              <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.75rem)] text-white">Built for winter, not the brochure.</h2>
              <p className="mt-4 text-kd-on-navy-muted">
                Every heat pump slows down as the air gets colder. Daikin publishes exactly how much, so we size your plant on a January
                morning, not a spring afternoon. Drag the temperature and watch the output change.
              </p>

              <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Model">
                {UHA_MODELS.map((m) => (
                  <button
                    key={m.model}
                    type="button"
                    onClick={() => setModel(m.model)}
                    aria-pressed={model === m.model}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 font-mono text-[12px] tracking-wide transition-colors",
                      model === m.model ? "border-kd-orange bg-kd-orange text-white" : "border-white/20 text-kd-on-navy hover:border-white/50",
                    )}
                  >
                    {m.model} · {m.kw} kW
                  </button>
                ))}
              </div>

              <dl className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-[12px] border border-white/10 bg-white/10">
                {[
                  { v: fmt(kw, 1), s: "kW", l: "heat output" },
                  { v: fmt(cop, 2), s: "", l: "COP" },
                  { v: fmt(lph), s: "L/h", l: "at 55 °C" },
                ].map((k) => (
                  <div key={k.l} className="bg-kd-navy/80 px-3 py-3.5">
                    <dt className="sr-only">{k.l}</dt>
                    <dd className="font-display text-2xl font-extrabold leading-none text-white md:text-[28px]">
                      {k.v}
                      {k.s && <span className="ml-1 text-sm text-kd-sky">{k.s}</span>}
                    </dd>
                    <dd className="mt-1 text-[12px] text-kd-on-navy-muted">{k.l}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="text-white">
              <CopCurve model={model} ambient={ambient} />
              <label htmlFor="ambient" className="sr-only">Outdoor temperature</label>
              <input
                id="ambient"
                type="range"
                min={UHA_RANGE.minC}
                max={UHA_RANGE.maxC}
                value={ambient}
                onChange={(e) => setAmbient(Number(e.target.value))}
                aria-valuetext={`${ambient} °C outside`}
                className="mt-2 w-full accent-[hsl(var(--kd-orange))]"
              />
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-xl font-extrabold">{ambient} °C outside</span>
                <div className="flex flex-wrap gap-1.5">
                  {CLIMATE_MARKS.map((m) => (
                    <button
                      key={m.c}
                      type="button"
                      onClick={() => setAmbient(m.c)}
                      className="rounded-full border border-white/20 px-2.5 py-1 font-mono text-[11px] text-kd-on-navy hover:border-white/50"
                    >
                      Bareilly {m.label} · {m.c}°
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="kd-mono text-[11px] text-kd-eyebrow-dark">Modular · up to {UHA_MAX_UNITS} on one controller</p>
                <p className="mt-2 font-display text-2xl font-extrabold text-white md:text-3xl">
                  {units} × {model} = {fmt(lph * units)} L/h
                  <span className="ml-2 text-base font-semibold text-kd-on-navy-muted">at {ambient} °C</span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setUnits((u) => Math.max(1, u - 1))}
                  aria-label="One unit fewer"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white hover:border-white/50"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setUnits((u) => Math.min(UHA_MAX_UNITS, u + 1))}
                  aria-label="One unit more"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white hover:border-white/50"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-8 gap-1.5 md:grid-cols-[repeat(16,minmax(0,1fr))]" aria-hidden="true">
              {Array.from({ length: UHA_MAX_UNITS }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  tabIndex={-1}
                  onClick={() => setUnits(i + 1)}
                  className={cn(
                    "aspect-[3/4] rounded-[6px] border transition-colors",
                    i < units ? "border-kd-orange bg-kd-orange/90" : "border-white/15 bg-white/[0.03] hover:border-white/40",
                  )}
                />
              ))}
            </div>
            <p className="mt-4 max-w-3xl text-[14px] text-kd-on-navy-muted">
              Mix models freely. Each unit backs up the others, so servicing one never cuts the hot water. A weekly timer can run the plant on
              cheaper night power, and a built-in Modbus gateway connects it to your BMS.
            </p>
          </div>
        </BlueprintPanel>
      </div>
    </section>
  );
};

/* ── Plant sizer ─────────────────────────────────────────────────────────── */

interface Option {
  brand: string;
  model: string;
  qty: number;
  kw: number;
  lph: number;
  href: string;
}

const sizePlant = (dailyLitres: number) => {
  const { designAmbient, runHours } = SIZING;
  const pick = (opts: Option[]) =>
    opts.sort((a, b) => a.kw - b.kw || Number(b.qty >= 2) - Number(a.qty >= 2) || a.qty - b.qty)[0] as Option | undefined;

  const daikin = pick(
    UHA_MODELS.map((m) => {
      const lph = uhaAt(m.model, "m3h", designAmbient) * 1000;
      const qty = Math.ceil(dailyLitres / (lph * runHours));
      return { brand: "Daikin", model: m.model, qty, kw: qty * m.kw, lph: qty * lph, href: "#uha-specs" };
    }).filter((o) => o.qty <= UHA_MAX_UNITS),
  );
  // Racold rates at 20 °C; derate to the same winter point Daikin publishes (≈ 0.81 at 7 °C).
  const racold = pick(
    RACOLD_COMMERCIAL.map((m) => {
      const lph = m.litresPerHour * 0.81;
      const qty = Math.ceil(dailyLitres / (lph * runHours));
      return { brand: "Racold", model: m.model, qty, kw: qty * m.kw, lph: qty * lph, href: "#commercial" };
    }).filter((o) => o.qty <= 6),
  );
  return [daikin, racold].filter(Boolean) as Option[];
};

const Sizer = () => {
  const [typeId, setTypeId] = useState(OCCUPANCY[0].id);
  const occ = OCCUPANCY.find((o) => o.id === typeId)!;
  const [counts, setCounts] = useState<Record<string, number>>(() => Object.fromEntries(OCCUPANCY.map((o) => [o.id, o.defaultCount])));
  const count = counts[typeId];
  const max = Math.max(40, occ.defaultCount * 5);

  const quota = (occ.min + occ.max) / 2;
  const { tapC, storeC, quotaC, runHours, designAmbient } = SIZING;
  const at60 = count * quota;
  const daily = at60 * ((quotaC - tapC) / (storeC - tapC));
  const options = daily < 600 ? [] : sizePlant(daily);
  const heatKwh = daily * KWH_PER_L_K * (storeC - tapC);
  const kwhDay = heatKwh / uhaAt("UHA100B5", "cop", 25);

  const message = `Hi, I'd like a heat pump hot water plant for a ${occ.label.toLowerCase()} with ${count} ${occ.per} (about ${fmt(daily)} L/day).`;

  return (
    <section id="size" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Plant sizer"
          title="Size a hot water plant for your building"
          lead="The same method Daikin's engineering guide uses: daily demand from occupancy, made in 12 hours of running on a 7 °C winter morning."
        />
        <div className="grid gap-4 lg:grid-cols-[1fr_1.15fr] lg:gap-6">
          <div className="rounded-[18px] border border-kd-ink/10 bg-white p-5 md:p-8">
            <fieldset>
              <legend className="kd-mono text-[11px] text-kd-ink/50">Building</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {OCCUPANCY.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => setTypeId(o.id)}
                    aria-pressed={typeId === o.id}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 text-[14px] font-semibold transition-colors",
                      typeId === o.id ? "border-kd-ink bg-kd-ink text-white" : "border-kd-ink/15 text-kd-ink hover:border-kd-ink/40",
                    )}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-7">
              <div className="flex items-baseline justify-between gap-3">
                <label htmlFor="count" className="kd-mono text-[11px] text-kd-ink/50">Number of {occ.per}</label>
                <input
                  type="number"
                  min={1}
                  max={max * 4}
                  value={count}
                  onChange={(e) => setCounts((c) => ({ ...c, [typeId]: Math.max(1, Number(e.target.value) || 1) }))}
                  aria-label={`Number of ${occ.per}`}
                  className="w-28 rounded-[10px] border border-kd-ink/15 px-3 py-1.5 text-right font-display text-xl font-extrabold text-kd-ink outline-none focus:border-kd-orange"
                />
              </div>
              <input
                id="count"
                type="range"
                min={1}
                max={max}
                value={Math.min(count, max)}
                onChange={(e) => setCounts((c) => ({ ...c, [typeId]: Number(e.target.value) }))}
                className="mt-3 w-full accent-[hsl(var(--kd-orange))]"
              />
            </div>

            <dl className="kd-mono mt-7 space-y-2 border-t border-dashed border-kd-ink/15 pt-5 text-[12px] text-kd-ink/60">
              <div className="flex justify-between gap-4">
                <dt>Quota ({occ.min}–{occ.max} L at {quotaC} °C)</dt>
                <dd className="text-kd-ink">{fmt(quota)} L × {fmt(count)} = {fmt(at60)} L</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>At {storeC} °C store, {tapC} °C tap</dt>
                <dd className="text-kd-ink">× {fmt((quotaC - tapC) / (storeC - tapC), 3)} = {fmt(daily)} L</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Made in {runHours} h at {designAmbient} °C</dt>
                <dd className="text-kd-ink">{fmt(daily / runHours)} L/h needed</dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col rounded-[18px] bg-kd-ink p-5 text-white md:p-8" aria-live="polite">
            <p className="kd-mono text-[11px] text-kd-on-navy-muted">Daily hot water</p>
            <p className="kd-display mt-1 text-[clamp(2.5rem,6vw,4rem)] leading-none text-white">
              {fmt(daily)} <span className="text-[0.45em] text-kd-on-navy-muted">litres at 55 °C</span>
            </p>
            <p className="mt-2 text-[14px] text-kd-on-navy-muted">
              About {fmt(kwhDay)} kWh of electricity a day on a heat pump (COP {fmt(uhaAt("UHA100B5", "cop", 25), 1)} at Bareilly's 25 °C average).
            </p>

            <div className="mt-6 grid flex-1 gap-3 sm:grid-cols-2">
              {options.length ? (
                options.map((o) => (
                  <a key={o.brand} href={o.href} className="rounded-[14px] border border-white/15 p-4 transition-colors hover:border-kd-orange">
                    <p className="kd-mono text-[11px] text-kd-eyebrow-dark">{o.brand}</p>
                    <p className="mt-1.5 font-display text-2xl font-extrabold">
                      {o.qty} × <span className="text-kd-orange">{o.model.replace("R HPWH ", "")}</span>
                    </p>
                    <p className="mt-1 text-[13px] text-kd-on-navy-muted">
                      {fmt(o.kw, 1)} kW installed · {fmt(o.lph)} L/h in winter
                    </p>
                  </a>
                ))
              ) : (
                <a href="#homes" className="rounded-[14px] border border-white/15 p-4 transition-colors hover:border-kd-orange sm:col-span-2">
                  <p className="kd-mono text-[11px] text-kd-eyebrow-dark">Domestic</p>
                  <p className="mt-1.5 font-display text-2xl font-extrabold">A {daily <= 250 ? 200 : daily <= 400 ? 300 : 500} L tank heat pump</p>
                  <p className="mt-1 text-[13px] text-kd-on-navy-muted">Under 600 L a day, a domestic heat pump with storage does the job.</p>
                </a>
              )}
            </div>

            <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={cn(kdButton.primary, "mt-6 self-start")}>
              <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Send this to our engineers
            </a>
            <p className="mt-3 text-[12px] text-kd-on-navy-muted">
              A starting point. The final design adds storage for the morning peak, pumps, softening and backup.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Racold commercial ───────────────────────────────────────────────────── */

const Commercial = () => {
  const top = RACOLD_COMMERCIAL[RACOLD_COMMERCIAL.length - 1].litresPerHour;
  return (
    <section id="commercial" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Racold commercial · R HPWH"
          title="161 to 1,031 litres an hour, from one unit"
          lead="Packaged heat pumps for restaurants, gyms, hostels, salons and smaller hotels. Plumb straight into an insulated tank, link several for bigger loads."
        />
        <ol className="divide-y divide-kd-ink/10 border-y border-kd-ink/10">
          {RACOLD_COMMERCIAL.map((m) => (
            <li key={m.model} className="grid grid-cols-[64px_1fr] items-center gap-x-4 gap-y-3 py-5 md:grid-cols-[96px_1.1fr_1.6fr_auto] md:gap-x-8">
              <div className="row-span-2 grid h-16 w-16 place-items-center rounded-[12px] bg-kd-soft p-1.5 md:row-span-1 md:h-24 md:w-24">
                <img src={`${HP_IMG}/${m.image}.webp`} alt={`Racold ${m.model}`} loading="lazy" className="max-h-full w-auto object-contain mix-blend-multiply" />
              </div>
              <div>
                <p className="font-display text-xl font-extrabold text-kd-ink md:text-2xl">{m.kw} kW</p>
                <p className="kd-mono text-[11px] text-kd-ink/50">{m.model}</p>
              </div>
              <div className="col-start-2 md:col-start-auto">
                <div className="flex items-baseline justify-between text-[14px]">
                  <span className="font-semibold text-kd-ink">{fmt(m.litresPerHour)} L/h</span>
                  <span className="text-kd-ink/60">COP {m.cop.toFixed(2)}</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-kd-ink/[0.07]">
                  <div className="h-full rounded-full bg-kd-orange" style={{ width: `${(m.litresPerHour / top) * 100}%` }} />
                </div>
              </div>
              <ul className="col-start-2 flex flex-wrap gap-1.5 md:col-start-auto md:w-[260px] md:justify-end">
                <Chip>Up to {m.maxOutletC} °C</Chip>
                <Chip>{m.range[0]} to {m.range[1]} °C</Chip>
                <Chip>{m.refrigerant}</Chip>
                <Chip>{m.weightKg} kg</Chip>
              </ul>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[13px] text-kd-ink/55">
          Racold test conditions: 20/15 °C outdoor, water heated from 15 to 55 °C. Wired digital display on every model.
        </p>
      </div>
    </section>
  );
};

/* ── Homes ───────────────────────────────────────────────────────────────── */

const TanksToScale = () => {
  const H = 300;
  const s = (mm: number) => (mm / 2000) * (H - 30);
  const base = H - 20;
  let cursor = 70;
  const tanks = RACOLD_DOMESTIC.filter((t): t is typeof t & { tank: [number, number] } => !!t.tank).map((t) => {
    const w = s(t.tank[1]);
    const h = s(t.tank[0]);
    const x = cursor;
    cursor += w + 34;
    return { ...t, x, w, h };
  });
  const W = cursor;
  const person = s(1700);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full max-w-[460px]" role="img" aria-label="Racold 200, 300 and 500 litre tanks drawn to scale beside a 1.7 m person">
      <line x1={0} x2={W} y1={base} y2={base} className="stroke-kd-ink/20" />
      <g className="fill-kd-ink/15">
        <circle cx={28} cy={base - person + 13} r={13} />
        <rect x={14} y={base - person + 30} width={28} height={person - 30} rx={12} />
      </g>
      <text x={28} y={base + 14} textAnchor="middle" className="fill-kd-ink/45 font-mono text-[10px]">1.7 m</text>
      {tanks.map((t) => (
        <g key={t.litres}>
          <rect x={t.x} y={base - t.h} width={t.w} height={t.h} rx={t.w / 2.6} className="fill-white stroke-kd-ink/30" strokeWidth={1.5} />
          <rect x={t.x + t.w * 0.3} y={base - t.h + 26} width={t.w * 0.4} height={6} rx={3} className="fill-kd-red" />
          <text x={t.x + t.w / 2} y={base - t.h / 2} textAnchor="middle" className="fill-kd-ink font-display text-[15px] font-extrabold">{t.litres} L</text>
          <text x={t.x + t.w / 2} y={base + 14} textAnchor="middle" className="fill-kd-ink/45 font-mono text-[10px]">{(t.tank[0] / 1000).toFixed(2)} m</text>
        </g>
      ))}
    </svg>
  );
};

const RACOLD_FEATURES = [
  { title: "Titanium Plus tank", text: "Titanium-enamel lining shrugs off hard water and corrosion." },
  { title: "Heat pump + element", text: "Switch on the element for a fast top-up on busy mornings." },
  { title: "Intelligent controller", text: "Set the temperature and schedule shower times; wired remote included." },
  { title: "Up to 70% less power", text: "Racold's figure against a conventional electric water heater." },
];

const Homes = () => (
  <section id="homes" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading eyebrow="For homes" title="A tank in the utility, a small unit outside" />
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <div className="rounded-[18px] border border-kd-ink/10 bg-white p-5 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="kd-mono text-[11px] text-kd-red">Racold domestic heat pump</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-kd-ink">{RACOLD_DOMESTIC.map((t) => t.litres).join(" · ")} litres</p>
            </div>
            <span className="rounded-full bg-kd-orange/10 px-3 py-1 font-display text-sm font-extrabold text-kd-orange">COP {RACOLD_DOMESTIC_SPECS.cop.toFixed(2)}</span>
          </div>
          <div className="mt-6 grid items-end gap-6 sm:grid-cols-[1fr_auto]">
            <TanksToScale />
            <img src={`${HP_IMG}/racold-domestic.webp`} alt="Racold domestic heat pump with tank and outdoor unit" loading="lazy" className="mx-auto h-auto w-[150px]" />
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-2 text-[14px]">
            {RACOLD_DOMESTIC.map((t) => (
              <li key={t.litres} className="rounded-[10px] bg-kd-soft px-3 py-2.5">
                <span className="flex items-baseline justify-between gap-2">
                  <strong className="font-display text-kd-ink">{t.litres} L</strong>
                  {t.price ? (
                    <strong className="font-display text-kd-orange">
                      {price(t.price)} <span className="text-[11px] font-semibold text-kd-ink/45">incl. GST</span>
                    </strong>
                  ) : (
                    <span className="text-[12px] text-kd-ink/45">Price on request</span>
                  )}
                </span>
                <span className="text-kd-ink/60">{t.family}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {RACOLD_FEATURES.map((f) => (
              <div key={f.title}>
                <p className="font-display font-bold text-kd-ink">{f.title}</p>
                <p className="mt-0.5 text-[14px] text-kd-ink/65">{f.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-2 text-[13px] text-kd-ink/60">
            <ShieldCheck className="h-4 w-4 text-kd-green" aria-hidden="true" />
            Warranty: {RACOLD_DOMESTIC_SPECS.warranty.product} yr product · {RACOLD_DOMESTIC_SPECS.warranty.compressor} yr compressor ·{" "}
            {RACOLD_DOMESTIC_SPECS.warranty.tank} yr tank. {RACOLD_DOMESTIC_SPECS.copNote}
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:gap-6">
          <div className="relative overflow-hidden rounded-[18px] bg-kd-orange p-6 text-white md:p-8">
            <p className="kd-mono text-[11px] text-white/80">Sun Stellar · current offer</p>
            <p className="mt-2 font-display text-3xl font-extrabold leading-tight md:text-4xl">300 L heat pump</p>
            <p className="mt-1 font-display text-2xl font-extrabold">₹1,30,000 <span className="text-base font-semibold text-white/80">+ GST</span></p>
            <ul className="mt-5 grid grid-cols-2 gap-2 text-[14px]">
              {["140 L/h heating", "COP 4.0+", "Digital temperature control", "5-year warranty"].map((f) => (
                <li key={f} className="rounded-[10px] bg-white/15 px-3 py-2">{f}</li>
              ))}
            </ul>
            <a
              href={whatsappLink("Hi, I'm interested in the Sun Stellar 300 L heat pump offer.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-[10px] bg-white px-5 py-3 text-[15px] font-semibold text-kd-ink hover:bg-white/90"
            >
              <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Ask about this offer
            </a>
            <p className="mt-4 text-[13px] text-white/80">Sun Stellar also comes in 200 L and 500 L.</p>
          </div>

          <div className="rounded-[18px] border border-kd-ink/10 bg-white p-6 md:p-8">
            <p className="kd-mono text-[11px] text-kd-blue">Inter Solar</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-kd-ink">Stainless-steel tank heat pumps</p>
            <p className="mt-2 text-[15px] text-kd-ink/65">
              200 L and 300 L models with an all-stainless tank for hard-water areas and coastal-grade corrosion resistance. Low maintenance,
              long life.
            </p>
          </div>

          <div className="rounded-[18px] border border-dashed border-kd-ink/20 p-6 md:p-8">
            <p className="font-display text-lg font-bold text-kd-ink">Not sure which?</p>
            <p className="mt-1 text-[15px] text-kd-ink/65">
              We'll check your bathrooms, water hardness and where the outdoor unit can go, then recommend one. Pairing it with a{" "}
              <Link to="/products/solar-water-heater" className="font-semibold text-kd-ink underline decoration-kd-orange underline-offset-4">
                solar water heater
              </Link>{" "}
              cuts the bill further.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ── Pool ────────────────────────────────────────────────────────────────── */

const Pool = () => (
  <section id="pool" className="scroll-mt-20 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <div className="grid items-center gap-8 overflow-hidden rounded-[18px] bg-[linear-gradient(135deg,hsl(var(--kd-sky)/0.16),hsl(var(--kd-sky)/0.04))] p-6 md:grid-cols-[1.1fr_0.9fr] md:p-12">
        <div>
          <Eyebrow tone="sky">Swimming pools</Eyebrow>
          <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.75rem)] text-kd-ink">Swim in December.</h2>
          <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-kd-ink/70">
            Racold pool heat pumps keep villa, hotel and resort pools warm through the North Indian winter at a COP of up to about 5, with
            corrosion-resistant heat exchangers built for chlorinated water. We size them on pool area, cover and the temperature you want.
          </p>
          <a
            href={whatsappLink("Hi, I'd like to heat a swimming pool with a heat pump.")}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(kdButton.dark, "mt-6")}
          >
            <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Size my pool heater
          </a>
        </div>
        <img src={`${HP_IMG}/racold-pool.webp`} alt="Racold swimming pool heat pump" loading="lazy" className="mx-auto h-auto w-full max-w-[340px] mix-blend-multiply" />
      </div>
    </div>
  </section>
);

/* ── UHA spec table ──────────────────────────────────────────────────────── */

const UhaSpecs = () => {
  const rows: { label: string; get: (m: (typeof UHA_MODELS)[number]) => string }[] = [
    { label: "Heating capacity", get: (m) => `${m.kw} kW` },
    { label: "Hot water (15 → 55 °C)", get: (m) => `${fmt(m.litresPerHour)} L/h` },
    { label: "Power input", get: (m) => `${m.inputKw} kW` },
    { label: "COP", get: (m) => m.cop.toFixed(2) },
    { label: "Running current", get: (m) => `${m.currentA} A` },
    { label: "Water flow / pressure drop", get: (m) => `${m.flowM3h} m³/h · ${m.wpdKpa} kPa` },
    { label: "Water connection", get: (m) => m.pipe },
    { label: "Compressors / fans", get: (m) => `${m.compressors} scroll / ${m.fans}` },
    { label: "Airflow", get: (m) => `${fmt(m.airflowM3h)} m³/h` },
    { label: "Refrigerant R410A", get: (m) => `${m.refrigerantKg} kg` },
    { label: "Sound", get: (m) => `${m.soundDb} dB(A)` },
    { label: "L × W × H", get: (m) => `${m.dims.join(" × ")} mm` },
    { label: "Net weight", get: (m) => `${m.weightKg} kg` },
    { label: "Price (incl. GST)", get: (m) => (m.price ? price(m.price) : "On request") },
  ];
  return (
    <section id="uha-specs" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Specifications"
          title="Daikin UHA, side by side"
          lead="380 V 3-phase. Rated at 20 °C dry bulb / 15 °C wet bulb outdoors, tank from 15 °C to 55 °C. Runs from −10 °C to 43 °C."
        />
        <div className="overflow-x-auto rounded-[14px] border border-kd-ink/10 bg-white">
          <table className="w-full min-w-[560px] text-left text-[14px]">
            <thead>
              <tr className="border-b border-kd-ink/10">
                <th scope="col" className="kd-mono px-4 py-3.5 text-[11px] font-normal text-kd-ink/50 md:px-6">Model</th>
                {UHA_MODELS.map((m) => (
                  <th key={m.model} scope="col" className="px-4 py-3.5 font-display text-base font-extrabold text-kd-ink md:px-6">{m.model}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-b border-kd-ink/[0.06] last:border-0">
                  <th scope="row" className="px-4 py-3 font-normal text-kd-ink/60 md:px-6">{r.label}</th>
                  {UHA_MODELS.map((m) => (
                    <td key={m.model} className="px-4 py-3 tabular-nums text-kd-ink md:px-6">{r.get(m)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

/* ── Projects & FAQ ──────────────────────────────────────────────────────── */

const Projects = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Installed by us"
        title="Hot water at hospitals and hotels we've built"
        aside={
          <Link to="/projects" className={kdButton.outline}>
            All projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      <div className="grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {HEAT_PUMP_PROJECTS.map((p) => (
          <ProjectCard key={p.name} project={p} tone="orange" />
        ))}
      </div>
    </div>
  </section>
);

const Faq = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
      <div>
        <Eyebrow tone="orange">FAQ</Eyebrow>
        <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">Heat pump questions, answered</h2>
      </div>
      <div className="border-t-2 border-kd-ink">
        {HEAT_PUMP_FAQS.map((f) => (
          <details key={f.q} className="group border-b border-border">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 font-display text-lg font-bold text-kd-ink [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus className="mt-1 h-5 w-5 flex-none text-kd-orange transition-transform group-open:rotate-45" aria-hidden="true" />
            </summary>
            <p className="-mt-1 pb-5 text-[15px] leading-relaxed text-kd-body md:text-base">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

/* ── Page ─────────────────────────────────────────────────────────────────── */

const HeatPump = () => {
  const jsonLd = useMemo(() => jsonLdString(buildHeatPumpJsonLd()), []);
  const url = abs(HEAT_PUMP_PATH);

  return (
    <>
      <Helmet>
        <title>{HEAT_PUMP_META.title}</title>
        <meta name="description" content={HEAT_PUMP_META.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={HEAT_PUMP_META.title} />
        <meta property="og:description" content={HEAT_PUMP_META.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(HEAT_PUMP_META.ogImage)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={HEAT_PUMP_META.title} />
        <meta name="twitter:description" content={HEAT_PUMP_META.description} />
        <script type="application/ld+json">{jsonLd}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Savings />
          <CentralPlant />
          <Sizer />
          <Commercial />
          <Homes />
          <Pool />
          <UhaSpecs />
          <Projects />
          <Faq />
          <YouTubeVideos category="heat_pump" title="Heat pumps in action" description="Installations and explainers from our team." />

          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <Eyebrow onDark>Replacing geysers or a boiler?</Eyebrow>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">Get a hot water audit, free</h2>
                  <p className="mt-3 max-w-xl text-kd-on-navy-muted">
                    We measure what you use today, size the heat pump and tank, and show the payback before you commit.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={`tel:${SITE.phoneAlt.tel}`} className={kdButton.primary}>
                    <Phone className="h-4 w-4" aria-hidden="true" /> Book a free survey
                  </a>
                  <a
                    href={whatsappLink("Hi, I'd like a quote for a heat pump water heater.")}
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

export default HeatPump;
