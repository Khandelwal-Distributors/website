import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Minus, Phone, Plus } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, ChipList, DashList, Eyebrow, SectionHeading, kdButton } from "@/components/kd";
import {
  BRAND_INFO,
  LOADS,
  MICROTEK,
  MICROTEK_FEATURES,
  MICROTEK_SERIES,
  OUR_PRICES,
  RANGE_BARS,
  SERIES,
  SIZING,
  STAB_FAQS,
  STAB_IMG,
  USES,
  type MicrotekModel,
  type StabBrand,
  type Use,
} from "@/data/stabilizers";
import { STABILIZERS_META, STABILIZERS_PATH, buildStabilizersJsonLd } from "@/seo/stabilizers";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const fmt = (n: number, digits = 0) => n.toLocaleString("en-IN", { maximumFractionDigits: digits, minimumFractionDigits: digits });
const inr = (n: number) => `₹${fmt(Math.round(n))}`;
const quoteLink = (what: string) => whatsappLink(`Hi, I'd like a price for ${what}.`);
const img = (name: string) => `${STAB_IMG}/${name}.jpg`;
const covers = (range: [number, number], lo: number, hi: number) => range[0] <= lo && range[1] >= hi;

interface Supply {
  lo: number;
  hi: number;
}

const BRAND_TONE: Record<StabBrand, string> = {
  Microtek: "text-kd-blue",
  "V-Guard": "text-kd-orange",
  Servokon: "text-kd-red",
  Bluebird: "text-kd-sky",
};

