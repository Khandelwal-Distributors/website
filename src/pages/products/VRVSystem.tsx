import { useMemo, useState, type ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  BatteryCharging,
  Gauge,
  Moon,
  Phone,
  Plus,
  ShieldCheck,
  Snowflake,
  ThermometerSun,
  Zap,
  type LucideIcon,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MitsubishiLink from "@/components/products/MitsubishiLink";
import YouTubeVideos from "@/components/YouTubeVideos";
import ProjectCard from "@/components/projects/ProjectCard";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, Chip, Eyebrow, SectionHeading, StepRow, kdButton, toneClasses, type Tone } from "@/components/kd";
import {
  CAPACITY_INDEX,
  INDOOR_FAMILIES,
  INDOOR_MODEL_COUNT,
  INDOOR_UNITS,
  PIPING,
  VRV_FAQS,
  VRV_IMG,
  VRV_MODULES,
  VRV_SYSTEMS,
  kwToTr,
  moduleByHp,
  type IndoorFamily,
} from "@/data/vrv";
import { VRV_META, VRV_PATH, VRV_PROJECTS, VRV_TRACK_RECORD, buildVrvJsonLd } from "@/seo/vrv";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const fmt = (n: number, digits = 1) => n.toLocaleString("en-IN", { maximumFractionDigits: digits });

/* ── Hero ─────────────────────────────────────────────────────────────────── */

const Callout = ({ className, children }: { className: string; children: ReactNode }) => (
  <span
    className={cn(
      "absolute hidden items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-kd-navy/80 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-kd-on-navy backdrop-blur sm:flex",
      className,
    )}
  >
    <i className="h-1.5 w-1.5 rounded-full bg-kd-sky" aria-hidden="true" />
    {children}
  </span>
);

