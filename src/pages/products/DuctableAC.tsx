import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Minus, Phone, Plus } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MitsubishiLink from "@/components/products/MitsubishiLink";
import YouTubeVideos from "@/components/YouTubeVideos";
import ProjectCard from "@/components/projects/ProjectCard";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, Chip, Eyebrow, SectionHeading, StepRow, kdButton } from "@/components/kd";
import {
  AHU_OUTDOORS,
  CFM_PER_TR,
  CITIZEN_TYPE_D,
  CMH_PER_CFM,
  DUCTABLE_FAQS,
  DUCT_FAMILIES,
  DUCT_M2_PER_TR,
  DUCT_MODELS,
  EXPOSURES,
  GST_RATE,
  HARDWARE_GROUPS,
  KW_PER_TR,
  LOWEST_SET_MRP,
  MAX_TR,
  MIN_TR,
  PRICED_MODELS,
  PRICE_LIST_DATE,
  QUOTE_SCOPE,
  STATIC_CLASSES,
  USES,
  familyOf,
  lowestMrp,
  setMrp,
  type Brand,
  type DuctFamily,
  type DuctModel,
  type ExposureId,
  type Hardware,
  type StaticClass,
  type UseId,
} from "@/data/ductable";
import { DUCTABLE_META, DUCTABLE_PATH, DUCTABLE_PROJECTS, buildDuctableJsonLd } from "@/seo/ductable";
import { AHU_PATH } from "@/seo/ahu";
import { VRV_PATH } from "@/seo/vrv";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const fmt = (n: number, digits = 0) => n.toLocaleString("en-IN", { maximumFractionDigits: digits, minimumFractionDigits: digits });
const inr = (n: number) => `₹${fmt(Math.round(n))}`;
const trText = (n: number) => fmt(n, n % 1 ? 2 : 0).replace(/(\.\d)0$/, "$1");
const STATIC_ORDER: StaticClass[] = ["low", "mid", "high"];
const STATIC_TONE: Record<StaticClass, string> = { low: "bg-kd-green", mid: "bg-kd-sky", high: "bg-kd-orange" };
const STATIC_TEXT: Record<StaticClass, string> = { low: "text-kd-green", mid: "text-kd-sky", high: "text-kd-orange" };
const quoteLink = (what: string) => whatsappLink(`Hi, I'd like a quote for ${what}.`);
const outdoorText = (m: DuctModel) => (m.outdoor ? `${m.outdoorCount ? `${m.outdoorCount} × ` : ""}${m.outdoor}` : "");

