import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ExternalLink, Minus, Phone, Plus } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import YouTubeVideos from "@/components/YouTubeVideos";
import ProjectCard from "@/components/projects/ProjectCard";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, Chip, Eyebrow, SectionHeading, StepRow, kdButton } from "@/components/kd";
import {
  BRANDS,
  CHILLER_FAQS,
  CHILLER_IMG,
  CHILLER_SERIES,
  CHW_M3H_PER_TR,
  COMPRESSORS,
  CW_M3H_PER_TR,
  KW_PER_TR,
  PFS_B,
  PLANT_SCOPE,
  PLANT_USES,
  TOWER_FACTOR,
  coversLoad,
  seriesRange,
  type ChillerBrand,
  type ChillerSeries,
  type Compressor,
  type Cooling,
  type PlantUseId,
} from "@/data/chillers";
import { CHILLER_META, CHILLER_PATH, CHILLER_PROJECTS, buildChillerJsonLd } from "@/seo/chillers";
import { AHU_PATH } from "@/seo/ahu";
import { VRV_PATH } from "@/seo/vrv";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const fmt = (n: number, digits = 0) => n.toLocaleString("en-IN", { maximumFractionDigits: digits, minimumFractionDigits: digits });
const quoteLink = (what: string) => whatsappLink(`Hi, I'd like a quote for ${what}.`);
const COMP_ORDER: Compressor[] = ["scroll", "screw", "centrifugal", "maglev"];
const COMP_BG: Record<Compressor, string> = { scroll: "bg-kd-green", screw: "bg-kd-sky", centrifugal: "bg-kd-blue", maglev: "bg-kd-orange" };
const COMP_TEXT: Record<Compressor, string> = { scroll: "text-kd-green", screw: "text-kd-sky", centrifugal: "text-kd-blue", maglev: "text-kd-orange" };
const COMP_FILL: Record<Compressor, string> = { scroll: "hsl(var(--kd-green))", screw: "hsl(var(--kd-sky))", centrifugal: "hsl(var(--kd-blue))", maglev: "hsl(var(--kd-orange))" };
const BRAND_ORDER: ChillerBrand[] = ["Daikin", "Kirloskar", "Blue Star"];

const rangeLabel = (r: [number | null, number]) => (r[0] === null ? `up to ${fmt(r[1])}` : `${fmt(r[0])}–${fmt(r[1])}`);

const Stepper = ({ label, value, onChange, min, max, step, unit }: { label: string; value: number; onChange: (n: number) => void; min: number; max: number; step: number; unit?: string }) => (
  <div>
    <span className="kd-mono text-[11px] text-kd-ink/50">{label}</span>
    <div className="mt-1.5 flex items-center justify-between rounded-[10px] border border-kd-ink/15 bg-white">
      <button type="button" onClick={() => onChange(Math.max(min, value - step))} className="grid h-10 w-9 flex-none place-items-center text-kd-ink/60 hover:text-kd-ink" aria-label={`Less ${label}`}>
        <Minus className="h-4 w-4" />
      </button>
      <span className="whitespace-nowrap font-display text-base font-extrabold tabular-nums text-kd-ink sm:text-lg">
        {fmt(value)}
        {unit && <span className="ml-1 text-[12px] font-semibold text-kd-ink/50">{unit}</span>}
      </span>
      <button type="button" onClick={() => onChange(Math.min(max, value + step))} className="grid h-10 w-9 flex-none place-items-center text-kd-ink/60 hover:text-kd-ink" aria-label={`More ${label}`}>
        <Plus className="h-4 w-4" />
      </button>
    </div>
  </div>
);

const Toggle = ({ on, onChange, label, dark }: { on: boolean; onChange: () => void; label: string; dark?: boolean }) => (
  <button
    type="button"
    aria-pressed={on}
    onClick={onChange}
    className={cn(
      "rounded-full border px-3 py-1.5 text-[13px] font-semibold transition-colors",
      dark
        ? on
          ? "border-white bg-white text-kd-ink"
          : "border-white/20 text-kd-on-navy hover:border-white/50"
        : on
          ? "border-kd-ink bg-kd-ink text-white"
          : "border-kd-ink/15 text-kd-ink hover:border-kd-ink/40",
    )}
  >
    {on && <Check className="-ml-0.5 mr-1 inline h-3.5 w-3.5" aria-hidden="true" />}
    {label}
  </button>
);

/* ── Hero: the chilled-water plant ───────────────────────────────────────── */