const Hero = () => (
  <section className="kd-grid-bg overflow-hidden text-kd-on-navy">
    <div className="container mx-auto grid items-center gap-8 px-4 pb-8 pt-8 md:pb-12 md:pt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
      <div>
        <nav aria-label="Breadcrumb" className="kd-mono mb-5 text-[11px] text-kd-on-navy-muted">
          <Link to="/" className="hover:text-white">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-white">Products</Link>
          <span className="mx-2">/</span>
          <span className="text-kd-eyebrow-dark">VRV Systems</span>
        </nav>
        <Eyebrow onDark>Daikin VRV Alpha · Authorised Solution Plaza</Eyebrow>
        <h1 className="kd-display text-[clamp(2.4rem,6vw,4.5rem)] text-white">
          One Rooftop Plant.
          <br />
          <span className="text-kd-sky">Up to 64 Rooms.</span>
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-kd-on-navy-muted md:mt-5 md:text-[19px]">
          Daikin VRV Alpha systems from 6 to 78 HP, designed and installed by our engineers for hotels, hospitals, showrooms, offices and
          villas across Bareilly and West UP. Every room gets its own temperature, and the whole building runs off one compact outdoor bank.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
          <a href={`tel:${SITE.phoneAlt.tel}`} className={kdButton.primary}>
            <Phone className="h-4 w-4" aria-hidden="true" /> Free heat-load survey
          </a>
          <a href="#size" className={kdButton.ghost}>
            Size your system <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[460px]">
        <div
          className="absolute inset-x-6 bottom-2 h-10 rounded-[50%] bg-black/40 blur-2xl"
          aria-hidden="true"
        />
        <img
          src={`${VRV_IMG}/odu-hero.webp`}
          alt="Daikin VRV Alpha outdoor unit, RXYQ-BRY16 series"
          width={403}
          height={510}
          fetchPriority="high"
          className="relative mx-auto h-auto w-[72%] drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]"
        />
        <Callout className="left-0 top-[14%]">IP55 sealed PCB box</Callout>
        <Callout className="right-0 top-[44%]">Cools at 55 °C outside</Callout>
        <Callout className="bottom-[14%] left-[2%]">Up to 26 HP per module</Callout>
      </div>
    </div>

    <div className="container mx-auto px-4 pb-8 md:pb-12">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-white/10 bg-white/10 md:grid-cols-4">
        {[
          { v: "6–78", s: " HP", l: "16 to 219 kW on one system" },
          { v: "64", s: "", l: "indoor units per system" },
          { v: "1,000", s: " m", l: "of refrigerant piping" },
          { v: "11.44", s: "", l: "peak ISEER (10 HP module)" },
        ].map((k) => (
          <div key={k.l} className="bg-kd-navy/90 px-4 py-4 md:px-6 md:py-5">
            <dt className="sr-only">{k.l}</dt>
            <dd className="font-display text-2xl font-extrabold leading-none tracking-[-0.03em] text-white md:text-4xl">
              {k.v}
              <span className="text-kd-sky">{k.s}</span>
            </dd>
            <dd className="mt-1.5 text-[13px] text-kd-on-navy-muted md:text-sm">{k.l}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

/* ── Track record ─────────────────────────────────────────────────────────── */

const SECTOR_TONE: Record<string, Tone> = {
  Healthcare: "red",
  Hospitality: "orange",
  Education: "green",
  "Retail & dining": "sky",
  "Commercial & industry": "blue",
};

const TrackRecord = () => {
  const t = VRV_TRACK_RECORD;
  const top = t.ladder[0].hp;
  const stats = [
    { v: String(t.sites), l: "named VRV sites in our portfolio" },
    { v: `${fmt(t.largest.hp, 0)} HP`, l: `largest single site, ${t.largest.name}${t.largest.ongoing ? " (under way)" : ""}` },
    { v: String(t.cities.length), l: "cities and towns across the region" },
    { v: `~${t.installedMw} MW`, l: "of cooling capacity in the field" },
  ];
  return (
    <section className="border-b border-kd-ink/10 py-12 md:py-24">
      <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div>
          <Eyebrow>Track record</Eyebrow>
          <p className="kd-display pb-2 text-[clamp(4rem,12vw,8.5rem)] leading-[0.9] text-kd-ink">
            {fmt(t.installedHp, 0)}
            <span className="text-kd-sky">+</span>
          </p>
          <h2 className="mt-4 font-display text-2xl font-extrabold tracking-[-0.02em] text-kd-ink md:text-[32px]">
            HP of Daikin VRV installed in Bareilly &amp; West UP
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-kd-ink/70 md:text-lg">
            Every system designed, piped and commissioned by our own engineers, not subcontracted. The {t.sites} biggest sites alone add up to{" "}
            {fmt(t.portfolioHp, 0)} HP; the rest is hundreds of villas, clinics, offices and showrooms.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-kd-ink/10 bg-kd-ink/10">
            {stats.map((s) => (
              <div key={s.l} className="bg-white px-4 py-4 md:px-5 md:py-5">
                <dt className="sr-only">{s.l}</dt>
                <dd className="font-display text-2xl font-extrabold leading-none tracking-[-0.03em] text-kd-ink md:text-[32px]">{s.v}</dd>
                <dd className="mt-1.5 text-[13px] leading-snug text-kd-ink/60 md:text-sm">{s.l}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8">
            <p className="kd-mono mb-2.5 text-[11px] text-kd-ink/50">Portfolio VRV by sector · HP</p>
            <div className="flex h-3 overflow-hidden rounded-full" role="img" aria-label={t.sectors.map((s) => `${s.name} ${s.hp} HP`).join(", ")}>
              {t.sectors.map((s) => (
                <div key={s.name} className={toneClasses[SECTOR_TONE[s.name] ?? "blue"].bg} style={{ width: `${(s.hp / t.portfolioHp) * 100}%` }} />
              ))}
            </div>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
              {t.sectors.map((s) => (
                <li key={s.name} className="flex items-center gap-2 text-[13px] text-kd-ink/70">
                  <span className={cn("h-2.5 w-2.5 rounded-full", toneClasses[SECTOR_TONE[s.name] ?? "blue"].bg)} aria-hidden="true" />
                  {s.name}
                  <span className="kd-mono text-[11px] text-kd-ink/45">
                    {s.count} · {fmt(s.hp, 0)} HP
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col rounded-[18px] border border-kd-ink/10 bg-kd-soft p-5 md:p-8">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-lg font-extrabold tracking-[-0.01em] text-kd-ink md:text-xl">Our ten biggest VRV sites</h3>
            <span className="kd-mono whitespace-nowrap text-[11px] text-kd-ink/45">Installed HP</span>
          </div>
          <ol className="mb-7 mt-5 flex flex-1 flex-col justify-between gap-3.5">
            {t.ladder.map((p, i) => (
              <li key={p.name} className="grid grid-cols-[1.5rem_1fr_auto] items-center gap-x-3 gap-y-1.5">
                <span className="kd-mono text-[11px] text-kd-ink/40">{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0 text-[14px] font-semibold leading-snug text-kd-ink sm:truncate md:text-[15px]">
                  {p.name}
                  <span className="kd-mono block text-[10px] font-normal text-kd-ink/45 sm:ml-2 sm:inline">
                    {p.city}
                    {p.ongoing && <span className="ml-1.5 text-kd-orange">· ongoing</span>}
                  </span>
                </span>
                <span className="font-display text-[15px] font-extrabold tabular-nums text-kd-ink">{fmt(p.hp, 0)}</span>
                <span className="col-start-2 col-end-4 h-1.5 overflow-hidden rounded-full bg-kd-ink/[0.07]">
                  <span
                    className={cn("block h-full rounded-full", toneClasses[SECTOR_TONE[p.sector] ?? "blue"].bg)}
                    style={{ width: `${(p.hp / top) * 100}%` }}
                  />
                </span>
              </li>
            ))}
          </ol>
          <Link to="/projects" className={cn(kdButton.outline, "self-start bg-white")}>
            See every project <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

/* ── System builder ───────────────────────────────────────────────────────── */

const SystemBuilder = () => {
  const [hp, setHp] = useState(32);
  const sys = VRV_SYSTEMS.find((s) => s.hp === hp)!;
  const footprint = sys.modules.reduce((sum, m) => sum + moduleByHp(m).casing, 0) * 0.765 / 1000 + (sys.modules.length - 1) * 0.02 * 0.765;
  const label = sys.modules.length === 1 ? "Single module" : sys.modules.length === 2 ? "Double module" : "Triple module";
  const pct = ((hp - 6) / (78 - 6)) * 100;

  return (
    <section id="size" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="System builder"
          title="Pick a capacity. See the plant."
          lead="VRV Alpha combines up to three outdoor modules on one refrigerant system. Drag to see the exact module set Daikin specifies for each size, drawn to scale."
        />

        <div className="grid overflow-hidden rounded-[18px] border border-border bg-card shadow-[var(--shadow-card)] lg:grid-cols-[minmax(0,1fr)_340px]">
          {/* Plant drawing */}
          <div className="relative flex flex-col justify-between bg-kd-soft p-5 md:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-display text-5xl font-extrabold tracking-[-0.04em] text-kd-ink md:text-7xl">
                {hp}
                <span className="text-kd-sky"> HP</span>
              </span>
              <Chip>{label}</Chip>
            </div>

            <div className="mt-6 flex min-h-[180px] items-end justify-center gap-1.5 border-b-[3px] border-kd-ink/80 pb-0 md:min-h-[230px]" aria-hidden="true">
              {sys.modules.map((m, i) => {
                const mod = moduleByHp(m);
                return (
                  <figure key={`${hp}-${i}`} className="flex flex-col items-center animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <img
                      src={`${VRV_IMG}/odu-${mod.casing}.webp`}
                      alt=""
                      style={{ aspectRatio: `${mod.casing} / 1660` }}
                      className="h-[150px] w-auto object-fill sm:h-[190px] md:h-[240px]"
                      loading="lazy"
                    />
                  </figure>
                );
              })}
            </div>
            <div className="mt-2 flex justify-center gap-1.5">
              {sys.modules.map((m, i) => (
                <span key={`${hp}-l-${i}`} className="rounded bg-white px-2 py-1 text-center font-mono text-[10.5px] text-kd-body shadow-sm md:text-xs">
                  {m} HP · {moduleByHp(m).casing} mm
                </span>
              ))}
            </div>

            <div className="mt-8">
              <label htmlFor="vrv-hp" className="sr-only">
                System capacity in HP
              </label>
              <input
                id="vrv-hp"
                type="range"
                min={6}
                max={78}
                step={2}
                value={hp}
                onChange={(e) => setHp(Number(e.target.value))}
                aria-valuetext={`${hp} HP, ${label.toLowerCase()}`}
                className="h-2 w-full cursor-pointer appearance-none rounded-full accent-[hsl(var(--kd-orange))]"
                style={{
                  background: `linear-gradient(to right, hsl(var(--kd-orange)) ${pct}%, hsl(var(--kd-chip)) ${pct}%)`,
                }}
              />
              <div className="kd-mono mt-2 flex justify-between text-[10px] text-muted-foreground md:text-[11px]">
                <span>6 HP</span>
                <span className="hidden sm:inline">← single · 26 HP · double · 52 HP · triple →</span>
                <span>78 HP</span>
              </div>
            </div>
          </div>

          {/* Read-out */}
          <div className="flex flex-col p-5 md:p-8">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-1">
              <div>
                <dt className="kd-mono text-[11px] text-muted-foreground">Cooling</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold text-kd-ink md:text-3xl">
                  {fmt(sys.coolingKw)} kW <span className="text-base font-semibold text-muted-foreground">≈ {fmt(kwToTr(sys.coolingKw))} TR</span>
                </dd>
              </div>
              <div>
                <dt className="kd-mono text-[11px] text-muted-foreground">Heating</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold text-kd-ink md:text-3xl">{fmt(sys.heatingKw)} kW</dd>
              </div>
              <div>
                <dt className="kd-mono text-[11px] text-muted-foreground">Indoor units</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold text-kd-ink md:text-3xl">up to {sys.maxIndoor}</dd>
              </div>
              <div>
                <dt className="kd-mono text-[11px] text-muted-foreground">Roof footprint</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold text-kd-ink md:text-3xl">{fmt(footprint)} m²</dd>
              </div>
            </dl>
            <p className="mt-5 font-mono text-xs text-muted-foreground">
              Model RX(Y)Q{hp}BRY16 · {sys.modules.map((m) => `RXYQ${m}`).join(" + ")}
            </p>
            <div className="mt-auto pt-6">
              <a
                href={whatsappLink(`Hi, I'm looking at a ${hp} HP Daikin VRV Alpha system. Can you check it against my building's heat load?`)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(kdButton.dark, "w-full")}
              >
                <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Check this size for my building
              </a>
              <p className="mt-3 text-[13px] leading-snug text-muted-foreground">
                The right capacity comes from a heat-load calculation, not floor area alone. Our survey is free.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Piping reach ─────────────────────────────────────────────────────────── */

const PipingDiagram = () => (
  <svg viewBox="0 0 680 560" className="h-auto w-full" role="img" aria-labelledby="piping-title">
    <title id="piping-title">
      VRV Alpha piping limits: 110 m height between outdoor and indoor units, 30 m between indoor units, 90 m from the first branch to the
      farthest indoor unit.
    </title>
    <defs>
      <pattern id="vrv-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <path d="M0 0v8" stroke="#2c4677" strokeWidth="2" />
      </pattern>
    </defs>

    {/* Building: upper part */}
    <path d="M150 92h300v120" fill="none" stroke="#6f93c9" strokeWidth="1.5" />
    <path d="M150 92v120" stroke="#6f93c9" strokeWidth="1.5" />
    <path d="M150 152h300" stroke="#2c4677" strokeWidth="1" />
    {/* Break symbol */}
    <path d="M140 212l10 -8l10 16l10 -8 M440 212l10 -8l10 16l10 -8" fill="none" stroke="#6f93c9" strokeWidth="1.5" />
    <text x="300" y="236" textAnchor="middle" fill="#7d93b8" fontSize="11" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
      FLOORS OMITTED
    </text>
    <path d="M140 252l10 -8l10 16l10 -8 M440 252l10 -8l10 16l10 -8" fill="none" stroke="#6f93c9" strokeWidth="1.5" />
    {/* Building: lower floors */}
    <path d="M150 252v268M450 252v268" stroke="#6f93c9" strokeWidth="1.5" />
    <path d="M150 340h300M150 430h300" stroke="#2c4677" strokeWidth="1" />
    <rect x="110" y="520" width="380" height="14" fill="url(#vrv-hatch)" />
    <path d="M110 520h380" stroke="#6f93c9" strokeWidth="1.5" />

    {/* Outdoor units on the roof */}
    {[300, 338, 376].map((x) => (
      <g key={x}>
        <rect x={x} y="54" width="34" height="38" rx="2" fill="#e9eef6" />
        <circle cx={x + 17} cy="66" r="7" fill="none" stroke="#1d335f" strokeWidth="1.6" />
      </g>
    ))}

    {/* Riser (gas + liquid) */}
    <path d="M416 92v112M416 260v190" stroke="#e7843b" strokeWidth="2.5" />
    <path d="M423 92v112M423 260v190" stroke="#47a6dc" strokeWidth="2.5" />

    {/* Floor branches + indoor units */}
    {[
      { y: 272, units: [190, 260, 330] },
      { y: 362, units: [190, 260, 330] },
      { y: 452, units: [190, 260, 330] },
    ].map((f) => (
      <g key={f.y}>
        <path d={`M419 ${f.y - 10}H200`} stroke="#e7843b" strokeWidth="2" />
        <path d={`M419 ${f.y - 6}H200`} stroke="#47a6dc" strokeWidth="2" />
        <circle cx="419" cy={f.y - 8} r="4.5" fill="#fff" />
        {f.units.map((x) => (
          <g key={x}>
            <path d={`M${x + 10} ${f.y - 6}v10`} stroke="#9fb6d8" strokeWidth="1.5" />
            <rect x={x - 6} y={f.y + 4} width="32" height="10" rx="2" fill="#e9eef6" />
            <path d={`M${x - 2} ${f.y + 20}l-4 8M${x + 10} ${f.y + 20}v9M${x + 22} ${f.y + 20}l4 8`} stroke="#7cc4f0" strokeWidth="1.5" />
          </g>
        ))}
      </g>
    ))}

    {/* First branch → farthest unit (highlight) */}
    <path d="M419 262 V442 H200" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="5 5" />
    <circle cx="419" cy="262" r="6" fill="none" stroke="#fff" strokeWidth="1.5" />
    <text x="300" y="502" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700" fontFamily="Inter Tight, Inter, sans-serif">
      90 m · first branch → farthest unit
    </text>

    {/* Dimension: ODU → IDU height */}
    <g stroke="#7cc4f0" strokeWidth="1.2">
      <path d="M520 72v384M512 72h16M512 456h16" />
    </g>
    <text x="540" y="250" fill="#7cc4f0" fontSize="24" fontWeight="800" fontFamily="Inter Tight, Inter, sans-serif">
      110 m
    </text>
    <text x="540" y="270" fill="#9fb6d8" fontSize="11" fontFamily="JetBrains Mono, monospace">
      OUTDOOR ↕ INDOOR
    </text>

    {/* Dimension: between indoor units */}
    <g stroke="#e7843b" strokeWidth="1.2">
      <path d="M96 282v174M88 282h16M88 456h16" />
    </g>
    <text x="18" y="364" fill="#e7843b" fontSize="22" fontWeight="800" fontFamily="Inter Tight, Inter, sans-serif">
      30 m
    </text>
    <text x="18" y="382" fill="#9fb6d8" fontSize="10" fontFamily="JetBrains Mono, monospace">
      INDOOR ↕
    </text>
    <text x="18" y="396" fill="#9fb6d8" fontSize="10" fontFamily="JetBrains Mono, monospace">
      INDOOR
    </text>

    {/* Labels */}
    <text x="300" y="40" textAnchor="middle" fill="#9fb6d8" fontSize="11" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
      OUTDOOR MODULES ON ROOF
    </text>
  </svg>
);

const PipingReach = () => (
  <section className="pb-12 md:pb-24">
    <div className="container mx-auto px-4">
      <BlueprintPanel className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div>
          <Eyebrow onDark>Piping reach</Eyebrow>
          <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.75rem)] text-white">Roof to basement on one system</h2>
          <p className="mt-4 max-w-lg text-kd-on-navy-muted">
            VRV Alpha extends both height difference and piping length at the same time, so one rooftop plant can serve far-off wings
            and lower floors without a second set of outdoor units.
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10">
            {[
              { v: `${fmt(PIPING.totalLength, 0)} m`, l: "total piping per system" },
              { v: `${PIPING.actualLength} m`, l: `to the farthest unit (${PIPING.equivalentLength} m equivalent)` },
              { v: `${PIPING.connectionRatio}%`, l: "indoor-to-outdoor connection ratio" },
              { v: "REFNET", l: "header + joint branching" },
            ].map((s) => (
              <div key={s.l} className="bg-kd-navy/80 p-4">
                <dt className="sr-only">{s.l}</dt>
                <dd className="font-display text-xl font-extrabold text-white md:text-2xl">{s.v}</dd>
                <dd className="mt-1 text-[13px] leading-snug text-kd-on-navy-muted">{s.l}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[12.5px] leading-snug text-kd-on-navy-muted/80">
            Limits from the Daikin VRV Alpha catalogue. Heights above 50 m (outdoor above) or 40 m (outdoor below) need a site setting
            and an upsized liquid line, which we account for in design.
          </p>
        </div>
        <PipingDiagram />
      </BlueprintPanel>
    </div>
  </section>
);

/* ── Engineering ──────────────────────────────────────────────────────────── */

interface Feature {
  icon: LucideIcon;
  big: string;
  title: string;
  text: string;
  wide?: boolean;
}

const FEATURES: Feature[] = [
  {
    icon: Gauge,
    big: "ISEER 11.44",
    title: "Efficiency that holds at part load",
    text: "A new scroll compressor with a concentrated-winding 8-pole motor, and VRT Smart II control that sets refrigerant temperature from what each room is actually asking for. In multi-module systems, modules switch in and out to stay at peak efficiency.",
    wide: true,
  },
  {
    icon: ThermometerSun,
    big: "55 °C",
    title: "Built for a UP summer",
    text: "Rated to cool up to 55 °C outside and heat down to −25 °C WB.",
  },
  {
    icon: ShieldCheck,
    big: "IP55",
    title: "Sealed electrical box",
    text: "Keeps dust, insects, lizards and rain off the PCB, a common cause of summer breakdowns.",
  },
  {
    icon: Zap,
    big: "Auto",
    title: "Automatic refrigerant charge",
    text: "After pre-charging, one switch charges the exact amount and closes the valves. No over- or under-charge from calculation errors.",
  },
  {
    icon: Snowflake,
    big: "+30%",
    title: "Defrost before stop",
    text: "Clears frost before shutting down, so the next heating cycle runs up to 30% longer.",
  },
  {
    icon: Moon,
    big: "45 dB(A)",
    title: "Night quiet mode",
    text: "Automatically lowers capacity at night to keep the neighbourhood quiet. Three selectable levels.",
  },
  {
    icon: BatteryCharging,
    big: "Backup",
    title: "Keeps running if a module fails",
    text: "On two- and three-module systems, the healthy modules keep running. Free-phase technology rides through phase reversal after power cuts.",
  },
];

const Engineering = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Inside VRV Alpha"
        title="What's new in this generation"
        lead="Straight from Daikin's engineering data. These are the features that matter on Indian sites with heat, dust and patchy power."
      />
      <div className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
        {FEATURES.map((f) => (
          <article
            key={f.title}
            className={cn(
              "flex flex-col rounded-[14px] border border-border bg-card p-5 shadow-[var(--shadow-card)] md:p-6",
              f.wide && "lg:col-span-2",
            )}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-3xl font-extrabold tracking-[-0.03em] text-kd-ink md:text-4xl">{f.big}</span>
              <f.icon className="h-6 w-6 text-kd-sky" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-kd-ink">{f.title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-kd-body">{f.text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* ── Indoor unit matrix ───────────────────────────────────────────────────── */

const IndoorUnits = () => {
  const [family, setFamily] = useState<IndoorFamily | "all">("all");
  const units = useMemo(() => (family === "all" ? INDOOR_UNITS : INDOOR_UNITS.filter((u) => u.family === family)), [family]);
  const hpOf = (i: number) => CAPACITY_INDEX.find((c) => c.index === i)!.hp;

  return (
    <section id="indoor-units" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Indoor units"
          title={`${INDOOR_UNITS.length} types. ${INDOOR_MODEL_COUNT} models. One system.`}
          lead="Mix cassettes, concealed ducts, wall and floor units on the same refrigerant circuit, each sized to its room."
        />

        <div className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:mb-8 md:px-0" role="group" aria-label="Filter indoor units">
          {[{ id: "all" as const, name: "All types", note: "" }, ...INDOOR_FAMILIES].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFamily(f.id)}
              aria-pressed={family === f.id}
              className={cn(
                "flex-none rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                family === f.id ? "border-kd-navy bg-kd-navy text-white" : "border-border bg-card text-kd-ink hover:border-kd-ink/40",
              )}
            >
              {f.name}
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-[14px] border border-border bg-card">
          {/* Column header (desktop) */}
          <div className="hidden grid-cols-[minmax(0,330px)_1fr] border-b border-border bg-kd-soft lg:grid">
            <span className="kd-mono px-5 py-3 text-[11px] text-muted-foreground">Type · model</span>
            <div className="grid grid-cols-[repeat(17,minmax(0,1fr))] items-end px-2 py-3">
              {CAPACITY_INDEX.map((c) => (
                <span key={c.index} className="text-center font-mono text-[10.5px] leading-tight text-muted-foreground">
                  {c.hp}
                  <span className="block text-[9px] opacity-70">HP</span>
                </span>
              ))}
            </div>
          </div>

          <ul>
            {units.map((u) => (
              <li key={u.id} className="grid border-b border-border last:border-0 lg:grid-cols-[minmax(0,330px)_1fr]">
                <div className="flex items-center gap-4 p-4 lg:px-5">
                  <div className="grid h-16 w-24 flex-none place-items-center rounded-lg bg-white">
                    {u.image ? (
                      <img src={`${VRV_IMG}/${u.image}`} alt={`Daikin ${u.type}, ${u.model}`} loading="lazy" className="max-h-14 max-w-[88px] object-contain" />
                    ) : (
                      <Snowflake className="h-6 w-6 text-kd-sky/60" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-[15px] font-bold leading-snug text-kd-ink md:text-base">
                      {u.type}
                      {u.isNew && <span className="ml-2 rounded bg-kd-orange px-1.5 py-0.5 align-middle font-mono text-[10px] text-white">NEW</span>}
                    </h3>
                    <p className="font-mono text-xs text-kd-blue">{u.model}</p>
                    <p className="mt-0.5 text-[13px] leading-snug text-muted-foreground">{u.bestFor}</p>
                  </div>
                </div>
                {/* Capacity dots (desktop) */}
                <div className="hidden grid-cols-[repeat(17,minmax(0,1fr))] items-center px-2 lg:grid">
                  {CAPACITY_INDEX.map((c) => (
                    <span key={c.index} className="flex justify-center">
                      {u.sizes.includes(c.index) ? (
                        <i className="h-3.5 w-3.5 rounded-full bg-kd-sky shadow-[inset_0_-2px_0_rgba(0,0,0,0.15)]" title={`${c.hp} HP`} />
                      ) : (
                        <i className="h-px w-2 bg-border" />
                      )}
                    </span>
                  ))}
                </div>
                {/* Capacity chips (phones/tablets) */}
                <div className="flex flex-wrap gap-1 px-4 pb-4 lg:hidden">
                  {u.sizes.map((s) => (
                    <span key={s} className="rounded bg-kd-chip px-1.5 py-0.5 font-mono text-[11px] text-kd-body">
                      {hpOf(s)} HP
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Planning concealed units? See{" "}
          <Link to="/products/ductable-ac" className="font-semibold text-kd-blue hover:underline">
            ductable
          </Link>{" "}
          and{" "}
          <Link to="/products/cassette-ac" className="font-semibold text-kd-blue hover:underline">
            cassette
          </Link>{" "}
          options, or add fresh air with{" "}
          <Link to="/products/ventilation-hrv" className="font-semibold text-kd-blue hover:underline">
            heat reclaim ventilation
          </Link>
          .
        </p>
      </div>
    </section>
  );
};

/* ── Controls ─────────────────────────────────────────────────────────────── */

const CONTROLS = [
  { name: "Reiri for Home", tag: "Villas", text: "Control every room's VRV unit, plus lights and curtains, from a phone or by voice." },
  { name: "Reiri for Hotel", tag: "Hotels", text: "Rooms switch to comfort or set-back automatically on check-in, check-out and keycard." },
  { name: "intelligent Touch Manager", tag: "Buildings", text: "Central schedules, interlocks and tenant-wise power billing from one touchscreen." },
  { name: "DAi-edge cloud", tag: "Multi-site", text: "Monitor and control systems across several buildings from one secure online platform." },
];

const Controls = () => (
  <section className="pb-12 md:pb-24">
    <div className="container mx-auto px-4">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_2fr] lg:gap-12">
        <div>
          <Eyebrow>Controls</Eyebrow>
          <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">From one remote to a whole campus</h2>
          <p className="mt-3 text-kd-body">
            Every indoor unit comes with its own remote. Above that, Daikin's control layer scales with the building. We set it up and train
            your staff at handover.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {CONTROLS.map((c, i) => (
            <div key={c.name} className="rounded-[14px] border border-border bg-card p-5">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-sm font-semibold text-kd-sky">0{i + 1}</span>
                <span className="kd-mono text-[10px] text-muted-foreground">{c.tag}</span>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-kd-ink">{c.name}</h3>
              <p className="mt-1 text-[15px] text-kd-body">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* ── Spec table ───────────────────────────────────────────────────────────── */

const SpecTable = () => (
  <section id="specs" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading eyebrow="Specifications" title="Outdoor modules, 6–26 HP" lead="Combine up to three modules for systems up to 78 HP." />
      <div className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
        <table className="w-full min-w-[760px] border-collapse overflow-hidden rounded-[14px] bg-card text-left text-sm shadow-[var(--shadow-card)]">
          <caption className="sr-only">Daikin VRV Alpha outdoor module specifications</caption>
          <thead>
            <tr className="bg-kd-navy text-white">
              {["Size", "Model", "Cooling kW", "Heating kW", "ISEER*", "Sound dB(A)", "W × H × D mm", "Weight kg"].map((h) => (
                <th key={h} scope="col" className="kd-mono px-4 py-3 text-[11px] font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {VRV_MODULES.map((m) => (
              <tr key={m.hp} className="border-b border-border last:border-0 even:bg-kd-soft/60">
                <th scope="row" className="px-4 py-3 font-display text-base font-extrabold text-kd-ink">
                  {m.hp} HP
                </th>
                <td className="px-4 py-3 font-mono text-xs text-kd-blue">{m.model}</td>
                <td className="px-4 py-3 font-mono">{m.coolingKw}</td>
                <td className="px-4 py-3 font-mono">{m.heatingKw}</td>
                <td className="px-4 py-3 font-mono font-semibold text-kd-ink">{m.iseer}</td>
                <td className="px-4 py-3 font-mono">{m.soundDb}</td>
                <td className="px-4 py-3 font-mono">{m.casing} × 1660 × 765</td>
                <td className="px-4 py-3 font-mono">{m.weightKg}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 max-w-3xl text-[13px] leading-relaxed text-muted-foreground">
        *ISEER, sound and weight are Daikin's figures for the cooling-only RXQ models. Ratings at 27 °C DB / 19 °C WB indoor, 35 °C DB outdoor,
        7.5 m equivalent piping. R410A refrigerant, 3-phase 380–415 V, 50 Hz.{" "}
        <a
          href={whatsappLink("Hi, please share the Daikin VRV Alpha catalogue and engineering data.")}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-kd-blue hover:underline"
        >
          Ask for the full catalogue
        </a>
        .
      </p>
    </div>
  </section>
);

/* ── How we deliver ───────────────────────────────────────────────────────── */

const Delivery = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading eyebrow="How we deliver" title="A VRV job, start to finish" />
      <div className="border-t-2 border-kd-ink">
        <StepRow number="01" tone="sky" title="Survey & heat-load study" tags={["Free site visit", "Room-wise load"]}>
          We measure every room, note orientation, glazing, occupancy and equipment, and calculate the load room by room.
        </StepRow>
        <StepRow number="02" tone="sky" title="System & piping design" tags={["Module selection", "REFNET layout"]}>
          We choose the modules and indoor units, set the connection ratio and lay out the REFNET branching within Daikin's limits.
        </StepRow>
        <StepRow number="03" tone="sky" title="Installation" tags={["Copper piping", "Insulation", "Drain & wiring"]}>
          Our own crews run the copper piping, joints, insulation, drains and control wiring, then pressure-test and vacuum the system.
        </StepRow>
        <StepRow number="04" tone="sky" title="Commissioning" tags={["Auto charge", "Auto test run"]}>
          Daikin's automatic charge and test run check wiring, piping length and stop valves. We then balance airflow room by room and hand over.
        </StepRow>
        <StepRow number="05" tone="sky" title="AMC & service" tags={["Preventive visits", "Service line"]}>
          Scheduled maintenance and a dedicated service line,{" "}
          <a href={`tel:${SITE.service.tel}`} className="font-semibold text-kd-blue hover:underline">
            {SITE.service.display}
          </a>
          .
        </StepRow>
      </div>
    </div>
  </section>
);

/* ── Projects ─────────────────────────────────────────────────────────────── */

const Projects = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Installed by us"
        title="VRV at work across West UP"
        aside={
          <Link to="/projects" className={kdButton.outline}>
            All projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      <div className="grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {VRV_PROJECTS.map((p) => (
          <ProjectCard key={p.name} project={p} tone="sky" />
        ))}
      </div>
    </div>
  </section>
);

/* ── FAQ ──────────────────────────────────────────────────────────────────── */

const Faq = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
      <div>
        <Eyebrow>FAQ</Eyebrow>
        <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">VRV questions we hear most</h2>
      </div>
      <div className="border-t-2 border-kd-ink">
        {VRV_FAQS.map((f) => (
          <details key={f.q} className="group border-b border-border">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 font-display text-lg font-bold text-kd-ink [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus className="mt-1 h-5 w-5 flex-none text-kd-sky transition-transform group-open:rotate-45" aria-hidden="true" />
            </summary>
            <p className="-mt-1 pb-5 text-[15px] leading-relaxed text-kd-body md:text-base">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

/* ── Page ─────────────────────────────────────────────────────────────────── */

const VRVSystem = () => {
  const jsonLd = useMemo(() => jsonLdString(buildVrvJsonLd()), []);
  const url = abs(VRV_PATH);

  return (
    <>
      <Helmet>
        <title>{VRV_META.title}</title>
        <meta name="description" content={VRV_META.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={VRV_META.title} />
        <meta property="og:description" content={VRV_META.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(VRV_META.ogImage)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={VRV_META.title} />
        <meta name="twitter:description" content={VRV_META.description} />
        <script type="application/ld+json">{jsonLd}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <TrackRecord />
          <SystemBuilder />
          <PipingReach />
          <Engineering />
          <IndoorUnits />
          <Controls />
          <SpecTable />
          <MitsubishiLink text="See the KXZ VRF range, from 4 to 60 HP." hash="vrf" />
          <Delivery />
          <Projects />
          <Faq />
          <YouTubeVideos category="vrv-system" title="VRV in action" description="Walkthroughs of VRV installations and how the system works." />

          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <Eyebrow onDark>Planning a VRV project?</Eyebrow>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">Get a room-by-room heat-load study, free</h2>
                  <p className="mt-3 max-w-xl text-kd-on-navy-muted">
                    Our engineers survey the building and propose modules, indoor units and piping, with a clear cost before any work starts.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={`tel:${SITE.phoneAlt.tel}`} className={kdButton.primary}>
                    <Phone className="h-4 w-4" aria-hidden="true" /> Book a free site visit
                  </a>
                  <a
                    href={whatsappLink("Hi, I'd like a quote for a Daikin VRV system.")}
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

export default VRVSystem;