const Stepper = ({ label, value, onChange, min, max, step = 1, unit }: { label: string; value: number; onChange: (n: number) => void; min: number; max: number; step?: number; unit?: string }) => (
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

const Toggle = ({ on, onChange, label, dark }: { on: boolean; onChange: (v: boolean) => void; label: string; dark?: boolean }) => (
  <button
    type="button"
    aria-pressed={on}
    onClick={() => onChange(!on)}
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

/* ── Hero: splits on every wall vs one hidden unit ────────────────────────── */

type Layout = "split" | "duct";
const ROOMS = [
  { x: 10, y: 10, w: 120, h: 90, name: "Bedroom" },
  { x: 140, y: 10, w: 150, h: 90, name: "Living" },
  { x: 10, y: 130, w: 120, h: 90, name: "Bedroom" },
  { x: 140, y: 130, w: 150, h: 90, name: "Dining" },
];

const FloorPlan = ({ layout }: { layout: Layout }) => {
  const duct = layout === "duct";
  const unit = { x: 120, y: 105, w: 60, h: 20 };
  return (
    <svg viewBox="0 0 360 230" className="w-full" role="img" aria-label={duct ? "One concealed ductable unit feeding grilles in four rooms" : "A wall split in each of four rooms"}>
      <style>{`
        @keyframes dc-flow { to { stroke-dashoffset: -16; } }
        .dc-flow { animation: dc-flow 0.9s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .dc-flow { animation: none; } }
      `}</style>
      {ROOMS.map((r, i) => (
        <g key={i}>
          <rect x={r.x} y={r.y} width={r.w} height={r.h} fill="white" fillOpacity="0.04" stroke="white" strokeOpacity="0.35" />
          <text x={r.x + 8} y={r.y + (i < 2 ? 82 : 16)} className="fill-white/50 font-mono text-[9px]">
            {r.name.toUpperCase()}
          </text>
        </g>
      ))}
      <text x="150" y="119" textAnchor="middle" className="fill-white/40 font-mono text-[8px]">
        {duct ? "" : "CORRIDOR"}
      </text>
      {(duct ? [0] : [0, 1, 2, 3]).map((i) => (
        <g key={i} transform={`translate(306 ${duct ? 98 : 14 + i * 52})`}>
          <rect width="44" height="34" rx="3" fill="hsl(var(--kd-navy))" stroke="white" strokeOpacity="0.6" />
          <circle cx="22" cy="17" r="11" fill="none" stroke="white" strokeOpacity="0.6" />
        </g>
      ))}
      {duct ? (
        <g>
          <rect x={unit.x} y={unit.y} width={unit.w} height={unit.h} rx="3" fill="hsl(var(--kd-sky) / 0.25)" stroke="hsl(var(--kd-sky))" strokeDasharray="4 3" />
          <text x={unit.x + unit.w / 2} y={unit.y + 13} textAnchor="middle" className="fill-white font-mono text-[8px]">
            DUCTABLE
          </text>
          {[
            [70, 55],
            [215, 55],
            [70, 175],
            [215, 175],
          ].map(([gx, gy], i) => {
            const sx = gx < 150 ? unit.x : unit.x + unit.w;
            const sy = unit.y + unit.h / 2;
            return (
              <g key={i}>
                <path d={`M${sx} ${sy} H${gx} V${gy}`} fill="none" stroke="hsl(var(--kd-sky))" strokeOpacity="0.35" strokeWidth="7" />
                <path d={`M${sx} ${sy} H${gx} V${gy}`} fill="none" stroke="hsl(var(--kd-sky))" strokeWidth="1.5" strokeDasharray="5 3" className="dc-flow" />
                <rect x={gx - 9} y={gy - 9} width="18" height="18" fill="hsl(var(--kd-navy))" stroke="white" />
                <path d={`M${gx - 6} ${gy - 3} h12 M${gx - 6} ${gy} h12 M${gx - 6} ${gy + 3} h12`} stroke="white" strokeOpacity="0.7" />
              </g>
            );
          })}
          <path d={`M${unit.x + unit.w} ${unit.y + 10} H306`} stroke="hsl(var(--kd-orange))" strokeWidth="1.5" strokeDasharray="2 2" />
        </g>
      ) : (
        <g>
          {ROOMS.map((r, i) => {
            const wy = i < 2 ? r.y + 4 : r.y + r.h - 14;
            return (
              <g key={i}>
                <rect x={r.x + r.w / 2 - 26} y={wy} width="52" height="10" rx="3" fill="white" fillOpacity="0.9" />
                <path d={`M${r.x + r.w - 1} ${wy + 5} H306`} stroke="hsl(var(--kd-orange))" strokeWidth="1" strokeOpacity="0.6" strokeDasharray="2 2" />
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
};

const Hero = () => {
  const [layout, setLayout] = useState<Layout>("duct");
  const counts =
    layout === "duct"
      ? [
          { v: "0", l: "units on the walls" },
          { v: "1", l: "outdoor unit" },
          { v: "1", l: "thermostat for all four" },
        ]
      : [
          { v: "4", l: "units on the walls" },
          { v: "4", l: "outdoor units" },
          { v: "4", l: "separate thermostats" },
        ];
  return (
    <section className="relative overflow-hidden border-b border-kd-ink/10 bg-[radial-gradient(110%_90%_at_90%_0%,hsl(var(--kd-blue)/0.12),transparent_60%)]">
      <div className="container mx-auto grid items-center gap-10 px-4 pb-10 pt-8 md:pb-14 md:pt-14 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <div>
          <nav aria-label="Breadcrumb" className="kd-mono mb-5 text-[11px] text-kd-ink/50">
            <Link to="/" className="hover:text-kd-ink">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="hover:text-kd-ink">Products</Link>
            <span className="mx-2">/</span>
            <span className="text-kd-blue">Ductable ACs</span>
          </nav>
          <Eyebrow tone="blue">Ductable ACs · Daikin &amp; Midea</Eyebrow>
          <h1 className="kd-display text-[clamp(2.375rem,5.6vw,4.25rem)]">
            Hide the AC.
            <br />
            <span className="text-kd-blue">Cool the whole floor.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-kd-body md:text-lg">
            A ductable sits above the false ceiling and breathes through grilles. No units on the walls, one outdoor unit instead of a row, and even air across a hall,
            a showroom or a whole villa floor.
          </p>
          <dl className="mt-7 grid grid-cols-2 border-y border-kd-ink/10 sm:grid-cols-4">
            {[
              { v: inr(LOWEST_SET_MRP), l: "Daikin set, + GST" },
              { v: `${trText(MIN_TR)}–${trText(MAX_TR)}`, l: "TR range" },
              { v: `${PRICED_MODELS.length}`, l: "Daikin sets priced" },
              { v: `${DUCTABLE_PROJECTS.length}`, l: "ducted projects" },
            ].map((s) => (
              <div key={s.l} className="py-4 pr-2">
                <dd className="font-display text-[clamp(1.5rem,3.6vw,2.25rem)] font-extrabold leading-none tabular-nums text-kd-ink">{s.v}</dd>
                <dt className="mt-1 text-[13px] text-kd-body">{s.l}</dt>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#sizer" className={kdButton.dark}>
              Size my space <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#range" className={kdButton.outline}>
              See the price list
            </a>
          </div>
        </div>

        <BlueprintPanel className="p-4 sm:p-6 md:p-7">
          <div role="tablist" aria-label="Layout" className="flex gap-1 rounded-[10px] bg-white/5 p-1">
            {(
              [
                { id: "split", label: "Four splits" },
                { id: "duct", label: "One ductable" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={layout === t.id}
                onClick={() => setLayout(t.id)}
                className={cn("flex-1 rounded-[7px] px-3 py-1.5 text-[13px] font-semibold transition-colors", layout === t.id ? "bg-white text-kd-ink" : "text-kd-on-navy hover:text-white")}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="mt-4">
            <FloorPlan layout={layout} />
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-[12px] bg-white/10">
            {counts.map((c) => (
              <div key={c.l} className="bg-kd-navy p-3">
                <dd className="font-display text-2xl font-extrabold tabular-nums text-white">{c.v}</dd>
                <dt className="text-[12px] leading-snug text-kd-on-navy-muted">{c.l}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[12px] text-kd-on-navy-muted">
            The trade-off: one ductable means one temperature for every room it serves. Rooms that need their own control are a job for{" "}
            <Link to={VRV_PATH} className="font-semibold text-kd-eyebrow-dark hover:underline">
              VRV
            </Link>
            .
          </p>
        </BlueprintPanel>
      </div>
    </section>
  );
};

/* ── Static pressure ──────────────────────────────────────────────────────── */

const DuctRun = ({ cls }: { cls: StaticClass }) => {
  const color = cls === "low" ? "hsl(var(--kd-green))" : cls === "mid" ? "hsl(var(--kd-sky))" : "hsl(var(--kd-orange))";
  const path = cls === "low" ? "M44 30 H90" : cls === "mid" ? "M44 30 H120 V52 H170 M120 30 H170 V12" : "M44 30 H96 V52 H150 V22 H210 V48 H250 M150 22 V10 H200";
  const grilles = cls === "low" ? [[90, 30]] : cls === "mid" ? [[170, 52], [170, 12]] : [[250, 48], [200, 10], [210, 22]];
  return (
    <svg viewBox="0 0 260 64" className="h-12 w-full" aria-hidden="true">
      <rect x="4" y="18" width="40" height="24" rx="3" fill="hsl(var(--kd-ink))" />
      <path d={path} fill="none" stroke={color} strokeWidth="6" strokeOpacity="0.3" />
      <path d={path} fill="none" stroke={color} strokeWidth="1.5" strokeDasharray="5 3" />
      {grilles.map(([x, y]) => (
        <rect key={`${x}${y}`} x={x - 5} y={y - 5} width="10" height="10" fill="white" stroke="hsl(var(--kd-ink))" />
      ))}
    </svg>
  );
};

const StaticPressure = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="The one spec that matters"
        title="Low, mid or high static?"
        lead="Static pressure is how hard the indoor fan can push against ducts, bends, filters and grilles. Too little and the far room stays warm; pick by how far the air has to travel."
      />
      <div className="grid gap-4 md:grid-cols-3 md:gap-6">
        {STATIC_ORDER.map((c) => {
          const s = STATIC_CLASSES[c];
          const fams = DUCT_FAMILIES.filter((f) => f.static === c);
          const models = DUCT_MODELS.filter((m) => familyOf(m).static === c);
          const trs = models.map((m) => m.tr);
          const from = Math.min(...models.filter((m) => m.mrp).map((m) => lowestMrp(m)!));
          return (
            <article key={c} className="flex flex-col overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
              <div className="kd-grid-bg relative grid h-40 place-items-center bg-kd-soft px-6">
                <img src={s.image} alt={`Daikin ${s.label.toLowerCase()} ductable indoor unit`} loading="lazy" className="max-h-28 w-auto object-contain drop-shadow-[0_10px_14px_rgba(15,23,42,0.18)]" />
                <span className={cn("absolute left-5 top-5 h-1.5 w-12 rounded-full", STATIC_TONE[c])} />
              </div>
              <div className="flex flex-1 flex-col p-5 md:p-6">
                <h3 className="font-display text-xl font-extrabold text-kd-ink">{s.label}</h3>
                <p className={cn("kd-mono text-[11px]", STATIC_TEXT[c])}>{s.reach}</p>
                <div className="my-3">
                  <DuctRun cls={c} />
                </div>
                <p className="text-[14px] leading-relaxed text-kd-body">{s.text}</p>
                <p className="mt-2 text-[14px] text-kd-ink">
                  <span className="font-semibold">For:</span> {s.suits}
                </p>
                <div className="mt-auto border-t border-border pt-4">
                  <p className="kd-mono text-[11px] text-kd-ink/50">
                    {trText(Math.min(...trs))}–{trText(Math.max(...trs))} TR · Daikin from {inr(from)} + GST
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {fams.map((f) => (
                      <Chip key={f.id}>
                        {f.brand} {f.name}
                      </Chip>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

/* ── Sizer ────────────────────────────────────────────────────────────────── */

interface Pick {
  family: DuctFamily;
  model: DuctModel;
  count: number;
}

/** Per matching family: the smallest model (or fewest identical units, up to 3) that covers the load. */
const pickUnits = (tr: number, filter: (f: DuctFamily) => boolean, singlePhase: boolean): Pick[] =>
  DUCT_FAMILIES.filter(filter)
    .flatMap((family) => {
      const models = DUCT_MODELS.filter((m) => m.family === family.id && (!singlePhase || m.phase === 1)).sort((a, b) => a.tr - b.tr);
      for (let count = 1; count <= 3; count++) {
        // 3% slack: a 2.99 TR set covers a 3 TR estimate.
        const model = models.find((m) => m.tr * count >= tr * 0.97);
        if (model) return [{ family, model, count }];
      }
      return [];
    })
    .sort((a, b) => a.count - b.count || (lowestMrp(a.model) ?? Infinity) * a.count - (lowestMrp(b.model) ?? Infinity) * b.count);

const Sizer = () => {
  const [use, setUse] = useState<UseId>("office");
  const [area, setArea] = useState(800);
  const [height, setHeight] = useState(10);
  const [exposure, setExposure] = useState<ExposureId>("mid");
  const [people, setPeople] = useState(60);
  const [reach, setReach] = useState<StaticClass>("mid");
  const [inverter, setInverter] = useState(true);
  const [singlePhase, setSinglePhase] = useState(false);
  const [heating, setHeating] = useState(false);

  const u = USES.find((x) => x.id === use)!;
  const ex = EXPOSURES.find((x) => x.id === exposure)!;
  const tr = (area / u.sqftPerTr + people * u.perPerson) * ex.factor * Math.max(1, height / 10);
  const need = Math.round(tr * 2) / 2;
  const picks = pickUnits(need, (f) => f.static === reach && (!inverter || f.inverter) && (!heating || f.heatPump), singlePhase).slice(0, 4);
  const tooBig = need > MAX_TR * 3;

  return (
    <section id="sizer" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Quick sizer"
          title="What size, which one, and what it costs"
          lead="A field thumb-rule for West UP summers to get you in the right range, priced from Daikin's current list. On the survey we replace it with a proper heat-load calculation."
        />
        <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div className="min-w-0 rounded-[16px] border border-kd-ink/10 bg-white p-5 md:p-7">
            <p className="kd-mono text-[11px] text-kd-ink/50">Space</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {USES.map((x) => (
                <Toggle key={x.id} on={x.id === use} onChange={() => setUse(x.id)} label={x.label} />
              ))}
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Stepper label="Floor area" value={area} onChange={setArea} min={100} max={10000} step={area >= 2000 ? 250 : 50} unit="sq ft" />
              <Stepper label="Ceiling height" value={height} onChange={setHeight} min={8} max={20} unit="ft" />
              {u.perPerson > 0 && <Stepper label="Guests at peak" value={people} onChange={setPeople} min={0} max={1000} step={10} />}
            </div>
            <p className="kd-mono mt-5 text-[11px] text-kd-ink/50">Above the space</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {EXPOSURES.map((x) => (
                <Toggle key={x.id} on={x.id === exposure} onChange={() => setExposure(x.id)} label={x.label} />
              ))}
            </div>
            <p className="kd-mono mt-5 text-[11px] text-kd-ink/50">Farthest grille from the unit</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {STATIC_ORDER.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={reach === c}
                  onClick={() => setReach(c)}
                  className={cn("rounded-[10px] border p-2.5 text-left text-[13px] leading-snug transition-colors", reach === c ? "border-kd-ink bg-kd-ink/5" : "border-kd-ink/15 hover:border-kd-ink/40")}
                >
                  <span className={cn("mb-1 block h-1 w-8 rounded-full", STATIC_TONE[c])} />
                  <span className="font-semibold text-kd-ink">{STATIC_CLASSES[c].reach}</span>
                </button>
              ))}
            </div>
            <p className="kd-mono mt-5 text-[11px] text-kd-ink/50">Must have</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <Toggle on={inverter} onChange={setInverter} label="Inverter" />
              <Toggle on={singlePhase} onChange={setSinglePhase} label="Single-phase supply" />
              <Toggle on={heating} onChange={setHeating} label="Winter heating" />
            </div>
          </div>

          <div className="flex min-w-0 flex-col rounded-[16px] bg-kd-navy p-5 text-kd-on-navy md:p-7">
            <Eyebrow onDark>Estimated load</Eyebrow>
            <p className="font-display text-[clamp(2.75rem,7vw,4rem)] font-extrabold leading-none tabular-nums text-white">
              {fmt(need, 1)}
              <span className="ml-2 text-xl font-semibold text-kd-on-navy-muted">TR</span>
            </p>
            <p className="mt-2 text-[14px]">
              ≈ {fmt(need * KW_PER_TR, 1)} kW · {STATIC_CLASSES[reach].label.toLowerCase()} · about {fmt(need * DUCT_M2_PER_TR)} m² of duct
            </p>

            <p className="kd-mono mt-6 text-[11px] text-kd-eyebrow-dark">Models that fit</p>
            {tooBig ? (
              <p className="mt-2 text-[15px]">
                That's beyond three ductables. A space this size is usually a{" "}
                <Link to={VRV_PATH} className="font-semibold text-kd-eyebrow-dark hover:underline">
                  VRV
                </Link>{" "}
                or an <a href="#ahu" className="font-semibold text-kd-eyebrow-dark hover:underline">AHU</a>.
              </p>
            ) : picks.length ? (
              <ul className="mt-2 grid gap-2">
                {picks.map((p) => {
                  const price = lowestMrp(p.model);
                  const inner = (
                    <>
                      <span className="grid h-11 w-16 flex-none place-items-center rounded-[8px] bg-white/90 p-1">
                        {p.family.image ? (
                          <img src={p.family.image} alt="" loading="lazy" className="max-h-9 w-auto object-contain" />
                        ) : (
                          <span className="font-mono text-[10px] font-bold text-kd-ink">{p.family.brand.toUpperCase()}</span>
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block break-words font-mono text-[14px] font-semibold text-white">
                          {p.count > 1 && <span className="text-kd-eyebrow-dark">{p.count} × </span>}
                          {p.family.brand} {p.model.model}
                        </span>
                        <span className="text-[12px] text-kd-on-navy-muted">
                          {p.family.name} · {trText(p.model.tr * p.count)} TR · {p.model.phase === 3 ? "3 phase" : "1 phase"}
                        </span>
                      </span>
                      <span className="flex-none text-right">
                        <span className="block font-display text-[15px] font-extrabold tabular-nums text-white">{price ? inr(price * p.count) : "Ask"}</span>
                        <span className="text-[11px] text-kd-on-navy-muted">{price ? "+ GST" : "for price"}</span>
                      </span>
                    </>
                  );
                  const cls = "group flex items-center gap-3 rounded-[10px] bg-white/5 px-3 py-2.5 transition-colors hover:bg-white/10";
                  return (
                    <li key={p.family.id} className="min-w-0">
                      {p.model.slug ? (
                        <Link to={`/product/${p.model.slug}`} className={cls}>
                          {inner}
                        </Link>
                      ) : (
                        <a href={`#${p.model.id}`} className={cls}>
                          {inner}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-2 text-[15px]">
                Nothing in the range matches every must-have at {fmt(need, 1)} TR.
                {singlePhase && need > 4 ? " Above about 4 TR ductables need a three-phase supply." : " Try relaxing one of them."}
              </p>
            )}
            <p className="mt-auto pt-5 text-[12px] leading-snug text-kd-on-navy-muted">
              Thumb-rule: {u.sqftPerTr} sq ft per TR for a {u.label.toLowerCase()}
              {u.perPerson ? `, plus ${u.perPerson} TR a guest` : ""}, ×{ex.factor} for {ex.label.toLowerCase()}, scaled for ceilings above 10 ft. Prices are Daikin set MRP
              from {PRICE_LIST_DATE} with the lower-priced remote; ducting and installation extra.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Price list ───────────────────────────────────────────────────────────── */

const PriceList = () => {
  const [brand, setBrand] = useState<Brand>("Daikin");
  const [famId, setFamId] = useState("daikin-fdmf");
  const [withGst, setWithGst] = useState(false);
  const [flash, setFlash] = useState<string | null>(null);

  // Deep links (#fdmf42crv16) open the right family and highlight the row.
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const m = DUCT_MODELS.find((x) => x.id === id);
      if (!m) return;
      const f = familyOf(m);
      setBrand(f.brand);
      setFamId(f.id);
      setFlash(m.id);
      requestAnimationFrame(() => document.getElementById(`row-${m.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }));
      window.setTimeout(() => setFlash(null), 2400);
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  const fams = DUCT_FAMILIES.filter((f) => f.brand === brand);
  const fam = fams.find((f) => f.id === famId) ?? fams[0];
  const models = DUCT_MODELS.filter((m) => m.family === fam.id);
  const shown = (n: number) => (withGst ? n * (1 + GST_RATE) : n);
  const priceCols = fam.remotes.length ? fam.remotes : null;
  const st = STATIC_CLASSES[fam.static];

  return (
    <section id="range" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow={`Price list · w.e.f. ${PRICE_LIST_DATE}`}
          title="Every ductable, with its price"
          lead="Daikin set MRP from the current list: indoor unit, outdoor unit and remote. Ducting, grilles, piping and installation depend on the run, so we quote them after the survey."
          aside={
            <div className="flex flex-wrap gap-1.5">
              <Toggle on={!withGst} onChange={() => setWithGst(false)} label="+ GST" />
              <Toggle on={withGst} onChange={() => setWithGst(true)} label="Incl. 18% GST" />
            </div>
          }
        />

        <div className="mb-4 flex flex-wrap gap-1.5">
          {(["Daikin", "Midea"] as const).map((b) => (
            <Toggle
              key={b}
              on={brand === b}
              onChange={() => {
                setBrand(b);
                setFamId(DUCT_FAMILIES.find((f) => f.brand === b)!.id);
              }}
              label={b}
            />
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[300px_1fr] lg:gap-8">
          {/* Family list: a scroller on mobile, a column on desktop */}
          <div role="tablist" aria-label={`${brand} ductable series`} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
            {fams.map((f) => {
              const ms = DUCT_MODELS.filter((m) => m.family === f.id);
              const from = ms.some((m) => m.mrp) ? Math.min(...ms.filter((m) => m.mrp).map((m) => lowestMrp(m)!)) : null;
              const on = f.id === fam.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setFamId(f.id)}
                  className={cn(
                    "flex min-w-[220px] items-center gap-3 rounded-[12px] border p-2.5 text-left transition-colors lg:min-w-0",
                    on ? "border-kd-ink bg-kd-ink text-white" : "border-kd-ink/10 bg-white hover:border-kd-ink/30",
                  )}
                >
                  <span className="grid h-12 w-16 flex-none place-items-center rounded-[8px] bg-kd-soft p-1">
                    {f.image ? <img src={f.image} alt="" loading="lazy" className="max-h-10 w-auto object-contain" /> : <span className="font-mono text-[10px] font-bold text-kd-ink/60">{f.brand.toUpperCase()}</span>}
                  </span>
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="flex items-center gap-1.5">
                      <i className={cn("h-2 w-2 flex-none rounded-full", STATIC_TONE[f.static])} />
                      <span className="truncate text-[14px] font-bold">{f.name}</span>
                    </span>
                    <span className={cn("mt-0.5 block text-[12px]", on ? "text-white/70" : "text-kd-body")}>
                      {ms.length > 1 ? `${trText(ms[0].tr)}–${trText(ms[ms.length - 1].tr)}` : trText(ms[0].tr)} TR · {from ? `from ${inr(shown(from))}` : "price on request"}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="min-w-0 overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
            <div className="grid gap-5 border-b border-border p-5 md:grid-cols-[220px_1fr] md:p-7">
              <div className="kd-grid-bg grid h-36 place-items-center rounded-[12px] bg-kd-soft p-3">
                {fam.image ? (
                  <img src={fam.image} alt={`${fam.brand} ${fam.name} ductable indoor unit`} loading="lazy" className="max-h-28 w-auto object-contain drop-shadow-[0_10px_14px_rgba(15,23,42,0.18)]" />
                ) : (
                  <span className="font-display text-2xl font-extrabold text-kd-ink/30">{fam.brand}</span>
                )}
              </div>
              <div>
                <p className={cn("kd-mono text-[11px]", STATIC_TEXT[fam.static])}>
                  {fam.brand} · {st.label}
                </p>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-kd-ink">{fam.name}</h3>
                <p className="mt-1 text-[14px] text-kd-body">{fam.note}.</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <Chip>{fam.inverter ? "Inverter" : "Fixed speed"}</Chip>
                  <Chip>{fam.heatPump ? "Heat & cool" : "Cooling only"}</Chip>
                  <Chip>{models[0].refrigerant}</Chip>
                  {fam.esp && <Chip>ESP {fam.esp}</Chip>}
                  {[...new Set(models.map((m) => m.phase))].map((p) => (
                    <Chip key={p}>{p === 3 ? "3 phase" : "1 phase"}</Chip>
                  ))}
                </div>
              </div>
            </div>

            {/* Header row (desktop) */}
            <div className="kd-mono hidden grid-cols-[1.5fr_0.7fr_0.6fr_1fr_1fr_auto] gap-3 border-b border-border bg-kd-soft px-7 py-2.5 text-[10px] text-kd-ink/50 md:grid">
              <span>Indoor / outdoor</span>
              <span>Capacity</span>
              <span>Supply</span>
              {priceCols ? priceCols.map((r) => <span key={r.id}>Set, {r.label.toLowerCase()}</span>) : <><span>Set MRP</span><span /></>}
              <span className="w-24" />
            </div>
            <ul>
              {models.map((m) => (
                <li
                  key={m.id}
                  id={`row-${m.id}`}
                  className={cn(
                    "grid grid-cols-2 gap-x-3 gap-y-2 border-b border-border px-5 py-4 transition-colors last:border-b-0 md:grid-cols-[1.5fr_0.7fr_0.6fr_1fr_1fr_auto] md:items-center md:px-7 md:py-3",
                    flash === m.id && "bg-kd-sky/15",
                  )}
                >
                  <span className="col-span-2 md:col-span-1">
                    <span className="block font-mono text-[14px] font-semibold text-kd-ink">{m.model}</span>
                    {m.outdoor && <span className="font-mono text-[12px] text-kd-body">{outdoorText(m)}</span>}
                    {m.twin && <span className="ml-1.5 rounded bg-kd-orange/15 px-1.5 py-0.5 text-[10px] font-semibold text-kd-orange">twin</span>}
                  </span>
                  <span className="text-[14px] text-kd-ink">
                    <span className="font-semibold tabular-nums">{trText(m.tr)} TR</span>
                    <span className="block text-[12px] text-kd-body">{fmt(m.kw ?? m.tr * KW_PER_TR, 1)} kW</span>
                  </span>
                  <span className="text-[14px] text-kd-ink">{m.phase === 3 ? "3 phase" : "1 phase"}</span>
                  {m.mrp ? (
                    (priceCols ?? [undefined]).map((r, i) => (
                      <span key={r?.id ?? "set"} className={cn("text-[14px]", !priceCols && "md:col-span-2")}>
                        <span className="kd-mono block text-[10px] text-kd-ink/50 md:hidden">{r ? `Set, ${r.label.toLowerCase()}` : "Set MRP"}</span>
                        <span className={cn("font-display text-[16px] font-extrabold tabular-nums", i === 0 ? "text-kd-ink" : "text-kd-ink/80")}>{inr(shown(setMrp(m, r)!))}</span>
                        <span className="ml-1 text-[12px] text-kd-body">{withGst ? "incl. GST" : "+ GST"}</span>
                      </span>
                    ))
                  ) : (
                    <span className="col-span-2 text-[14px] text-kd-body">Price on request</span>
                  )}
                  <span className="col-span-2 flex gap-2 md:col-span-1 md:w-24 md:flex-col md:gap-1">
                    {m.slug && (
                      <Link to={`/product/${m.slug}`} className="text-[13px] font-semibold text-kd-blue hover:underline">
                        Details →
                      </Link>
                    )}
                    <a href={quoteLink(`${fam.brand} ${m.model}${m.outdoor ? ` / ${outdoorText(m)}` : ""} (${trText(m.tr)} TR)`)} target="_blank" rel="noopener noreferrer" className="text-[13px] font-semibold text-kd-green hover:underline">
                      Get a quote
                    </a>
                  </span>
                </li>
              ))}
            </ul>
            <FamilyNote fam={fam} />
          </div>
        </div>
      </div>
    </section>
  );
};

const FamilyNote = ({ fam }: { fam: DuctFamily }) => (
  <p className="border-t border-border bg-kd-soft px-5 py-3 text-[12px] leading-snug text-kd-body md:px-7">
    {fam.brand === "Daikin"
      ? `${fam.remotes.length ? `Remote: wired ${fam.remotes[0].parts}${fam.remotes[1] ? `, or wireless ${fam.remotes[1].parts}` : ""}. ` : "Remote included. "}MRP as per Daikin's list from ${PRICE_LIST_DATE}; GST at 18% is extra. kW as rated by Daikin.`
      : "Midea prices change often; tap Details for the current shop price or ask us for a quote."}
  </p>
);

/* ── Air distribution: what's in the ceiling ─────────────────────────────── */

const HW = Object.fromEntries(HARDWARE_GROUPS.flatMap((g) => g.items).map((h) => [h.id, h])) as Record<string, Hardware>;

const SPOTS: { n: number; x: number; y: number; title: string; text: string; hw?: string; image?: string; quote?: string }[] = [
  { n: 1, x: 672, y: 50, title: "Outdoor unit", text: "On the roof or a ledge with free air around it. One outdoor unit per ductable (two on the 10.8 and 16.7 TR FDR).", quote: "Daikin ductable set" },
  { n: 2, x: 560, y: 64, title: "Refrigerant piping", text: "Insulated copper gas and liquid lines with the 4-core power and control cable alongside.", quote: "Refrigerant piping · Indoor–outdoor cabling" },
  { n: 3, x: 402, y: 82, title: "Ductable indoor unit", image: "/img/ductable/fdmf.webp", text: "Hung from the slab above the false ceiling. Return air goes in at the back, cold air comes out at the front.", quote: "Installation and commissioning" },
  { n: 4, x: 372, y: 122, title: "Canvas connection", text: "A flexible collar between the unit and the duct, so fan vibration doesn't travel down the ductwork.", quote: "Canvas connection" },
  { n: 5, x: 290, y: 76, title: "GI duct, insulated", text: "Factory-fabricated galvanised sheet ducts, wrapped in XLPE insulation so they don't sweat into the ceiling, with acoustic lining near the unit.", quote: "GI ducting · XLPE insulation · Acoustic lining" },
  { n: 6, x: 228, y: 120, title: "Volume control damper", text: "One per branch. Set during commissioning so the far room gets as much air as the near one.", hw: "vcd", quote: "Volume control dampers" },
  { n: 7, x: 92, y: 132, title: "Plenum box and slot diffuser", text: "A plenum box spreads the air along a linear slot that almost disappears into the ceiling.", hw: "slot", quote: "Grilles and diffusers" },
  { n: 8, x: 250, y: 190, title: "Ceiling diffuser", text: "A four-way square diffuser throws air along the ceiling so it settles gently, without a cold draught.", hw: "sq4", quote: "Grilles and diffusers" },
  { n: 9, x: 548, y: 190, title: "Return air grille", text: "An egg crate grille lets room air back up to the unit. Without a proper return the room pressurises and the throw falls short.", hw: "egg", quote: "Grilles and diffusers" },
  { n: 10, x: 440, y: 190, title: "Access door", text: "Set into the ceiling under the unit, so filters can be cleaned and the unit serviced without breaking the ceiling.", hw: "access" },
];

const Anatomy = () => {
  const [sel, setSel] = useState(3);
  const spot = SPOTS.find((s) => s.n === sel)!;
  const hw = spot.hw ? HW[spot.hw] : undefined;
  const sky = "hsl(var(--kd-sky))";
  const orange = "hsl(var(--kd-orange))";
  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-8">
      <BlueprintPanel className="p-3 sm:p-5">
        <p className="kd-mono mb-2 text-[10px] tracking-[0.14em] text-kd-on-navy-muted md:hidden">Swipe sideways · tap a number →</p>
        <div className="overflow-x-auto">
          <svg viewBox="0 0 720 300" className="w-full min-w-[620px]" role="img" aria-label="Cross-section of a ductable installation above a false ceiling">
            <style>{`
              @keyframes an-flow { to { stroke-dashoffset: -16; } }
              @keyframes an-drop { 0% { transform: translateY(-6px); opacity: 0; } 40% { opacity: 1; } 100% { transform: translateY(16px); opacity: 0; } }
              .an-flow { animation: an-flow 1s linear infinite; }
              .an-drop { animation: an-drop 1.8s ease-in infinite; }
              @media (prefers-reduced-motion: reduce) { .an-flow, .an-drop { animation: none; } }
            `}</style>
            {/* slab, false ceiling, wall */}
            <rect x="0" y="20" width="620" height="12" fill="white" fillOpacity="0.12" />
            <path d="M0 176 H620" stroke="white" strokeOpacity="0.55" strokeWidth="2" />
            <text x="8" y="44" className="fill-white/40 font-mono text-[9px]">SLAB</text>
            <text x="8" y="170" className="fill-white/40 font-mono text-[9px]">FALSE CEILING</text>
            <text x="8" y="290" className="fill-white/40 font-mono text-[9px]">ROOM</text>
            <rect x="612" y="20" width="10" height="276" fill="white" fillOpacity="0.12" />
            {/* outdoor unit on a ledge */}
            <path d="M622 108 H712" stroke="white" strokeOpacity="0.4" />
            <rect x="640" y="56" width="66" height="52" rx="4" fill="hsl(var(--kd-navy))" stroke="white" strokeOpacity="0.7" />
            <circle cx="673" cy="82" r="17" fill="none" stroke="white" strokeOpacity="0.6" />
            {/* refrigerant lines */}
            <path d="M500 70 H580 V64 H640" fill="none" stroke={orange} strokeWidth="2" />
            <path d="M500 76 H586 V72 H640" fill="none" stroke={orange} strokeWidth="1.2" strokeDasharray="3 2" />
            {/* hangers */}
            {[396, 486].map((x) => (
              <path key={x} d={`M${x} 32 V58`} stroke="white" strokeOpacity="0.35" />
            ))}
            {/* indoor unit */}
            <rect x="384" y="58" width="116" height="48" rx="4" fill="hsl(var(--kd-sky) / 0.18)" stroke={sky} />
            <text x="452" y="86" textAnchor="middle" className="fill-white font-mono text-[9px]">DUCTABLE</text>
            {/* drain */}
            <path d="M494 106 L520 112 L612 122" fill="none" stroke="white" strokeOpacity="0.45" strokeDasharray="4 3" />
            <text x="556" y="140" className="fill-white/40 font-mono text-[8px]">DRAIN</text>
            {/* return plenum */}
            <path d="M500 84 H536 V176" fill="none" stroke={orange} strokeOpacity="0.25" strokeWidth="14" />
            <path d="M548 176 V96 H504" fill="none" stroke={orange} strokeWidth="1.5" strokeDasharray="5 3" className="an-flow" />
            {/* canvas connection */}
            <path d="M372 64 l6 4 -6 4 6 4 -6 4 6 4 -6 4 6 4 -6 4 6 4" fill="none" stroke="white" strokeOpacity="0.8" />
            {/* main duct, insulated */}
            <rect x="60" y="62" width="312" height="38" fill="white" fillOpacity="0.06" stroke="white" strokeOpacity="0.5" />
            <rect x="64" y="66" width="304" height="30" fill="none" stroke={sky} strokeOpacity="0.5" />
            <path d="M370 81 H96" fill="none" stroke={sky} strokeWidth="1.5" strokeDasharray="5 3" className="an-flow" />
            {/* branch to square diffuser, with damper */}
            <rect x="236" y="100" width="28" height="76" fill="white" fillOpacity="0.06" stroke="white" strokeOpacity="0.5" />
            <path d="M240 112 L260 126" stroke="white" strokeWidth="2" />
            <path d="M250 100 V172" fill="none" stroke={sky} strokeWidth="1.5" strokeDasharray="5 3" className="an-flow" />
            <rect x="226" y="174" width="48" height="6" fill="white" />
            {/* plenum + slot at the far end */}
            <rect x="64" y="100" width="56" height="16" fill="white" fillOpacity="0.06" stroke="white" strokeOpacity="0.5" />
            <rect x="54" y="116" width="76" height="60" fill="white" fillOpacity="0.08" stroke="white" strokeOpacity="0.6" />
            <rect x="60" y="174" width="64" height="5" fill="white" />
            {/* access door + return grille */}
            <path d="M400 176 H484" stroke="white" strokeWidth="3" strokeDasharray="6 4" />
            <rect x="524" y="173" width="48" height="7" fill="none" stroke="white" />
            <path d="M530 176 h36" stroke="white" strokeOpacity="0.6" />
            {/* air into the room */}
            {[72, 92, 112].map((x, i) => (
              <path key={x} d={`M${x} 186 v14`} stroke={sky} strokeWidth="2" className="an-drop" style={{ animationDelay: `${i * 0.3}s` }} markerEnd="url(#an-arrow)" />
            ))}
            {[232, 250, 268].map((x, i) => (
              <path key={x} d={`M${x} 186 ${i === 1 ? "v16" : `l${(i - 1) * 16} 12`}`} stroke={sky} strokeWidth="2" className="an-drop" style={{ animationDelay: `${i * 0.25}s` }} />
            ))}
            {[534, 562].map((x, i) => (
              <path key={x} d={`M${x} 214 v-24`} stroke={orange} strokeWidth="2" strokeOpacity="0.8" className="an-flow" strokeDasharray="4 3" style={{ animationDelay: `${i * 0.3}s` }} />
            ))}
            <defs>
              <marker id="an-arrow" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="6" markerHeight="6" markerUnits="userSpaceOnUse" orient="auto">
                <path d="M0 0 L6 3 L0 6 z" fill={sky} />
              </marker>
            </defs>
            <text x="92" y="236" textAnchor="middle" className="fill-white/50 font-mono text-[8px]">COOL AIR</text>
            <text x="548" y="236" textAnchor="middle" className="fill-white/50 font-mono text-[8px]">RETURN</text>
            {/* hotspots */}
            {SPOTS.map((s) => (
              <g
                key={s.n}
                role="button"
                tabIndex={0}
                aria-label={s.title}
                aria-pressed={sel === s.n}
                onClick={() => setSel(s.n)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setSel(s.n))}
                className="cursor-pointer focus:outline-none"
              >
                <circle cx={s.x} cy={s.y} r="11" fill={sel === s.n ? "hsl(var(--kd-orange))" : "white"} stroke="hsl(var(--kd-navy))" strokeWidth="2" />
                <text x={s.x} y={s.y + 3.5} textAnchor="middle" className={cn("font-mono text-[10px] font-bold", sel === s.n ? "fill-white" : "fill-[hsl(var(--kd-navy))]")}>
                  {s.n}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </BlueprintPanel>

      <div className="flex flex-col rounded-[16px] border border-kd-ink/10 bg-white p-5 md:p-7">
        <p className="kd-mono text-[11px] text-kd-blue">Part {spot.n} of {SPOTS.length}</p>
        <h3 className="mt-1 font-display text-2xl font-extrabold text-kd-ink">{spot.title}</h3>
        {hw ? (
          <div className="mt-4 grid h-36 place-items-center rounded-[12px] bg-kd-navy p-4">
            <img src={hw.image} alt={hw.name} loading="lazy" className="max-h-28 w-auto object-contain" />
          </div>
        ) : spot.image ? (
          <div className="kd-grid-bg mt-4 grid h-36 place-items-center rounded-[12px] bg-kd-soft p-4">
            <img src={spot.image} alt="Daikin ductable indoor unit" loading="lazy" className="max-h-24 w-auto object-contain drop-shadow-[0_10px_14px_rgba(15,23,42,0.18)]" />
          </div>
        ) : null}
        <p className="mt-4 text-[15px] leading-relaxed text-kd-body">{spot.text}</p>
        {spot.quote && (
          <p className="mt-3 text-[13px] text-kd-ink">
            <span className="kd-mono text-[10px] text-kd-ink/50">In our quote · </span>
            {spot.quote}
          </p>
        )}
        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {SPOTS.map((s) => (
            <button
              key={s.n}
              type="button"
              onClick={() => setSel(s.n)}
              aria-label={s.title}
              aria-pressed={sel === s.n}
              className={cn("grid h-8 w-8 place-items-center rounded-full border font-mono text-[12px] font-bold transition-colors", sel === s.n ? "border-kd-orange bg-kd-orange text-white" : "border-kd-ink/15 text-kd-ink hover:border-kd-ink/40")}
            >
              {s.n}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const AirDistribution = () => {
  const [group, setGroup] = useState(HARDWARE_GROUPS[0].id);
  const g = HARDWARE_GROUPS.find((x) => x.id === group)!;
  return (
    <section id="air-distribution" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Above the ceiling"
          title="Everything between the unit and the room"
          lead="The machine is half the job. The other half is ducts, dampers and the grilles you'll look at every day. Tap a number to see each part."
        />
        <Anatomy />

        <div className="mt-12 md:mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-extrabold text-kd-ink md:text-3xl">Grilles, diffusers and nozzles we fit</h3>
              <p className="mt-1 max-w-2xl text-[15px] text-kd-body">{g.lead}</p>
            </div>
            <div role="tablist" aria-label="Hardware type" className="flex flex-wrap gap-1.5">
              {HARDWARE_GROUPS.map((x) => (
                <button
                  key={x.id}
                  type="button"
                  role="tab"
                  aria-selected={x.id === group}
                  onClick={() => setGroup(x.id)}
                  className={cn("rounded-full border px-3 py-1.5 text-[13px] font-semibold transition-colors", x.id === group ? "border-kd-ink bg-kd-ink text-white" : "border-kd-ink/15 bg-white text-kd-ink hover:border-kd-ink/40")}
                >
                  {x.label}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-3">
            {g.items.map((h) => (
              <article key={h.id} className="overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
                <div className="grid h-28 place-items-center bg-kd-navy p-4 md:h-44 md:p-6">
                  <img src={h.image} alt={h.name} loading="lazy" className="max-h-20 w-auto object-contain md:max-h-32" />
                </div>
                <div className="p-3.5 md:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-1.5">
                    <h4 className="font-display text-[15px] font-extrabold leading-tight text-kd-ink md:text-lg">{h.name}</h4>
                    {h.model && <Chip>{h.model}</Chip>}
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-kd-body md:text-[14px]">{h.text}</p>
                  <p className="mt-2 text-[12px] text-kd-ink md:mt-3 md:text-[13px]">
                    <span className="font-semibold">Where:</span> {h.where}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-[12px] text-kd-body">Product photos: Air Master. Grilles are powder-coated aluminium in white as standard; other RAL colours to order.</p>
        </div>
      </div>
    </section>
  );
};

/* ── AHU on a ductable outdoor unit ───────────────────────────────────────── */

const AHU_SECTIONS = [
  { label: "Mixing", f: 0.17 },
  { label: "Pre-filter", f: 0.09 },
  { label: "Cooling coil", f: 0.16 },
  { label: "Heating coil", f: 0.1 },
  { label: "DIDW fan", f: 0.48 },
];

const AhuElevation = ({ l, h, odus }: { l: number; h: number; odus: number }) => {
  const scale = 380 / 2736;
  const W = l * scale;
  const H = h * scale;
  const x0 = 20;
  const base = 190;
  const y0 = base - H;
  let x = x0;
  return (
    <svg viewBox="0 0 560 256" className="w-full" role="img" aria-label={`AHU casing ${fmt(l)} by ${fmt(h)} mm with ${odus} outdoor unit${odus > 1 ? "s" : ""}`}>
      <path d={`M0 ${base} H560`} stroke="white" strokeOpacity="0.3" />
      {AHU_SECTIONS.map((s, i) => {
        const w = W * s.f;
        const g = (
          <g key={s.label}>
            <rect x={x} y={y0} width={w} height={H} fill={i === 2 ? "hsl(var(--kd-sky) / 0.25)" : i === 3 ? "hsl(var(--kd-orange) / 0.2)" : "white"} fillOpacity={i === 2 || i === 3 ? 1 : 0.06} stroke="white" strokeOpacity="0.6" />
            {i === 1 && <path d={`M${x + w / 2} ${y0 + 4} V${y0 + H - 4}`} stroke="white" strokeOpacity="0.6" strokeDasharray="2 2" />}
            {i === 4 && <circle cx={x + w / 2} cy={y0 + H / 2} r={Math.min(w, H) * 0.32} fill="none" stroke="white" strokeOpacity="0.6" />}
            <text x={x + w / 2} y={base + 13 + (i % 2) * 11} textAnchor="middle" className="fill-white/70 font-mono text-[8px]">
              {s.label.toUpperCase()}
            </text>
          </g>
        );
        x += w;
        return g;
      })}
      {/* dimensions */}
      <path d={`M${x0} 232 H${x0 + W}`} stroke="white" strokeOpacity="0.5" />
      <text x={x0 + W / 2} y="248" textAnchor="middle" className="fill-white font-mono text-[9px]">
        L {fmt(l)} mm
      </text>
      <text x={x0 + W + 8} y={y0 + H / 2} className="fill-white font-mono text-[9px]">
        H {fmt(h)}
      </text>
      {/* refrigerant to outdoor units */}
      {Array.from({ length: odus }).map((_, i) => {
        const ox = 470;
        const oy = 80 + i * 66;
        return (
          <g key={i}>
            <path d={`M${x0 + W * 0.34} ${y0} V${y0 - 30 - i * 6} H${ox - 10} V${oy + 20} H${ox}`} fill="none" stroke="hsl(var(--kd-orange))" strokeWidth="1.5" strokeDasharray="4 3" />
            <rect x={ox} y={oy} width="70" height="46" rx="4" fill="hsl(var(--kd-navy))" stroke="white" strokeOpacity="0.7" />
            <circle cx={ox + 35} cy={oy + 23} r="15" fill="none" stroke="white" strokeOpacity="0.6" />
          </g>
        );
      })}
    </svg>
  );
};

const AhuOnDuctable = () => {
  const [odu, setOdu] = useState(AHU_OUTDOORS[2].model);
  const [count, setCount] = useState<1 | 2>(1);
  const o = AHU_OUTDOORS.find((x) => x.model === odu)!;
  const tr = o.tr * count;
  const cfm = tr * CFM_PER_TR;
  const cmh = cfm * CMH_PER_CFM;
  const casing = CITIZEN_TYPE_D.reduce((a, b) => (Math.abs(b.cmh - cmh) < Math.abs(a.cmh - cmh) ? b : a));
  return (
    <section id="ahu" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="When a ductable isn't enough"
          title="An AHU on the same outdoor unit"
          lead="Kitchens and halls that need lots of fresh air, rooms that need finer filters, or a duct run too long for any indoor unit: we fit a DX air handling unit in a plant room or on the roof and run it on Daikin condensing units."
        />
        <div className="grid gap-6 lg:grid-cols-[1fr_1.35fr] lg:gap-10">
          <div className="flex flex-col">
            <ul className="grid gap-3">
              {[
                ["A bigger fan, and the filters you need", "AHUs are built section by section: mixing box for fresh air, pre- and fine filters, cooling and heating coils, and a DIDW or plug fan sized for the duct."],
                ["Citizen, part of the Daikin group", "Daikin acquired Citizen Industries in 2021. Their AHUs have AHRI-certified casings and coils and Eurovent certification, with double-skin PUF panels on aluminium profiles."],
                ["Smart AHUs", "Built-in controller, sensors and an HMI screen; BACnet or Modbus for a BMS, and master–slave control of several AHUs."],
                ["Inverter control?", "A fixed-speed RR outdoor unit suits a steady load. For variable load or many AHUs, a VRV outdoor unit with an AHU kit gives inverter control."],
              ].map(([t, d]) => (
                <li key={t} className="rounded-[12px] border border-kd-ink/10 bg-white p-4">
                  <p className="font-display text-[16px] font-bold text-kd-ink">{t}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-kd-body">{d}</p>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to={AHU_PATH} className={kdButton.outline}>
                AHUs, filters and OTs <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to={VRV_PATH} className={kdButton.outline}>
                VRV with AHU kit
              </Link>
            </div>
          </div>

          <BlueprintPanel className="p-5 md:p-7">
            <Eyebrow onDark>Match an AHU to the outdoor unit</Eyebrow>
            <p className="kd-mono text-[11px] text-kd-on-navy-muted">Daikin condensing unit</p>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {AHU_OUTDOORS.map((x) => (
                <button
                  key={x.model}
                  type="button"
                  aria-pressed={odu === x.model}
                  onClick={() => setOdu(x.model)}
                  className={cn("rounded-[10px] border px-3 py-2 text-left transition-colors", odu === x.model ? "border-white bg-white text-kd-ink" : "border-white/20 text-white hover:border-white/50")}
                >
                  <span className="block font-mono text-[12px] font-semibold">{x.model}</span>
                  <span className={cn("text-[12px]", odu === x.model ? "text-kd-body" : "text-kd-on-navy-muted")}>{trText(x.tr)} TR</span>
                </button>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="kd-mono text-[11px] text-kd-on-navy-muted">Outdoor units on one AHU</span>
              {([1, 2] as const).map((c) => (
                <Toggle key={c} dark on={count === c} onChange={() => setCount(c)} label={c === 1 ? "One" : "Two"} />
              ))}
            </div>

            <div className="mt-5">
              <AhuElevation l={casing.l} h={casing.h} odus={count} />
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-[12px] bg-white/10 sm:grid-cols-4">
              {[
                { k: "Cooling", v: `${trText(tr)} TR`, s: `${fmt(tr * KW_PER_TR, 1)} kW` },
                { k: "Airflow", v: `${fmt(Math.round(cfm / 10) * 10)} CFM`, s: `≈ ${fmt(Math.round(cmh / 10) * 10)} m³/h` },
                { k: "Casing", v: `${fmt(casing.cmh)} m³/h`, s: `${fmt(casing.l)} × ${fmt(casing.w)} × ${fmt(casing.h)} mm` },
                { k: "Outdoor MRP", v: inr(o.mrp * count), s: "+ GST · AHU priced on selection" },
              ].map((c) => (
                <div key={c.k} className="bg-kd-navy p-3">
                  <dt className="kd-mono text-[10px] text-kd-on-navy-muted">{c.k}</dt>
                  <dd className="font-display text-[17px] font-extrabold tabular-nums text-white">{c.v}</dd>
                  <dd className="text-[11px] leading-snug text-kd-on-navy-muted">{c.s}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[12px] leading-snug text-kd-on-navy-muted">
              Airflow at a nominal {CFM_PER_TR} CFM per TR. Casing: the nearest standard Citizen Type D size (mixing box, pre-filter, cooling and heating coils, DIDW fan, 43 mm
              panels). The final coil, fan and filters are selected for your duct and fresh-air load.
            </p>
            <a href={quoteLink(`an AHU on ${count} × Daikin ${o.model} (${trText(tr)} TR)`)} target="_blank" rel="noopener noreferrer" className={cn(kdButton.primary, "mt-5 w-full")}>
              <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Ask for an AHU selection
            </a>
          </BlueprintPanel>
        </div>
      </div>
    </section>
  );
};

/* ── Ductable, VRV or splits ──────────────────────────────────────────────── */

const CHOICES = [
  {
    name: "Ductable",
    rows: ["One for the whole zone", "Grilles only", "One per unit", "Good with inverter", "Halls, showrooms, open offices, banquets"],
    highlight: true,
  },
  {
    name: "VRV",
    rows: ["Every room its own", "Concealed, cassette or wall", "One for up to 64 indoor units", "Best: runs only what's needed", "Hotels, hospitals, offices with many rooms"],
    href: VRV_PATH,
  },
  {
    name: "Splits",
    rows: ["Every room its own", "On the wall", "One per room", "Good with inverter", "A few separate rooms"],
    href: "/products/split-ac",
  },
];
const CHOICE_ROWS = ["Temperature control", "What you see", "Outdoor units", "Part-load efficiency", "Best for"];

const Choose = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading eyebrow="Before you pick" title="Ductable, VRV or splits?" lead="All three cool well. They differ in who controls the temperature and what you see on the ceiling." />
      <p className="kd-mono mb-2 text-[10px] tracking-[0.14em] text-kd-body md:hidden">Swipe sideways to see more →</p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left text-[14px]">
          <thead>
            <tr>
              <th className="w-[22%]" />
              {CHOICES.map((c) => (
                <th key={c.name} className={cn("rounded-t-[12px] px-4 pb-3 pt-4 font-display text-lg font-extrabold", c.highlight ? "bg-kd-blue text-white" : "text-kd-ink")}>
                  {c.href ? (
                    <Link to={c.href} className="hover:underline">
                      {c.name}
                    </Link>
                  ) : (
                    c.name
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CHOICE_ROWS.map((r, i) => (
              <tr key={r}>
                <th className="border-t border-border py-3 pr-4 font-normal text-kd-body">{r}</th>
                {CHOICES.map((c) => (
                  <td key={c.name} className={cn("border-t px-4 py-3 text-kd-ink", c.highlight ? "border-white/20 bg-kd-blue text-white" : "border-border", c.highlight && i === CHOICE_ROWS.length - 1 && "rounded-b-[12px]")}>
                    {c.rows[i]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </section>
);

/* ── Installation ─────────────────────────────────────────────────────────── */

const STEPS = [
  { t: "Survey and heat load", d: "We measure the space, count the people and lights, check the sun, and size the unit from a heat-load calculation.", tags: ["Heat load", "Site photos"] },
  { t: "Ceiling and duct route", d: "We plan the duct route and the depth it needs before the false ceiling is built, with an access door under the unit.", tags: ["False-ceiling depth", "Access door"] },
  { t: "Ducting and insulation", d: "Factory-fabricated GI ducts, XLPE insulation so they don't sweat into your ceiling, acoustic lining near the unit, and sealed joints.", tags: ["≈ 4 m² duct per TR", "XLPE"] },
  { t: "Grilles and return air", d: "Diffusers or jet nozzles placed for even throw, a damper on every branch, and a return path so the room doesn't pressurise.", tags: ["Diffusers", "VCDs", "Return grille"] },
  { t: "Piping, drain and power", d: "Insulated copper piping, a sloped drain, and the right supply: single phase up to 4 TR on most inverter models, three phase above.", tags: ["Copper piping", "1 / 3 phase"] },
  { t: "Commission and balance", d: "We set the dampers so every grille gets its air, check gas pressures and temperatures, and hand over with a service schedule.", tags: ["Air balancing", "AMC"] },
];

const Install = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading eyebrow="How we install" title="A ductable is only as good as its ducts" lead="Most ductable complaints are duct problems: undersized, unsealed or unbalanced. This is our checklist." />
      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
        <div className="border-t-2 border-kd-ink">
          {STEPS.map((s, i) => (
            <StepRow key={s.t} number={`0${i + 1}`} tone="blue" title={s.t} tags={s.tags}>
              {s.d}
            </StepRow>
          ))}
        </div>
        <aside className="h-fit rounded-[16px] bg-kd-navy p-5 text-kd-on-navy md:p-7">
          <Eyebrow onDark>Itemised, line by line</Eyebrow>
          <h3 className="font-display text-xl font-extrabold text-white">What's in our ductable quote</h3>
          <ol className="mt-4 grid gap-3">
            {QUOTE_SCOPE.map((q, i) => (
              <li key={q.item} className="grid grid-cols-[24px_1fr] gap-2 border-t border-white/10 pt-3">
                <span className="font-mono text-[12px] text-kd-eyebrow-dark">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block text-[14px] font-semibold text-white">{q.item}</span>
                  <span className="text-[13px] text-kd-on-navy-muted">{q.detail}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[12px] text-kd-on-navy-muted">Low-side quantities are measured on site and billed on actuals. GST at 18% on supply and on low-side work.</p>
        </aside>
      </div>
    </div>
  </section>
);

/* ── Projects, FAQ ────────────────────────────────────────────────────────── */

const Projects = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Installed by us"
        title="Ducted at schools, hotels and jewellers"
        aside={
          <Link to="/projects" className={kdButton.outline}>
            All projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      <div className="grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {DUCTABLE_PROJECTS.slice(0, 6).map((p) => (
          <ProjectCard key={p.name} project={p} tone="blue" />
        ))}
      </div>
      {DUCTABLE_PROJECTS.length > 6 && (
        <p className="mt-6 text-[14px] text-kd-body">
          Also: {DUCTABLE_PROJECTS.slice(6).map((p) => p.name).join(", ")}.
        </p>
      )}
    </div>
  </section>
);

const Faq = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
      <div>
        <Eyebrow tone="blue">FAQ</Eyebrow>
        <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">Ductable questions, answered</h2>
      </div>
      <div className="border-t-2 border-kd-ink">
        {DUCTABLE_FAQS.map((f) => (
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

const DuctableAC = () => {
  const jsonLd = useMemo(() => jsonLdString(buildDuctableJsonLd()), []);
  const url = abs(DUCTABLE_PATH);

  return (
    <>
      <Helmet>
        <title>{DUCTABLE_META.title}</title>
        <meta name="description" content={DUCTABLE_META.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={DUCTABLE_META.title} />
        <meta property="og:description" content={DUCTABLE_META.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(DUCTABLE_META.ogImage)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={DUCTABLE_META.title} />
        <meta name="twitter:description" content={DUCTABLE_META.description} />
        <script type="application/ld+json">{jsonLd}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <StaticPressure />
          <Sizer />
          <PriceList />
          <MitsubishiLink text="Ductable units from 1.5 to 4 ton, 12% below MRP." />
          <AirDistribution />
          <AhuOnDuctable />
          <Choose />
          <Install />
          <Projects />
          <Faq />
          <YouTubeVideos category="ductable-ac" title="Ductable ACs in action" description="Installations and explainers from our team." />

          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <Eyebrow onDark>False ceiling going up soon?</Eyebrow>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">Plan the ducts before the ceiling</h2>
                  <p className="mt-3 max-w-xl text-kd-on-navy-muted">
                    We visit, size the unit, mark the duct route and grille positions, and give your interior team the ceiling depth they need.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={`tel:${SITE.phoneAlt.tel}`} className={kdButton.primary}>
                    <Phone className="h-4 w-4" aria-hidden="true" /> Book a site visit
                  </a>
                  <a href={whatsappLink("Hi, I'd like a quote for a ductable AC.")} target="_blank" rel="noopener noreferrer" className={kdButton.ghost}>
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

export default DuctableAC;