const Plant = ({ cooling }: { cooling: Cooling }) => {
  const water = cooling === "water";
  const pipe = (d: string, color: string, key: string) => (
    <g key={key}>
      <path d={d} fill="none" stroke={color} strokeOpacity="0.25" strokeWidth="6" />
      <path d={d} fill="none" stroke={color} strokeWidth="2" strokeDasharray="6 6" className="ch-flow" />
    </g>
  );
  const cold = "hsl(var(--kd-sky))";
  const warm = "hsl(var(--kd-orange))";
  return (
    <svg viewBox="0 0 380 240" className="w-full" role="img" aria-label={`${water ? "Water-cooled" : "Air-cooled"} chilled-water plant: chiller, pumps, ${water ? "cooling tower, " : ""}and air handlers in the building`}>
      <style>{`
        @keyframes ch-flow { to { stroke-dashoffset: -24; } }
        .ch-flow { animation: ch-flow 1.2s linear infinite; }
        @keyframes ch-fan { to { transform: rotate(360deg); } }
        .ch-fan { animation: ch-fan 1.6s linear infinite; transform-box: fill-box; transform-origin: center; }
        @media (prefers-reduced-motion: reduce) { .ch-flow, .ch-fan { animation: none; } }
      `}</style>
      {/* building with AHUs */}
      <rect x="230" y="40" width="140" height="190" fill="white" fillOpacity="0.04" stroke="white" strokeOpacity="0.3" />
      <text x="300" y="34" textAnchor="middle" className="fill-white/50 font-mono text-[8px]">BUILDING</text>
      {[70, 125, 180].map((y, i) => (
        <g key={y}>
          <line x1="230" y1={y + 22} x2="370" y2={y + 22} stroke="white" strokeOpacity="0.15" />
          <rect x="300" y={y - 4} width="52" height="20" rx="2" fill="hsl(var(--kd-navy))" stroke="white" strokeOpacity="0.6" />
          <text x="326" y={y + 9} textAnchor="middle" className="fill-white font-mono text-[7px]">
            {i === 0 ? "AHU" : i === 1 ? "FCU" : "TFA"}
          </text>
        </g>
      ))}
      {/* chilled water loop */}
      {pipe("M 150 160 L 270 160 L 270 66 L 300 66", cold, "s")}
      {pipe("M 300 136 L 285 136 L 285 196 L 150 196", warm, "r")}
      <line x1="270" y1="121" x2="300" y2="121" stroke={cold} strokeWidth="2" />
      <line x1="270" y1="176" x2="300" y2="176" stroke={cold} strokeWidth="2" />
      <text x="190" y="154" className="fill-[hsl(var(--kd-sky))] font-mono text-[8px]">7 °C</text>
      <text x="190" y="212" className="fill-[hsl(var(--kd-orange))] font-mono text-[8px]">12 °C</text>
      {/* chiller */}
      <rect x="40" y="148" width="110" height="60" rx="4" fill="hsl(var(--kd-sky) / 0.18)" stroke="hsl(var(--kd-sky))" />
      <text x="95" y="182" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">CHILLER</text>
      <circle cx="170" cy="196" r="7" fill="hsl(var(--kd-navy))" stroke="white" strokeOpacity="0.7" />
      <text x="170" y="226" textAnchor="middle" className="fill-white/50 font-mono text-[7px]">CHW PUMP</text>
      {water ? (
        <g>
          {/* cooling tower */}
          <path d="M 40 30 L 120 30 L 112 96 L 48 96 Z" fill="white" fillOpacity="0.06" stroke="white" strokeOpacity="0.6" />
          <g className="ch-fan">
            <ellipse cx="80" cy="30" rx="22" ry="5" fill="none" stroke="white" strokeOpacity="0.7" />
            <line x1="58" y1="30" x2="102" y2="30" stroke="white" strokeOpacity="0.7" />
          </g>
          <text x="80" y="66" textAnchor="middle" className="fill-white/70 font-mono text-[8px]">COOLING TOWER</text>
          {pipe("M 112 84 L 132 84 L 132 148", "hsl(var(--kd-green))", "cs")}
          {pipe("M 60 148 L 60 96", warm, "cr")}
          <text x="138" y="122" className="fill-[hsl(var(--kd-green))] font-mono text-[7px]">32 °C</text>
          <text x="16" y="122" className="fill-[hsl(var(--kd-orange))] font-mono text-[7px]">37 °C</text>
        </g>
      ) : (
        <g>
          {[62, 95, 128].map((x) => (
            <g key={x}>
              <circle cx={x} cy="140" r="11" fill="hsl(var(--kd-navy))" stroke="white" strokeOpacity="0.6" />
              <g className="ch-fan">
                <line x1={x - 9} y1="140" x2={x + 9} y2="140" stroke="white" strokeOpacity="0.7" />
                <line x1={x} y1="131" x2={x} y2="149" stroke="white" strokeOpacity="0.7" />
              </g>
            </g>
          ))}
          {[62, 95, 128].map((x) => (
            <path key={`h${x}`} d={`M ${x} 124 q 6 -12 0 -24 q -6 -12 0 -24`} fill="none" stroke={warm} strokeOpacity="0.6" strokeDasharray="3 3" className="ch-flow" />
          ))}
          <text x="95" y="64" textAnchor="middle" className="fill-white/60 font-mono text-[8px]">HEAT TO OUTSIDE AIR</text>
        </g>
      )}
    </svg>
  );
};