const Toggle = ({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) => (
  <button
    type="button"
    aria-pressed={on}
    onClick={onChange}
    className={cn(
      "rounded-full border px-3 py-1.5 text-[13px] font-semibold transition-colors",
      on ? "border-kd-ink bg-kd-ink text-white" : "border-kd-ink/15 text-kd-ink hover:border-kd-ink/40",
    )}
  >
    {on && <Check className="-ml-0.5 mr-1 inline h-3.5 w-3.5" aria-hidden="true" />}
    {label}
  </button>
);

/* ── Hero: your supply against each working range ────────────────────────── */

const V_MIN = 40;
const V_MAX = 320;

const RangeChart = ({ lo, hi }: Supply) => {
  const W = 560;
  const left = 168;
  const x = (v: number) => left + ((v - V_MIN) / (V_MAX - V_MIN)) * (W - left - 8);
  const rowH = 26;
  const top = 22;
  const H = top + RANGE_BARS.length * rowH + 8;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Working ranges of stabilizers against a supply of ${lo} to ${hi} volts`}>
      {[50, 100, 150, 200, 250, 300].map((v) => (
        <g key={v}>
          <line x1={x(v)} x2={x(v)} y1={top - 6} y2={H - 4} stroke="white" strokeOpacity="0.08" />
          <text x={x(v)} y={top - 10} textAnchor="middle" className="fill-kd-on-navy-muted font-mono" fontSize="9">
            {v} V
          </text>
        </g>
      ))}
      <rect x={x(lo)} y={top - 6} width={Math.max(2, x(hi) - x(lo))} height={H - top + 2} rx="3" className="fill-kd-sky" fillOpacity="0.14" />
      <line x1={x(lo)} x2={x(lo)} y1={top - 6} y2={H - 4} className="stroke-kd-sky" strokeWidth="1.5" />
      <line x1={x(hi)} x2={x(hi)} y1={top - 6} y2={H - 4} className="stroke-kd-sky" strokeWidth="1.5" />
      {RANGE_BARS.map((b, i) => {
        const y = top + i * rowH;
        const ok = covers(b.range, lo, hi);
        return (
          <g key={b.label} opacity={ok ? 1 : 0.42}>
            <text x={left - 8} y={y + 13} textAnchor="end" className="fill-white" fontSize="10.5">
              {b.label}
            </text>
            <rect x={x(b.range[0])} y={y + 4} width={x(b.range[1]) - x(b.range[0])} height="12" rx="6" className={ok ? "fill-kd-green" : "fill-white"} fillOpacity={ok ? 0.9 : 0.25} />
            <text x={x(b.range[0]) + 6} y={y + 13.5} className={ok ? "fill-white font-mono" : "fill-kd-on-navy-muted font-mono"} fontSize="8.5">
              {b.range[0]}–{b.range[1]}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const Slider = ({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (n: number) => void }) => (
  <label className="block">
    <span className="flex items-baseline justify-between">
      <span className="kd-mono text-[11px] text-kd-on-navy-muted">{label}</span>
      <span className="font-display text-lg font-extrabold tabular-nums text-white">{value} V</span>
    </span>
    <input type="range" min={min} max={max} step={5} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-1 w-full accent-[hsl(var(--kd-sky))]" />
  </label>
);

const Hero = ({ supply, setSupply }: { supply: Supply; setSupply: (s: Supply) => void }) => {
  const fit = MICROTEK.filter((m) => covers(m.range, supply.lo, supply.hi));
  const fitAc = fit.filter((m) => m.use === "ac").sort((a, b) => a.mrp - b.mrp)[0];
  const cheapest = Math.min(...MICROTEK.map((m) => m.mrp));
  return (
    <section className="relative overflow-hidden border-b border-kd-ink/10 bg-[radial-gradient(110%_90%_at_90%_0%,hsl(var(--kd-sky)/0.14),transparent_60%)]">
      <div className="container mx-auto grid items-center gap-10 px-4 pb-10 pt-8 md:pb-14 md:pt-14 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        <div>
          <nav aria-label="Breadcrumb" className="kd-mono mb-5 text-[11px] text-kd-ink/50">
            <Link to="/" className="hover:text-kd-ink">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="hover:text-kd-ink">Products</Link>
            <span className="mx-2">/</span>
            <span className="text-kd-blue">Stabilizers</span>
          </nav>
          <Eyebrow tone="blue">Voltage stabilizers · Microtek · V-Guard · Servokon · Bluebird</Eyebrow>
          <h1 className="kd-display text-[clamp(2.375rem,5.6vw,4.25rem)]">
            The supply drops to 150 V.
            <br />
            <span className="text-kd-blue">Your AC never notices.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-kd-body md:text-lg">
            A stabilizer holds the voltage your appliance sees steady, cuts it off when the supply goes beyond repair, and waits before restarting a compressor. Pick one by the
            appliance and by how low your supply really goes.
          </p>
          <dl className="mt-7 grid grid-cols-2 gap-x-6 border-y border-kd-ink/10 sm:grid-cols-[auto_auto_auto_auto] sm:justify-between">
            {[
              { v: inr(cheapest), l: "from, Microtek MRP" },
              { v: "50 V", l: "lowest working input" },
              { v: "15 kVA", l: "top of Servokon range" },
              { v: `${MICROTEK.length + SERIES.length}`, l: "models & series" },
            ].map((x) => (
              <div key={x.l} className="py-4 pr-2">
                <dd className="font-display text-[clamp(1.5rem,3.6vw,2.25rem)] font-extrabold leading-none tabular-nums text-kd-ink">{x.v}</dd>
                <dt className="mt-1 text-[13px] text-kd-body">{x.l}</dt>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#by-appliance" className={kdButton.dark}>
              Pick by appliance <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#our-prices" className={kdButton.outline}>
              Our prices
            </a>
          </div>
        </div>

        <BlueprintPanel className="p-4 sm:p-6 md:p-7">
          <div className="flex items-center justify-between gap-3">
            <span className="kd-mono text-[11px] text-kd-eyebrow-dark">Your supply vs. working range</span>
            <span className="kd-mono text-[11px] text-kd-on-navy-muted">drag the sliders</span>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Slider label="Lowest you see" value={supply.lo} min={50} max={220} onChange={(lo) => setSupply({ ...supply, lo })} />
            <Slider label="Highest you see" value={supply.hi} min={240} max={310} onChange={(hi) => setSupply({ ...supply, hi })} />
          </div>
          <div className="mt-4">
            <RangeChart lo={supply.lo} hi={supply.hi} />
          </div>
          <dl className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-[12px] bg-white/10">
            <div className="bg-kd-navy p-3">
              <dd className="text-[14px] font-bold text-white">
                {fit.length} of {MICROTEK.length} Microtek models
              </dd>
              <dt className="mt-0.5 text-[12px] text-kd-on-navy-muted">cover {supply.lo}–{supply.hi} V</dt>
            </div>
            <div className="bg-kd-navy p-3">
              <dd className="text-[14px] font-bold text-white">{fitAc ? `${fitAc.model}, ${inr(fitAc.mrp)}` : "Below every AC range"}</dd>
              <dt className="mt-0.5 text-[12px] text-kd-on-navy-muted">{fitAc ? "lowest-priced AC model that covers it" : "look at Servokon Shakti or a mainline unit"}</dt>
            </div>
          </dl>
        </BlueprintPanel>
      </div>
    </section>
  );
};

/* ── Our prices: 130 V AC stabilizers ────────────────────────────────────── */

const OurPrices = () => {
  const brands = [...new Set(OUR_PRICES.map((p) => p.brand))];
  return (
    <section id="our-prices" className="scroll-mt-20 bg-kd-soft py-12 md:py-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Our prices · GST included"
          title="AC stabilizers that work from 130 V"
          lead="Our selling price for 1.5 and 2 ton AC stabilizers that keep working down to 130 V, three brands side by side."
        />
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {brands.map((b) => {
            const rows = OUR_PRICES.filter((p) => p.brand === b);
            const first = rows[0];
            return (
              <article key={b} className="flex flex-col overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
                <div className="h-40 overflow-hidden bg-white p-4">
                  <img src={img(first.img)} alt={`${b} 130 V AC stabilizer`} loading="lazy" className="h-full w-full object-contain" />
                </div>
                <div className="flex flex-1 flex-col border-t border-kd-ink/10 p-5">
                  <p className={cn("kd-mono text-[11px]", BRAND_TONE[b])}>
                    {b} · {first.range ? `${first.range[0]}–${first.range[1]} V` : `from ${first.lowV} V`}
                  </p>
                  <p className="mt-1 text-[14px] text-kd-body">{first.note}</p>
                  <ul className="mt-4 grid gap-2">
                    {rows.map((p) => (
                      <li key={p.kva} className="flex items-center justify-between gap-3 rounded-[10px] bg-kd-soft px-4 py-3">
                        <span>
                          <span className="block font-display text-[15px] font-extrabold text-kd-ink">{p.kva} kVA</span>
                          <span className="text-[12px] text-kd-body">AC up to {p.ton} ton</span>
                        </span>
                        <span className="text-right">
                          <span className="block font-display text-xl font-extrabold tabular-nums text-kd-ink">{inr(p.price)}</span>
                          <a href={quoteLink(`the ${b} ${p.kva} kVA 130 V stabilizer at ${inr(p.price)}`)} target="_blank" rel="noopener noreferrer" className="text-[12px] font-semibold text-kd-blue hover:underline">
                            Order on WhatsApp →
                          </a>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-3 text-[12px] text-kd-body">Prices include GST. Other ranges and capacities: see below, or ask us.</p>
      </div>
    </section>
  );
};

/* ── By appliance ────────────────────────────────────────────────────────── */

const MicrotekSeriesCard = ({ series, models }: { series: MicrotekModel["series"]; models: MicrotekModel[] }) => {
  const s = MICROTEK_SERIES[series];
  const lo = Math.min(...models.map((m) => m.range[0]));
  const hi = Math.max(...models.map((m) => m.range[1]));
  const amps = [...new Set(models.map((m) => m.amps))].sort((a, b) => a - b);
  const from = Math.min(...models.map((m) => m.mrp));
  return (
    <article className="flex flex-col overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
      <div className="h-44 overflow-hidden bg-white p-4">
        <img src={img(s.img)} alt={`Microtek ${s.label} stabilizer`} loading="lazy" className="h-full w-full object-contain" />
      </div>
      <div className="flex flex-1 flex-col border-t border-kd-ink/10 p-5">
        <p className={cn("kd-mono text-[11px]", BRAND_TONE.Microtek)}>Microtek · {models.length} models · priced</p>
        <h3 className="mt-1 font-display text-lg font-extrabold text-kd-ink">{s.label}</h3>
        <p className="mt-1 text-[14px] text-kd-body">{s.note}.</p>
        <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-kd-ink/10 pt-3">
          <div>
            <dt className="kd-mono text-[10px] text-kd-ink/45">Range</dt>
            <dd className="text-[13px] font-semibold text-kd-ink">{lo}–{hi} V</dd>
          </div>
          <div>
            <dt className="kd-mono text-[10px] text-kd-ink/45">Capacity</dt>
            <dd className="text-[13px] font-semibold text-kd-ink">{amps.join(", ")} A</dd>
          </div>
          <div>
            <dt className="kd-mono text-[10px] text-kd-ink/45">Warranty</dt>
            <dd className="text-[13px] font-semibold text-kd-ink">{models[0].warranty}</dd>
          </div>
        </dl>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <p>
            <span className="kd-mono block text-[10px] text-kd-ink/45">from</span>
            <span className="font-display text-xl font-extrabold tabular-nums text-kd-ink">{inr(from)}</span>
            <span className="ml-1 text-[11px] font-semibold text-kd-body">MRP</span>
          </p>
          <a href="#price-list" className="text-[13px] font-semibold text-kd-blue hover:underline">
            All {models.length} prices →
          </a>
        </div>
      </div>
    </article>
  );
};

const SeriesCard = ({ s }: { s: (typeof SERIES)[number] }) => (
  <article className="flex flex-col overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
    <div className="h-44 overflow-hidden bg-white p-4">
      <img src={img(s.img)} alt={s.name} loading="lazy" className="h-full w-full object-contain" />
    </div>
    <div className="flex flex-1 flex-col border-t border-kd-ink/10 p-5">
      <p className={cn("kd-mono text-[11px]", BRAND_TONE[s.brand])}>
        {s.brand}
        {s.range ? ` · ${s.range[0]}–${s.range[1]} V` : s.lowestV ? ` · from ${s.lowestV} V` : ""}
        {s.capacity ? ` · ${s.capacity}` : ""}
      </p>
      <h3 className="mt-1 font-display text-lg font-extrabold text-kd-ink">{s.name}</h3>
      <DashList items={s.features} className="text-[14px]" />
      {s.models.length > 0 && <ChipList items={s.models} className="mt-4" />}
      {s.note && <p className="mt-2 text-[12px] text-kd-body">{s.note}.</p>}
      <div className="mt-auto flex items-end justify-between gap-3 pt-4">
        <p>
          <span className="kd-mono block text-[10px] text-kd-ink/45">warranty</span>
          <span className="text-[14px] font-bold text-kd-ink">{s.warranty}</span>
        </p>
        <a href={quoteLink(s.name)} target="_blank" rel="noopener noreferrer" className="text-[13px] font-semibold text-kd-blue hover:underline">
          Get a price →
        </a>
      </div>
    </div>
  </article>
);

const ByAppliance = () => {
  const [use, setUse] = useState<Use>("ac");
  const u = USES.find((x) => x.id === use)!;
  const microtek = MICROTEK.filter((m) => m.use === use);
  const microSeries = [...new Set(microtek.map((m) => m.series))];
  const others = SERIES.filter((s) => s.uses.includes(use));
  return (
    <section id="by-appliance" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="By appliance"
          title="What are you protecting?"
          lead="Each maker builds for the load: a compressor needs a delay, a TV needs spike filtering, a whole house needs an MCB and a bypass. Microtek prints prices; for the others, ask us for ours."
        />
        <div role="tablist" aria-label="Appliance" className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:mb-8 md:flex-wrap md:px-0">
          {USES.map((x) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={use === x.id}
              onClick={() => setUse(x.id)}
              className={cn(
                "flex-none rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors",
                use === x.id ? "border-kd-ink bg-kd-ink text-white" : "border-kd-ink/15 bg-white text-kd-ink hover:border-kd-ink/40",
              )}
            >
              {x.label}
            </button>
          ))}
        </div>
        <p className="mb-6 max-w-2xl text-[15px] text-kd-body">{u.blurb}</p>
        <div className="grid gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
          {microSeries.map((s) => (
            <MicrotekSeriesCard key={s} series={s} models={microtek.filter((m) => m.series === s)} />
          ))}
          {others.map((s) => (
            <SeriesCard key={s.id} s={s} />
          ))}
        </div>
      </div>
    </section>
  );
};

/* ── Microtek price list ─────────────────────────────────────────────────── */

const MiniRange = ({ range, supply }: { range: [number, number]; supply: Supply }) => {
  const x = (v: number) => ((v - V_MIN) / (V_MAX - V_MIN)) * 100;
  const ok = covers(range, supply.lo, supply.hi);
  return (
    <div className="relative h-2.5 w-full rounded-full bg-kd-chip" aria-hidden="true">
      <div className="absolute inset-y-0 bg-kd-sky/25" style={{ left: `${x(supply.lo)}%`, width: `${x(supply.hi) - x(supply.lo)}%` }} />
      <div className={cn("absolute inset-y-0.5 rounded-full", ok ? "bg-kd-green" : "bg-kd-ink/30")} style={{ left: `${x(range[0])}%`, width: `${x(range[1]) - x(range[0])}%` }} />
    </div>
  );
};

const PriceList = ({ supply }: { supply: Supply }) => {
  const [use, setUse] = useState<Use | "all">("all");
  const [onlyFit, setOnlyFit] = useState(false);
  const rows = MICROTEK.filter((m) => (use === "all" || m.use === use) && (!onlyFit || covers(m.range, supply.lo, supply.hi)));
  const microUses = USES.filter((u) => MICROTEK.some((m) => m.use === u.id));
  return (
    <section id="price-list" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Price list · Microtek MRP incl. GST"
          title="Every Microtek model, priced"
          lead="Microtek's printed MRP, taxes included. For our price, tap any model. The bar shows each model's working range against the supply you set at the top."
          aside={<ChipList items={MICROTEK_FEATURES} />}
        />
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <Toggle on={use === "all"} onChange={() => setUse("all")} label="All" />
          {microUses.map((u) => (
            <Toggle key={u.id} on={use === u.id} onChange={() => setUse(u.id)} label={u.short} />
          ))}
          <span className="mx-1 hidden h-5 w-px bg-kd-ink/15 sm:block" />
          <Toggle on={onlyFit} onChange={() => setOnlyFit(!onlyFit)} label={`Covers ${supply.lo}–${supply.hi} V`} />
        </div>
        <div className="overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
          <div className="hidden grid-cols-[1.3fr_1.4fr_0.6fr_1.8fr_1fr_0.9fr] gap-4 border-b border-kd-ink/10 px-6 py-3 lg:grid">
            {["Model", "Working range", "Capacity", "For", "Warranty", "MRP"].map((h) => (
              <span key={h} className={cn("kd-mono text-[10px] text-kd-ink/45", h === "MRP" && "text-right")}>
                {h}
              </span>
            ))}
          </div>
          {rows.length === 0 && <p className="p-6 text-[15px] text-kd-body">No Microtek model in this group covers {supply.lo}–{supply.hi} V. Widen the sliders, or see the Servokon and Bluebird units above.</p>}
          {rows.map((m) => (
            <div key={m.model} className="grid grid-cols-2 items-center gap-x-4 gap-y-2 border-b border-kd-ink/10 px-5 py-4 last:border-0 lg:grid-cols-[1.3fr_1.4fr_0.6fr_1.8fr_1fr_0.9fr] lg:px-6">
              <div className="col-span-2 lg:col-span-1">
                <p className="font-display text-[15px] font-extrabold text-kd-ink">{m.model}</p>
                <p className="kd-mono text-[10px] text-kd-ink/45">{MICROTEK_SERIES[m.series].label}</p>
              </div>
              <div className="col-span-2 lg:col-span-1">
                <p className="mb-1 text-[13px] font-semibold tabular-nums text-kd-ink">
                  {m.range[0]}–{m.range[1]} V
                </p>
                <MiniRange range={m.range} supply={supply} />
              </div>
              <p className="text-[13px] font-semibold tabular-nums text-kd-ink">{m.amps} A</p>
              <p className="text-[13px] text-kd-body lg:order-none">{m.fits}</p>
              <p className="text-[13px] text-kd-body">{m.warranty}</p>
              <div className="text-right">
                <p className="font-display text-lg font-extrabold tabular-nums text-kd-ink">{inr(m.mrp)}</p>
                <a href={quoteLink(`Microtek ${m.model}`)} target="_blank" rel="noopener noreferrer" className="text-[12px] font-semibold text-kd-blue hover:underline">
                  Our price →
                </a>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[12px] text-kd-body">Source: Microtek automatic voltage stabilizer leaflet. Prices and ranges as printed by Microtek; subject to change.</p>
      </div>
    </section>
  );
};

/* ── Mainline sizer ──────────────────────────────────────────────────────── */

const Counter = ({ label, watts, value, max, onChange }: { label: string; watts: number; value: number; max: number; onChange: (n: number) => void }) => (
  <div className="flex items-center justify-between gap-3 border-b border-white/10 py-2.5 last:border-0">
    <div>
      <p className="text-[14px] font-semibold text-white">{label}</p>
      <p className="kd-mono text-[10px] text-kd-on-navy-muted">≈ {fmt(watts)} W each</p>
    </div>
    <div className="flex items-center rounded-[10px] border border-white/15">
      <button type="button" onClick={() => onChange(Math.max(0, value - 1))} className="grid h-9 w-9 place-items-center text-kd-on-navy hover:text-white" aria-label={`Fewer: ${label}`}>
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-6 text-center font-display text-base font-extrabold tabular-nums text-white">{value}</span>
      <button type="button" onClick={() => onChange(Math.min(max, value + 1))} className="grid h-9 w-9 place-items-center text-kd-on-navy hover:text-white" aria-label={`More: ${label}`}>
        <Plus className="h-4 w-4" />
      </button>
    </div>
  </div>
);

const MainlineSizer = () => {
  const [n, setN] = useState<Record<string, number>>({ ac15: 1, ac1: 0, ac2: 0, fridge: 1, tv: 1, washer: 1, microwave: 0, pump: 1, rooms: 4 });
  const watts = LOADS.reduce((s, l) => s + l.watts * (n[l.id] ?? 0), 0);
  const kva = (watts / SIZING.powerFactor) * SIZING.headroom / 1000;
  const amps = (kva * 1000) / SIZING.volts;
  const eml = MICROTEK.filter((m) => m.use === "mains" && m.amps >= amps).sort((a, b) => a.mrp - b.mrp)[0];
  const tier = [3, 5, 10].find((t) => t >= kva);
  return (
    <section id="mainline" className="scroll-mt-20 bg-kd-navy py-12 text-kd-on-navy md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          onDark
          eyebrow="Whole home · mainline sizer"
          title="How big a mainline stabilizer?"
          lead={`Add what runs at the same time. We take typical running watts, a ${SIZING.powerFactor} power factor and ${Math.round((SIZING.headroom - 1) * 100)} % headroom for motor starts. Check your nameplates; we confirm on site.`}
        />
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-10">
          <div className="rounded-[16px] border border-white/10 bg-white/5 px-5 py-2">
            {LOADS.map((l) => (
              <Counter key={l.id} label={l.label} watts={l.watts} value={n[l.id] ?? 0} max={l.max} onChange={(v) => setN({ ...n, [l.id]: v })} />
            ))}
          </div>
          <div className="flex flex-col gap-4">
            <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-[16px] bg-white/10">
              {[
                { v: `${fmt(watts)} W`, l: "running load" },
                { v: `${fmt(kva, 1)} kVA`, l: "stabilizer size" },
                { v: `${fmt(amps, 0)} A`, l: "at 230 V" },
              ].map((x) => (
                <div key={x.l} className="bg-kd-navy p-4">
                  <dd className="font-display text-[clamp(1.25rem,2.6vw,1.875rem)] font-extrabold tabular-nums text-white">{x.v}</dd>
                  <dt className="mt-0.5 text-[12px] text-kd-on-navy-muted">{x.l}</dt>
                </div>
              ))}
            </dl>
            <div className="rounded-[16px] bg-white p-5 text-kd-ink md:p-6">
              <p className="kd-mono text-[11px] text-kd-blue">What fits</p>
              <ul className="mt-3 grid gap-3">
                <li className="flex items-start justify-between gap-3 border-b border-kd-ink/10 pb-3">
                  <span>
                    <span className="block font-semibold">{eml ? `Microtek ${eml.model}` : "Microtek EML"}</span>
                    <span className="text-[13px] text-kd-body">{eml ? `${eml.amps} A, ${eml.range[0]}–${eml.range[1]} V` : "Largest EML is 25 A: too small for this load"}</span>
                  </span>
                  {eml && <span className="whitespace-nowrap font-display text-lg font-extrabold tabular-nums">{inr(eml.mrp)}</span>}
                </li>
                <li className="flex items-start justify-between gap-3 border-b border-kd-ink/10 pb-3">
                  <span>
                    <span className="block font-semibold">{tier ? `Servokon SKM mainline, ${tier} kVA class` : "Servokon, up to 15 kVA"}</span>
                    <span className="text-[13px] text-kd-body">
                      {tier ? "Double MCB, bypass, thermal protection. Shakti for supplies down to 50 V." : "Above 10 kVA: a larger Servokon or a three-phase servo unit. Talk to us."}
                    </span>
                  </span>
                  <a href={quoteLink(`a ${tier ?? 15} kVA mainline stabilizer`)} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-[13px] font-semibold text-kd-blue hover:underline">
                    Price →
                  </a>
                </li>
                <li className="flex items-start justify-between gap-3">
                  <span>
                    <span className="block font-semibold">{kva <= 10 ? `Bluebird copper, ${Math.ceil(kva)} kVA` : "Bluebird tops out at 10 kVA"}</span>
                    <span className="text-[13px] text-kd-body">Wall-mount, copper wound, input ranges down to 80 V.</span>
                  </span>
                  {kva <= 10 && (
                    <a href={quoteLink(`a ${Math.ceil(kva)} kVA Bluebird stabilizer`)} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-[13px] font-semibold text-kd-blue hover:underline">
                      Price →
                    </a>
                  )}
                </li>
              </ul>
            </div>
            <p className="text-[12px] text-kd-on-navy-muted">
              Running watts are typical figures, not your appliances' ratings. Geysers and heaters are resistive and usually left off the stabilized circuit.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── How it works ────────────────────────────────────────────────────────── */

const TRACE = [228, 214, 196, 182, 171, 160, 152, 141, 128, 122, 136, 158, 176, 198, 220, 241, 262, 278, 291, 286, 268, 250, 236, 230];

const HowItWorks = () => {
  const W = 560;
  const H = 200;
  const y = (v: number) => H - 20 - ((v - 100) / (310 - 100)) * (H - 40);
  const step = (W - 40) / (TRACE.length - 1);
  const pts = TRACE.map((v, i) => `${30 + i * step},${y(v)}`).join(" ");
  const LOW = 130;
  const HIGH = 290;
  const off = TRACE.map((v, i) => ({ v, i })).filter((p) => p.v < LOW || p.v > HIGH);
  return (
    <section className="py-12 md:py-24">
      <div className="container mx-auto grid items-center gap-8 px-4 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div>
          <Eyebrow tone="blue">How it works</Eyebrow>
          <h2 className="kd-display text-[clamp(1.875rem,4vw,2.875rem)]">Three jobs, in this order</h2>
          <div className="mt-6 border-t-2 border-kd-ink">
            {[
              { t: "Correct", d: "Inside its working range, the stabilizer switches transformer taps (or drives a servo) to hand your appliance a steady voltage near 220 V." },
              { t: "Cut off", d: "Below the low cut or above the high cut, it disconnects the load rather than pass on a voltage it cannot fix." },
              { t: "Wait", d: "When power returns or comes back into range, a time delay holds the output off so the compressor's pressures can settle before it restarts." },
            ].map((x, i) => (
              <div key={x.t} className="grid grid-cols-[44px_1fr] gap-3 border-b border-border py-5">
                <span className="font-mono text-2xl font-semibold leading-none text-kd-blue">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-lg font-bold text-kd-ink">{x.t}</h3>
                  <p className="mt-1 text-[15px] text-kd-body">{x.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <BlueprintPanel className="p-4 sm:p-6 md:p-7">
          <span className="kd-mono text-[11px] text-kd-eyebrow-dark">An evening on a weak feeder, 130–290 V unit</span>
          <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 h-auto w-full" role="img" aria-label="Input voltage wandering between 122 and 291 volts while output stays near 220 volts, cutting off outside 130 to 290 volts">
            {[150, 200, 250, 300].map((v) => (
              <text key={v} x="24" y={y(v) + 3} textAnchor="end" className="fill-kd-on-navy-muted font-mono" fontSize="9">
                {v}
              </text>
            ))}
            <line x1="30" x2={W - 10} y1={y(LOW)} y2={y(LOW)} className="stroke-kd-red" strokeDasharray="4 4" />
            <line x1="30" x2={W - 10} y1={y(HIGH)} y2={y(HIGH)} className="stroke-kd-red" strokeDasharray="4 4" />
            <text x={W - 12} y={y(LOW) + 12} textAnchor="end" className="fill-kd-red font-mono" fontSize="9">low cut {LOW} V</text>
            <text x={W - 12} y={y(HIGH) - 5} textAnchor="end" className="fill-kd-red font-mono" fontSize="9">high cut {HIGH} V</text>
            {off.map((p) => (
              <rect key={p.i} x={30 + p.i * step - step / 2} y="10" width={step} height={H - 30} className="fill-kd-red" fillOpacity="0.12" />
            ))}
            <polyline points={pts} fill="none" stroke="white" strokeOpacity="0.55" strokeWidth="2" />
            {TRACE.map((v, i) =>
              v < LOW || v > HIGH ? null : (
                <line
                  key={i}
                  x1={Math.max(30, 30 + i * step - step / 2)}
                  x2={Math.min(W - 10, 30 + i * step + step / 2)}
                  y1={y(220)}
                  y2={y(220)}
                  className="stroke-kd-green"
                  strokeWidth="2.5"
                />
              ),
            )}
          </svg>
          <div className="mt-3 flex flex-wrap gap-4 text-[12px] text-kd-on-navy-muted">
            <span className="flex items-center gap-2"><i className="h-0.5 w-5 bg-white/60" /> supply</span>
            <span className="flex items-center gap-2"><i className="h-0.5 w-5 bg-kd-green" /> to your appliance</span>
            <span className="flex items-center gap-2"><i className="h-3 w-3 rounded-sm bg-kd-red/30" /> cut off</span>
          </div>
        </BlueprintPanel>
      </div>
    </section>
  );
};

/* ── Brands ──────────────────────────────────────────────────────────────── */

const Brands = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading eyebrow="Brands we supply" title="Four makers, one counter" lead="We supply and fit all four, so we can recommend by your supply and your appliance rather than by the brand on the shelf." />
      <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
        {(Object.keys(BRAND_INFO) as StabBrand[]).map((b) => (
          <div key={b} className="overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
            <div className="h-40 overflow-hidden bg-white p-4">
              <img src={img(BRAND_INFO[b].img)} alt={`${b} stabilizers`} loading="lazy" className="h-full w-full object-contain" />
            </div>
            <div className="border-t border-kd-ink/10 p-5">
              <h3 className={cn("font-display text-xl font-extrabold", BRAND_TONE[b])}>{b}</h3>
              <p className="mt-2 text-[14px] text-kd-body">{BRAND_INFO[b].line}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ── FAQ ─────────────────────────────────────────────────────────────────── */

const Faq = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
      <div>
        <Eyebrow tone="blue">FAQ</Eyebrow>
        <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">Stabilizer questions, answered</h2>
      </div>
      <div className="border-t-2 border-kd-ink">
        {STAB_FAQS.map((f) => (
          <details key={f.q} className="group border-b border-border">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 font-display text-lg font-bold text-kd-ink [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus className="mt-1 h-5 w-5 flex-none text-kd-blue transition-transform group-open:rotate-45" aria-hidden="true" />
            </summary>
            <p className="-mt-1 pb-5 text-[15px] leading-relaxed text-kd-body md:text-base">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

/* ── Page ─────────────────────────────────────────────────────────────────── */

const Stabilizers = () => {
  const jsonLd = useMemo(() => jsonLdString(buildStabilizersJsonLd()), []);
  const url = abs(STABILIZERS_PATH);
  const [supply, setSupply] = useState<Supply>({ lo: 150, hi: 270 });

  return (
    <>
      <Helmet>
        <title>{STABILIZERS_META.title}</title>
        <meta name="description" content={STABILIZERS_META.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={STABILIZERS_META.title} />
        <meta property="og:description" content={STABILIZERS_META.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(STABILIZERS_META.ogImage)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={STABILIZERS_META.title} />
        <meta name="twitter:description" content={STABILIZERS_META.description} />
        <script type="application/ld+json">{jsonLd}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero supply={supply} setSupply={setSupply} />
          <OurPrices />
          <ByAppliance />
          <PriceList supply={supply} />
          <MainlineSizer />
          <HowItWorks />
          <Brands />
          <Faq />

          <section className="pb-12 md:pb-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <Eyebrow onDark>Not sure what your supply does?</Eyebrow>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">Send us a photo of the AC's nameplate</h2>
                  <p className="mt-3 max-w-xl text-kd-on-navy-muted">
                    Tell us the lowest voltage you have seen and what you want to protect. We'll suggest a model from each brand with our price, and fit it.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={quoteLink("a voltage stabilizer")} target="_blank" rel="noopener noreferrer" className={kdButton.primary}>
                    <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> WhatsApp us
                  </a>
                  <a href={`tel:${SITE.phone.tel}`} className={kdButton.ghost}>
                    <Phone className="h-4 w-4" aria-hidden="true" /> {SITE.phone.display}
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

export default Stabilizers;