const Hero = () => {
  const [cooling, setCooling] = useState<Cooling>("water");
  const maxTr = Math.max(...CHILLER_SERIES.map((s) => seriesRange(s)?.max ?? 0));
  const minTr = Math.min(...CHILLER_SERIES.map((s) => seriesRange(s)?.min ?? Infinity));
  return (
    <section className="relative overflow-hidden border-b border-kd-ink/10 bg-[radial-gradient(110%_90%_at_90%_0%,hsl(var(--kd-blue)/0.12),transparent_60%)]">
      <div className="container mx-auto grid items-center gap-10 px-4 pb-10 pt-8 md:pb-14 md:pt-14 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <div>
          <nav aria-label="Breadcrumb" className="kd-mono mb-5 text-[11px] text-kd-ink/50">
            <Link to="/" className="hover:text-kd-ink">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="hover:text-kd-ink">Products</Link>
            <span className="mx-2">/</span>
            <span className="text-kd-blue">Chillers</span>
          </nav>
          <Eyebrow tone="blue">Chillers · Daikin, Kirloskar, Blue Star</Eyebrow>
          <h1 className="kd-display text-[clamp(2.375rem,5.6vw,4.25rem)]">
            One plant.
            <br />
            <span className="text-kd-blue">The whole campus cool.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-kd-body md:text-lg">
            A chiller makes cold water and pumps it through the building to air handlers and fan coils. It's how hospitals, factories, malls and campuses cool
            hundreds of thousands of square feet from one plant room, around the clock.
          </p>
          <dl className="mt-7 grid grid-cols-2 border-y border-kd-ink/10 sm:grid-cols-4">
            {[
              { v: `${fmt(minTr)}–${fmt(maxTr)}`, l: "TR across the range" },
              { v: `${BRANDS.length}`, l: "chiller makers" },
              { v: `${CHILLER_SERIES.length}`, l: "series to choose from" },
              { v: `${CHILLER_PROJECTS.length}`, l: "chiller projects" },
            ].map((x) => (
              <div key={x.l} className="py-4 pr-2">
                <dd className="font-display text-[clamp(1.5rem,3.6vw,2.25rem)] font-extrabold leading-none tabular-nums text-kd-ink">{x.v}</dd>
                <dt className="mt-1 text-[13px] text-kd-body">{x.l}</dt>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#finder" className={kdButton.dark}>
              Find a chiller for my load <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#plant" className={kdButton.outline}>
              Size the plant
            </a>
          </div>
        </div>

        <BlueprintPanel className="p-4 sm:p-6 md:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="kd-mono text-[11px] text-kd-eyebrow-dark">Chilled-water plant</span>
            <div role="tablist" aria-label="Condenser type" className="flex gap-1 rounded-[10px] bg-white/5 p-1">
              {(["water", "air"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={cooling === c}
                  onClick={() => setCooling(c)}
                  className={cn("rounded-[7px] px-3 py-1.5 text-[13px] font-semibold transition-colors", cooling === c ? "bg-white text-kd-ink" : "text-kd-on-navy hover:text-white")}
                >
                  {c === "water" ? "Water-cooled" : "Air-cooled"}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <Plant cooling={cooling} />
          </div>
          <p className="mt-3 text-[13px] leading-relaxed text-kd-on-navy-muted">
            {cooling === "water"
              ? "The chiller dumps its heat into condenser water, and a cooling tower throws it to the sky. More efficient, but it needs a tower, condenser pumps and treated make-up water."
              : "Fans blow outside air across the condenser coils. No tower, no condenser pumps, no water bill: the chiller sits on the roof. It uses more power on a hot afternoon."}
          </p>
        </BlueprintPanel>
      </div>
    </section>
  );
};

/* ── Range finder: every series on one log scale ─────────────────────────── */

const LOG_MIN = Math.log10(2);
const LOG_MAX = Math.log10(3000);
const xPct = (tr: number) => ((Math.log10(Math.max(2, tr)) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * 100;
const TICKS = [2, 10, 50, 100, 500, 1000, 2700];

const Finder = () => {
  const [tr, setTr] = useState(250);
  const [cooling, setCooling] = useState<Cooling | "any">("any");
  const [brand, setBrand] = useState<ChillerBrand | "all">("all");
  const sliderPos = (Math.log10(tr) - LOG_MIN) / (LOG_MAX - LOG_MIN);
  const series = CHILLER_SERIES.filter((s) => brand === "all" || s.brand === brand);
  const matches = series.filter((s) => coversLoad(s, tr, cooling === "any" ? undefined : cooling));

  return (
    <section id="finder" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Range finder"
          title={`Every chiller we supply, on one scale`}
          lead="Each bar is a series, from the makers' own published ranges. Drag to your load and see which series make a single chiller that size."
        />
        <div className="rounded-[16px] border border-kd-ink/10 bg-kd-soft p-4 md:p-7">
          <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="tr-slider" className="kd-mono text-[11px] text-kd-ink/50">
                  Load per chiller
                </label>
                <span className="font-display text-2xl font-extrabold tabular-nums text-kd-ink">
                  {fmt(tr)} <span className="text-[13px] font-semibold text-kd-ink/50">TR · {fmt(tr * KW_PER_TR)} kW</span>
                </span>
              </div>
              <input
                id="tr-slider"
                type="range"
                min={0}
                max={1000}
                value={Math.round(sliderPos * 1000)}
                onChange={(e) => {
                  const v = 10 ** (LOG_MIN + (Number(e.target.value) / 1000) * (LOG_MAX - LOG_MIN));
                  setTr(v < 20 ? Math.round(v) : v < 200 ? Math.round(v / 5) * 5 : Math.round(v / 10) * 10);
                }}
                className="mt-2 w-full accent-[hsl(var(--kd-blue))]"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(["any", "water", "air"] as const).map((c) => (
                <Toggle key={c} on={cooling === c} onChange={() => setCooling(c)} label={c === "any" ? "Any condenser" : c === "water" ? "Water-cooled" : "Air-cooled"} />
              ))}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {(["all", ...BRAND_ORDER] as const).map((b) => (
              <Toggle key={b} on={brand === b} onChange={() => setBrand(b)} label={b === "all" ? "All makers" : b} />
            ))}
          </div>

          {/* chart */}
          <div className="relative mt-6 overflow-x-auto">
            <div className="min-w-[640px]">
              <div className="relative ml-[170px] h-5">
                {TICKS.map((t) => (
                  <span key={t} className="kd-mono absolute -translate-x-1/2 text-[10px] text-kd-ink/50" style={{ left: `${xPct(t)}%` }}>
                    {fmt(t)}
                  </span>
                ))}
              </div>
              <div className="relative">
                <div className="pointer-events-none absolute bottom-0 top-0 z-10 ml-[170px] w-[calc(100%-170px)]">
                  <div className="absolute bottom-0 top-0 w-0.5 bg-kd-ink" style={{ left: `${xPct(tr)}%` }} />
                </div>
                {BRAND_ORDER.filter((b) => brand === "all" || brand === b).map((b) => (
                  <div key={b} className="border-t border-kd-ink/10 py-2">
                    <p className="kd-mono mb-1 text-[10px] text-kd-ink/50">{b}</p>
                    {series
                      .filter((s) => s.brand === b)
                      .map((s) => {
                        const hit = matches.includes(s);
                        const entries = (Object.entries(s.range) as [Cooling, [number | null, number]][]).filter(([c]) => cooling === "any" || c === cooling);
                        return (
                          <a key={s.id} href={`#${s.id}`} className="group flex h-7 items-center">
                            <span className={cn("w-[170px] flex-none truncate pr-3 text-[12px]", hit ? "font-bold text-kd-ink" : "text-kd-body")}>{s.name}</span>
                            <span className="relative h-full flex-1">
                              {TICKS.map((t) => (
                                <span key={t} className="absolute bottom-0 top-0 w-px bg-kd-ink/5" style={{ left: `${xPct(t)}%` }} />
                              ))}
                              {entries.map(([c, [min, max]]) => (
                                <span
                                  key={c}
                                  title={`${c}-cooled ${rangeLabel([min, max])} TR`}
                                  className={cn("absolute rounded-full transition-opacity", c === "water" ? "top-1.5 h-2.5" : "top-[18px] h-1.5", !hit && "opacity-35")}
                                  style={{ left: `${xPct(min ?? max * 0.4)}%`, width: `${Math.max(0.8, xPct(max) - xPct(min ?? max * 0.4))}%`, background: COMP_FILL[s.compressor], ...(min === null ? { maskImage: "linear-gradient(90deg, transparent, black 40%)" } : {}) }}
                                />
                              ))}
                              {!entries.length && <span className="absolute left-1 top-1.5 text-[11px] italic text-kd-ink/40">range on request</span>}
                            </span>
                          </a>
                        );
                      })}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-kd-body">
            {COMP_ORDER.map((c) => (
              <span key={c} className="flex items-center gap-1.5">
                <i className={cn("h-2 w-4 rounded-full", COMP_BG[c])} />
                {COMPRESSORS[c].label}
              </span>
            ))}
            <span className="flex items-center gap-1.5">
              <i className="h-2.5 w-4 rounded-full bg-kd-ink/40" /> water-cooled
            </span>
            <span className="flex items-center gap-1.5">
              <i className="h-1.5 w-4 rounded-full bg-kd-ink/40" /> air-cooled
            </span>
          </div>

          <div className="mt-5 border-t border-kd-ink/10 pt-4">
            <p className="text-[14px] text-kd-ink">
              <span className="font-bold">{matches.length}</span> series make a single {fmt(tr)} TR chiller
              {cooling !== "any" && ` (${cooling}-cooled)`}
              {matches.length ? ":" : "."}{" "}
              <span className="text-kd-body">{matches.map((s) => `${s.brand} ${s.name}`).join(", ")}</span>
            </p>
            {!matches.length && (
              <p className="mt-1 text-[13px] text-kd-body">
                {tr > 1000 ? "At this size a plant uses two or more chillers. Try the plant sizer below." : "Try the other condenser type, or a different maker."}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Compressor technologies ─────────────────────────────────────────────── */

const Technologies = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading eyebrow="Inside the chiller" title="Four ways to compress refrigerant" lead="The compressor decides the size range, the part-load efficiency and the service routine. Here's where each one fits." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {COMP_ORDER.map((c) => {
          const info = COMPRESSORS[c];
          const n = CHILLER_SERIES.filter((s) => s.compressor === c).length;
          return (
            <article key={c} className="flex flex-col rounded-[16px] border border-kd-ink/10 bg-white p-5">
              <span className={cn("h-1.5 w-12 rounded-full", COMP_BG[c])} />
              <p className={cn("kd-mono mt-4 text-[11px]", COMP_TEXT[c])}>{info.band}</p>
              <h3 className="mt-1 font-display text-xl font-extrabold text-kd-ink">{info.label}</h3>
              <p className="mt-2 flex-1 text-[14px] leading-relaxed text-kd-body">{info.text}</p>
              <p className="mt-3 border-t border-kd-ink/10 pt-3 text-[13px] text-kd-ink">
                {n} series · {[...new Set(CHILLER_SERIES.filter((s) => s.compressor === c).map((s) => s.brand))].join(", ")}
              </p>
            </article>
          );
        })}
      </div>
      <div className="mt-6 grid items-center gap-6 rounded-[16px] border border-kd-ink/10 bg-white p-5 md:grid-cols-[280px_1fr] md:p-7">
        <img src={`${CHILLER_IMG}/daikin-single-screw.webp`} alt="Cutaway of a Daikin single-screw compressor with its main rotor and two star rotors" loading="lazy" className="mx-auto max-h-52 w-auto" />
        <div>
          <Eyebrow tone="blue">A closer look · Daikin PFS-B</Eyebrow>
          <h3 className="font-display text-xl font-extrabold text-kd-ink">The single screw</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-kd-body">
            One main screw with six grooves meshes with two eleven-tooth star rotors, one on each side. The two compressions balance each other, so the rotor isn't pushed
            sideways or end-on. Daikin rates bearing life at three to four times a twin screw, with lower noise and vibration. The star rotors are a composite
            ("silver shield"), so there's no metal-to-metal contact.
          </p>
        </div>
      </div>
    </div>
  </section>
);

/* ── Plant sizer ─────────────────────────────────────────────────────────── */

const PlantSizer = () => {
  const [mode, setMode] = useState<"area" | "tr">("area");
  const [area, setArea] = useState(150000);
  const [trIn, setTrIn] = useState(500);
  const [use, setUse] = useState<PlantUseId>("hospital");
  const [cooling, setCooling] = useState<Cooling>("water");
  const [spare, setSpare] = useState(true);

  const load = mode === "tr" ? trIn : area / PLANT_USES.find((u) => u.id === use)!.sqftPerTr;
  // Duty chillers: keep each at or under 500 TR for this sizer, at least two.
  const duty = Math.max(2, Math.ceil(load / 500));
  const each = load / duty;
  const total = duty + (spare ? 1 : 0);
  const pfs = cooling === "water" ? PFS_B.find((m) => m.tr >= each * 0.98) : undefined;
  const makers = CHILLER_SERIES.filter((s) => coversLoad(s, each, cooling));
  const chw = load * CHW_M3H_PER_TR;
  const cw = load * CW_M3H_PER_TR;

  return (
    <section id="plant" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Plant sizer"
          title="How big a plant, and what goes in it"
          lead="A first cut at the plant: chiller count with a standby, the water it moves and the tower it needs. Rules of thumb; the real figures come from a heat-load study."
        />
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-10">
          <div className="grid h-fit gap-5 rounded-[16px] border border-kd-ink/10 bg-kd-soft p-5 md:p-7">
            <div className="flex flex-wrap gap-1.5">
              <Toggle on={mode === "area"} onChange={() => setMode("area")} label="From floor area" />
              <Toggle on={mode === "tr"} onChange={() => setMode("tr")} label="I know the load" />
            </div>
            {mode === "area" ? (
              <>
                <Stepper label="Air-conditioned area" value={area} onChange={setArea} min={20000} max={2000000} step={10000} unit="sq ft" />
                <div>
                  <span className="kd-mono text-[11px] text-kd-ink/50">Building</span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {PLANT_USES.map((u) => (
                      <Toggle key={u.id} on={use === u.id} onChange={() => setUse(u.id)} label={u.label} />
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <Stepper label="Peak load" value={trIn} onChange={setTrIn} min={50} max={5000} step={25} unit="TR" />
            )}
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <span className="kd-mono text-[11px] text-kd-ink/50">Condenser</span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  <Toggle on={cooling === "water"} onChange={() => setCooling("water")} label="Water" />
                  <Toggle on={cooling === "air"} onChange={() => setCooling("air")} label="Air" />
                </div>
              </div>
              <div>
                <span className="kd-mono text-[11px] text-kd-ink/50">Standby chiller</span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  <Toggle on={spare} onChange={() => setSpare(true)} label="N + 1" />
                  <Toggle on={!spare} onChange={() => setSpare(false)} label="None" />
                </div>
              </div>
            </div>
          </div>

          <BlueprintPanel className="p-4 sm:p-6 md:p-7">
            <span className="kd-mono text-[11px] text-kd-eyebrow-dark">Your plant</span>
            <div className="mt-3 flex flex-wrap items-end gap-2" aria-hidden="true">
              {Array.from({ length: total }, (_, i) => (
                <div key={i} className={cn("grid h-14 w-20 place-items-center rounded-[6px] border text-[10px] font-mono", i < duty ? "border-kd-sky bg-kd-sky/20 text-white" : "border-dashed border-white/40 text-kd-on-navy-muted")}>
                  {i < duty ? `${fmt(each)} TR` : "STANDBY"}
                </div>
              ))}
              {cooling === "water" && (
                <div className="ml-2 grid h-14 w-16 place-items-center rounded-[6px] border border-kd-green/70 bg-kd-green/15 font-mono text-[9px] text-white">TOWER</div>
              )}
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-[12px] bg-white/10 sm:grid-cols-3">
              {[
                { v: `${fmt(load)} TR`, l: `peak load · ${fmt(load * KW_PER_TR)} kW` },
                { v: `${total} × ${fmt(each)} TR`, l: spare ? `${duty} running + 1 standby` : `${duty} running` },
                { v: `${fmt(chw)} m³/h`, l: "chilled water, 7 → 12 °C" },
                ...(cooling === "water"
                  ? [
                      { v: `${fmt(cw)} m³/h`, l: "condenser water" },
                      { v: `${fmt(load * TOWER_FACTOR)} TR`, l: "cooling tower (heat of compression included)" },
                    ]
                  : [{ v: "No tower", l: "heat goes straight to outside air" }]),
              ].map((x) => (
                <div key={x.l} className="bg-kd-navy p-3">
                  <dd className="font-display text-lg font-extrabold tabular-nums text-white">{x.v}</dd>
                  <dt className="text-[12px] leading-snug text-kd-on-navy-muted">{x.l}</dt>
                </div>
              ))}
            </dl>
            {pfs && (
              <div className="mt-4 rounded-[12px] bg-white/5 p-4 text-[13px] text-kd-on-navy-muted">
                <p className="kd-mono text-[10px] text-kd-eyebrow-dark">For example · Daikin PFS-B</p>
                <p className="mt-1">
                  <span className="font-bold text-white">{pfs.model}</span>: {pfs.tr} TR, {pfs.comp} compressor{pfs.comp > 1 ? "s" : ""}, {fmt(pfs.l)} × {fmt(pfs.w)} × {fmt(pfs.h)} mm, {fmt(pfs.op)} kg operating.
                  Leave about a tube length clear at one end for tube cleaning.
                </p>
              </div>
            )}
            <p className="mt-4 text-[13px] text-kd-on-navy-muted">
              {makers.length ? (
                <>
                  Single {fmt(each)} TR {cooling}-cooled chillers come in: <span className="text-white">{makers.map((s) => `${s.brand} ${s.name}`).join(", ")}</span>.
                </>
              ) : (
                `No series in our list makes a ${cooling}-cooled chiller of ${fmt(each)} TR; we'd split the load differently.`
              )}
            </p>
            <a href={quoteLink(`a ${fmt(load)} TR ${cooling}-cooled chiller plant`)} target="_blank" rel="noopener noreferrer" className={cn(kdButton.primary, "mt-4")}>
              <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Get this plant designed
            </a>
          </BlueprintPanel>
        </div>
      </div>
    </section>
  );
};

/* ── Brands and series ───────────────────────────────────────────────────── */

const SeriesCard = ({ s }: { s: ChillerSeries }) => (
  <article id={s.id} className="flex scroll-mt-24 flex-col overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
    <div className="grid h-44 place-items-center overflow-hidden border-b border-kd-ink/10 bg-white">
      <img src={s.image} alt={`${s.brand} ${s.name} chiller`} loading="lazy" className="max-h-44 w-auto object-contain" />
    </div>
    <div className="flex flex-1 flex-col p-5">
      <p className={cn("kd-mono flex items-center gap-1.5 text-[11px]", COMP_TEXT[s.compressor])}>
        <i className={cn("h-2 w-2 rounded-full", COMP_BG[s.compressor])} />
        {COMPRESSORS[s.compressor].label}
        {s.inverter && " · variable speed"}
      </p>
      <h3 className="mt-1 font-display text-xl font-extrabold text-kd-ink">
        {s.brand} {s.name}
      </h3>
      <p className="text-[13px] text-kd-body">{s.kind}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {(Object.entries(s.range) as [Cooling, [number | null, number]][]).map(([c, r]) => (
          <Chip key={c}>
            {s.coolingUnstated ? "" : `${c === "water" ? "Water" : "Air"} · `}
            {rangeLabel(r)} TR
          </Chip>
        ))}
        {!Object.keys(s.range).length && <Chip>Range on request</Chip>}
        {s.refrigerant && <Chip>{s.refrigerant}</Chip>}
      </div>
      <ul className="mt-3 grid gap-1.5 text-[13px] leading-snug text-kd-body">
        {s.points.map((p) => (
          <li key={p} className="grid grid-cols-[12px_1fr] gap-1.5">
            <span className="mt-[7px] h-1 w-1 rounded-full bg-kd-ink/40" />
            {p}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-kd-ink/10 pt-3">
        <span className="text-[11px] text-kd-ink/50">
          {s.source.startsWith("http") ? (
            <a href={s.source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-kd-ink">
              Maker's page <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : (
            `Source: ${s.source}`
          )}
        </span>
        <a href={quoteLink(`a ${s.brand} ${s.name} chiller`)} target="_blank" rel="noopener noreferrer" className="text-[13px] font-semibold text-kd-green hover:underline">
          Get a quote
        </a>
      </div>
    </div>
  </article>
);

const GroupCard = ({ list }: { list: ChillerSeries[] }) => {
  const head = list[0];
  const comps = [...new Set(list.map((s) => s.compressor))];
  return (
    <article className="flex flex-col overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-[320px_1fr]">
      <div className="grid h-44 place-items-center overflow-hidden border-b border-kd-ink/10 bg-white p-3 lg:h-auto lg:border-b-0 lg:border-r">
        <img src={head.image} alt={`${head.brand} ${list.map((s) => s.name).join(", ")} chillers`} loading="lazy" className="max-h-52 w-auto object-contain" />
      </div>
      <div className="p-5">
        <p className="kd-mono flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
          {comps.map((c) => (
            <span key={c} className={cn("flex items-center gap-1.5", COMP_TEXT[c])}>
              <i className={cn("h-2 w-2 rounded-full", COMP_BG[c])} />
              {COMPRESSORS[c].label}
            </span>
          ))}
        </p>
        <ul className="mt-2 divide-y divide-border">
          {list.map((s) => (
            <li key={s.id} id={s.id} className="grid scroll-mt-24 gap-2 py-3 sm:grid-cols-[1fr_auto] sm:items-start">
              <div className="min-w-0">
                <h3 className="font-display text-lg font-extrabold text-kd-ink">
                  {s.brand} {s.name}
                  {s.inverter && <span className="ml-2 align-middle text-[11px] font-semibold text-kd-orange">variable speed</span>}
                </h3>
                <p className="text-[13px] text-kd-body">
                  {s.kind}. {s.points.join(". ")}.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 sm:justify-end">
                {(Object.entries(s.range) as [Cooling, [number | null, number]][]).map(([c, r]) => (
                  <Chip key={c}>
                    {c === "water" ? "Water" : "Air"} · {rangeLabel(r)} TR
                  </Chip>
                ))}
                {s.refrigerant && <Chip>{s.refrigerant}</Chip>}
                <a href={quoteLink(`a ${s.brand} ${s.name} chiller`)} target="_blank" rel="noopener noreferrer" className="ml-1 text-[13px] font-semibold text-kd-green hover:underline">
                  Quote
                </a>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[11px] text-kd-ink/50">
          {head.source.startsWith("http") ? (
            <a href={head.source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-kd-ink">
              Maker's page <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : (
            `Source: ${head.source}`
          )}
        </p>
      </div>
    </article>
  );
};

const Brands = () => {
  const [brand, setBrand] = useState<ChillerBrand>("Daikin");
  const b = BRANDS.find((x) => x.id === brand)!;
  const list = CHILLER_SERIES.filter((s) => s.brand === brand);
  // Series that share a photo (one maker's page) read better as one card.
  const groups = [...new Set(list.map((s) => s.image))].map((img) => list.filter((s) => s.image === img));
  return (
    <section id="range" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Three makers"
          title="Daikin, Kirloskar and Blue Star"
          lead="We pick the maker per project: the compressor type, part-load efficiency, service support and delivery time decide it, not habit."
        />
        <div role="tablist" aria-label="Chiller maker" className="mb-5 flex flex-wrap gap-2">
          {BRAND_ORDER.map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={brand === id}
              onClick={() => setBrand(id)}
              className={cn("rounded-[10px] border px-4 py-2 text-[14px] font-bold transition-colors", brand === id ? "border-kd-ink bg-kd-ink text-white" : "border-kd-ink/15 bg-white text-kd-ink hover:border-kd-ink/40")}
            >
              {id} <span className={cn("ml-1 font-normal", brand === id ? "text-white/60" : "text-kd-body")}>{CHILLER_SERIES.filter((s) => s.brand === id).length}</span>
            </button>
          ))}
        </div>
        <p className="mb-6 max-w-3xl text-[15px] text-kd-body">{b.note}</p>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((g) => (g.length === 1 ? <SeriesCard key={g[0].id} s={g[0]} /> : <GroupCard key={g[0].id} list={g} />))}
        </div>
        <p className="mt-6 text-[12px] text-kd-body">
          Ranges, refrigerants and claims are each maker's own, from their websites and brochures (December 2026). Product photos: Daikin, Kirloskar Chillers, Blue Star.
        </p>
      </div>
    </section>
  );
};

/* ── Daikin PFS-B table ──────────────────────────────────────────────────── */

const PfsTable = () => {
  const [all, setAll] = useState(false);
  const rows = all ? PFS_B : PFS_B.filter((_, i) => i % 3 === 0 || i === PFS_B.length - 1);
  return (
    <section className="py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Real model data"
          title="Daikin PFS-B: what fits in your plant room"
          lead="Capacity, compressors, footprint and operating weight for every PFS-B water-cooled screw chiller, from Daikin's brochure. Rated at AHRI conditions: 6.7 °C leaving chilled water, 29.4 °C entering condenser water."
          aside={<Toggle on={all} onChange={() => setAll(!all)} label={all ? `All ${PFS_B.length} models` : `Show all ${PFS_B.length} models`} />}
        />
        <div className="overflow-x-auto rounded-[16px] border border-kd-ink/10">
          <table className="w-full min-w-[640px] text-left text-[14px]">
            <thead className="kd-mono bg-kd-soft text-[10px] text-kd-ink/50">
              <tr>
                <th className="px-4 py-2.5 font-normal">Model</th>
                <th className="px-4 py-2.5 font-normal">Capacity</th>
                <th className="px-4 py-2.5 font-normal">Compressors</th>
                <th className="px-4 py-2.5 font-normal">L × W × H, mm</th>
                <th className="px-4 py-2.5 font-normal">Operating weight</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((m) => (
                <tr key={m.model} className="border-t border-border">
                  <td className="px-4 py-2.5 font-mono font-semibold text-kd-ink">{m.model}</td>
                  <td className="px-4 py-2.5 tabular-nums">
                    <span className="font-semibold text-kd-ink">{m.tr} TR</span> <span className="text-[12px] text-kd-body">{fmt(m.tr * KW_PER_TR)} kW</span>
                  </td>
                  <td className="px-4 py-2.5">{m.comp}</td>
                  <td className="px-4 py-2.5 tabular-nums">
                    {fmt(m.l)} × {fmt(m.w)} × {fmt(m.h)}
                  </td>
                  <td className="px-4 py-2.5 tabular-nums">{fmt(m.op)} kg</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12px] text-kd-body">Single refrigerant circuit on every model; 415 V / 3 ph / 50 Hz; dimensions with a star-delta starter.</p>
      </div>
    </section>
  );
};

/* ── Air vs water, scope, projects, FAQ ──────────────────────────────────── */

const COMPARE: { row: string; water: string; air: string }[] = [
  { row: "Efficiency", water: "Higher: condenser water is cooler than summer air", air: "Lower, and drops on the hottest afternoons" },
  { row: "Extra equipment", water: "Cooling tower, condenser pumps, water treatment", air: "None" },
  { row: "Water use", water: "Continuous make-up for tower evaporation", air: "None" },
  { row: "Where it sits", water: "Indoor plant room, tower on the roof", air: "Roof or open yard, needs free airflow" },
  { row: "Sizes", water: "Up to 2,700 TR per chiller", air: "Up to about 570 TR per chiller" },
  { row: "Best for", water: "Large plants running long hours", air: "Sites short of water or plant-room space" },
];

const Compare = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading eyebrow="The first decision" title="Water-cooled or air-cooled?" />
      <div className="overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
        <div className="kd-mono grid grid-cols-[0.8fr_1fr_1fr] gap-3 bg-kd-navy px-4 py-3 text-[11px] text-white md:px-7">
          <span />
          <span>Water-cooled</span>
          <span>Air-cooled</span>
        </div>
        {COMPARE.map((c) => (
          <div key={c.row} className="grid grid-cols-[0.8fr_1fr_1fr] gap-3 border-t border-border px-4 py-3 text-[13px] md:px-7 md:text-[14px]">
            <span className="font-semibold text-kd-ink">{c.row}</span>
            <span className="text-kd-body">{c.water}</span>
            <span className="text-kd-body">{c.air}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Scope = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="What we deliver"
        title="The chiller is a third of the job"
        lead="A plant performs only as well as its pumps, piping, towers and air handlers. We design and install the lot, and stay on for the AMC."
        aside={
          <Link to={AHU_PATH} className={kdButton.outline}>
            AHUs and TFAs <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      <div className="grid gap-x-10 border-t-2 border-kd-ink md:grid-cols-2">
        {PLANT_SCOPE.map((s, i) => (
          <StepRow key={s.item} number={String(i + 1).padStart(2, "0")} tone="blue" title={s.item}>
            {s.detail}
          </StepRow>
        ))}
      </div>
      <p className="mt-6 text-[14px] text-kd-body">
        Smaller building, or rooms that need their own control? Compare with{" "}
        <Link to={VRV_PATH} className="font-semibold text-kd-blue hover:underline">
          VRV
        </Link>
        .
      </p>
    </div>
  </section>
);

const Projects = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Installed by us"
        title="Chiller plants we've built"
        aside={
          <Link to="/projects" className={kdButton.outline}>
            All projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      <div className="grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
        {CHILLER_PROJECTS.map((p) => (
          <ProjectCard key={p.name} project={p} tone="blue" />
        ))}
      </div>
    </div>
  </section>
);

const Faq = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
      <div>
        <Eyebrow tone="blue">FAQ</Eyebrow>
        <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">Chiller questions, answered</h2>
      </div>
      <div className="border-t-2 border-kd-ink">
        {CHILLER_FAQS.map((f) => (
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

const ChillerSystem = () => {
  const jsonLd = useMemo(() => jsonLdString(buildChillerJsonLd()), []);
  const url = abs(CHILLER_PATH);

  return (
    <>
      <Helmet>
        <title>{CHILLER_META.title}</title>
        <meta name="description" content={CHILLER_META.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={CHILLER_META.title} />
        <meta property="og:description" content={CHILLER_META.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(CHILLER_META.ogImage)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={CHILLER_META.title} />
        <meta name="twitter:description" content={CHILLER_META.description} />
        <script type="application/ld+json">{jsonLd}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Finder />
          <Technologies />
          <PlantSizer />
          <Brands />
          <PfsTable />
          <Compare />
          <Scope />
          <Projects />
          <Faq />
          <YouTubeVideos category="chiller-system" title="Chiller plants in action" description="Installations and explainers from our team." />

          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <Eyebrow onDark>Planning a hospital, factory or campus?</Eyebrow>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">Get the plant right on paper first</h2>
                  <p className="mt-3 max-w-xl text-kd-on-navy-muted">
                    We do the heat load, compare chillers from all three makers on part-load efficiency, and lay out the plant room, towers and pipe routes before you commit.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={`tel:${SITE.phoneAlt.tel}`} className={kdButton.primary}>
                    <Phone className="h-4 w-4" aria-hidden="true" /> Talk to our projects team
                  </a>
                  <a href={whatsappLink("Hi, I'd like to discuss a chiller plant.")} target="_blank" rel="noopener noreferrer" className={kdButton.ghost}>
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

export default ChillerSystem;
