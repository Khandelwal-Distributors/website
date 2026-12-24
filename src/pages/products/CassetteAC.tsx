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
  CASSETTE_FAQS,
  CASSETTE_QUOTE_SCOPE,
  CAS_FAMILIES,
  CAS_LOWEST_SET_MRP,
  CAS_MAX_TR,
  CAS_MIN_TR,
  CAS_MODELS,
  CEILING_LIMITS,
  FLOWS,
  GST_RATE,
  MAX_M2_PER_UNIT,
  PANEL_PARTS,
  PRICE_LIST_DATE,
  ROOM_USES,
  SHAPES,
  SQFT_PER_M2,
  casFamilyOf,
  casKw,
  casLowestMrp,
  casSetMrp,
  type CassetteFamily,
  type CassetteModel,
  type CassetteShape,
  type FlowId,
  type RoomUseId,
} from "@/data/cassette";
import { CASSETTE_META, CASSETTE_PATH, CASSETTE_PROJECTS, buildCassetteJsonLd } from "@/seo/cassette";
import { DUCTABLE_PATH } from "@/seo/ductable";
import { VENTILATION_META } from "@/seo/ventilation";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const fmt = (n: number, digits = 0) => n.toLocaleString("en-IN", { maximumFractionDigits: digits, minimumFractionDigits: digits });
const inr = (n: number) => `₹${fmt(Math.round(n))}`;
const trText = (n: number) => fmt(n, n % 1 ? 2 : 0).replace(/(\.\d)0$/, "$1");
const quoteLink = (what: string) => whatsappLink(`Hi, I'd like a quote for ${what}.`);
const SHAPE_ORDER: CassetteShape[] = ["round", "surround", "compact", "oneway"];
const SHAPE_TONE: Record<CassetteShape, string> = { round: "bg-kd-sky", surround: "bg-kd-blue", compact: "bg-kd-green", oneway: "bg-kd-orange" };
const SHAPE_TEXT: Record<CassetteShape, string> = { round: "text-kd-sky", surround: "text-kd-blue", compact: "text-kd-green", oneway: "text-kd-orange" };

const Stepper = ({ label, value, onChange, min, max, step = 1, unit, digits = 0 }: { label: string; value: number; onChange: (n: number) => void; min: number; max: number; step?: number; unit?: string; digits?: number }) => {
  const round = (n: number) => Math.round(n * 100) / 100;
  return (
    <div>
      <span className="kd-mono text-[11px] text-kd-ink/50">{label}</span>
      <div className="mt-1.5 flex items-center justify-between rounded-[10px] border border-kd-ink/15 bg-white">
        <button type="button" onClick={() => onChange(round(Math.max(min, value - step)))} className="grid h-10 w-9 flex-none place-items-center text-kd-ink/60 hover:text-kd-ink" aria-label={`Less ${label}`}>
          <Minus className="h-4 w-4" />
        </button>
        <span className="whitespace-nowrap font-display text-base font-extrabold tabular-nums text-kd-ink sm:text-lg">
          {fmt(value, digits)}
          {unit && <span className="ml-1 text-[12px] font-semibold text-kd-ink/50">{unit}</span>}
        </span>
        <button type="button" onClick={() => onChange(round(Math.min(max, value + step)))} className="grid h-10 w-9 flex-none place-items-center text-kd-ink/60 hover:text-kd-ink" aria-label={`More ${label}`}>
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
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

/* ── Hero: a reflected ceiling plan ──────────────────────────────────────── */

const HERO_SHAPES: { id: CassetteShape; label: string }[] = [
  { id: "round", label: "Round flow" },
  { id: "compact", label: "600 × 600" },
  { id: "oneway", label: "1-way" },
];

/** Arrows for one cassette on the plan, centred at (cx, cy); 1 tile = 30 px = 600 mm. */
const PlanUnit = ({ shape, cx, cy }: { shape: CassetteShape; cx: number; cy: number }) => {
  const arrow = (dx: number, dy: number, k: number) => {
    const len = 26;
    return (
      <line
        key={k}
        x1={cx + dx * 22}
        y1={cy + dy * 22}
        x2={cx + dx * (22 + len)}
        y2={cy + dy * (22 + len)}
        stroke="hsl(var(--kd-sky))"
        strokeWidth="2"
        strokeDasharray="5 4"
        className="cs-flow"
        markerEnd="url(#cs-head)"
      />
    );
  };
  if (shape === "oneway") {
    return (
      <g>
        <rect x={cx - 41} y={cy - 18} width="82" height="36" rx="3" fill="hsl(var(--kd-navy))" stroke="white" strokeOpacity="0.7" />
        <rect x={cx - 34} y={cy + 6} width="68" height="6" rx="2" fill="white" fillOpacity="0.35" />
        {[-24, 0, 24].map((x, i) => (
          <line key={i} x1={cx + x} y1={cy + 20} x2={cx + x} y2={cy + 62} stroke="hsl(var(--kd-sky))" strokeWidth="2" strokeDasharray="5 4" className="cs-flow" markerEnd="url(#cs-head)" />
        ))}
      </g>
    );
  }
  const half = shape === "compact" ? 23 : 31;
  const dirs = shape === "round" ? [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]] : [[1, 0], [-1, 0], [0, 1], [0, -1]];
  return (
    <g>
      <rect x={cx - half} y={cy - half} width={half * 2} height={half * 2} rx="4" fill="hsl(var(--kd-navy))" stroke="white" strokeOpacity="0.7" />
      {shape === "round" ? (
        <circle cx={cx} cy={cy} r={half - 7} fill="none" stroke="white" strokeOpacity="0.45" strokeWidth="3" />
      ) : (
        <rect x={cx - half + 6} y={cy - half + 6} width={(half - 6) * 2} height={(half - 6) * 2} fill="none" stroke="white" strokeOpacity="0.45" strokeWidth="2" />
      )}
      <rect x={cx - 9} y={cy - 9} width="18" height="18" fill="white" fillOpacity="0.15" />
      {dirs.map(([dx, dy], i) => arrow(dx, dy, i))}
    </g>
  );
};

const CeilingPlan = ({ shape }: { shape: CassetteShape }) => {
  const cols = 12;
  const rows = 7;
  const t = 30;
  const units = shape === "oneway" ? [[90, 40], [270, 40]] : [[90, 105], [270, 105]];
  return (
    <svg viewBox={`0 0 ${cols * t} ${rows * t}`} className="w-full" role="img" aria-label={`Reflected ceiling plan with two ${SHAPES[shape].label.toLowerCase()} cassettes on a 600 mm grid`}>
      <defs>
        <marker id="cs-head" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="hsl(var(--kd-sky))" />
        </marker>
      </defs>
      <style>{`
        @keyframes cs-flow { to { stroke-dashoffset: -18; } }
        .cs-flow { animation: cs-flow 1s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .cs-flow { animation: none; } }
      `}</style>
      {Array.from({ length: cols + 1 }, (_, i) => (
        <line key={`v${i}`} x1={i * t} y1="0" x2={i * t} y2={rows * t} stroke="white" strokeOpacity="0.12" />
      ))}
      {Array.from({ length: rows + 1 }, (_, i) => (
        <line key={`h${i}`} x1="0" y1={i * t} x2={cols * t} y2={i * t} stroke="white" strokeOpacity="0.12" />
      ))}
      {[[180, 45], [180, 165], [30, 165], [330, 165]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill="white" fillOpacity="0.25" />
      ))}
      {units.map(([x, y], i) => (
        <PlanUnit key={`${shape}-${i}`} shape={shape} cx={x} cy={y} />
      ))}
      <text x="6" y={rows * t - 6} className="fill-white/40 font-mono text-[8px]">
        1 TILE = 600 MM
      </text>
    </svg>
  );
};

const Hero = () => {
  const [shape, setShape] = useState<CassetteShape>("round");
  const s = SHAPES[shape];
  return (
    <section className="relative overflow-hidden border-b border-kd-ink/10 bg-[radial-gradient(110%_90%_at_90%_0%,hsl(var(--kd-sky)/0.14),transparent_60%)]">
      <div className="container mx-auto grid items-center gap-10 px-4 pb-10 pt-8 md:pb-14 md:pt-14 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <div>
          <nav aria-label="Breadcrumb" className="kd-mono mb-5 text-[11px] text-kd-ink/50">
            <Link to="/" className="hover:text-kd-ink">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="hover:text-kd-ink">Products</Link>
            <span className="mx-2">/</span>
            <span className="text-kd-blue">Cassette ACs</span>
          </nav>
          <Eyebrow tone="blue">Cassette ACs · Daikin</Eyebrow>
          <h1 className="kd-display text-[clamp(2.375rem,5.6vw,4.25rem)]">
            Cool from the ceiling.
            <br />
            <span className="text-kd-blue">In every direction.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-kd-body md:text-lg">
            A cassette sits flush in the false ceiling and blows air out on all four sides, so a hall, a classroom or a shop floor cools evenly with nothing on the walls
            and no ducts to build.
          </p>
          <dl className="mt-7 grid grid-cols-2 border-y border-kd-ink/10 sm:grid-cols-4">
            {[
              { v: inr(CAS_LOWEST_SET_MRP), l: "Daikin set, + GST" },
              { v: `${trText(Math.round(CAS_MIN_TR * 2) / 2)}–${trText(Math.round(CAS_MAX_TR * 2) / 2)}`, l: "TR per cassette" },
              { v: `${CAS_MODELS.length}`, l: "Daikin sets priced" },
              { v: `${CASSETTE_PROJECTS.length}`, l: "cassette projects" },
            ].map((x) => (
              <div key={x.l} className="py-4 pr-2">
                <dd className="font-display text-[clamp(1.5rem,3.6vw,2.25rem)] font-extrabold leading-none tabular-nums text-kd-ink">{x.v}</dd>
                <dt className="mt-1 text-[13px] text-kd-body">{x.l}</dt>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#ceiling" className={kdButton.dark}>
              Check my ceiling <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#range" className={kdButton.outline}>
              See the price list
            </a>
          </div>
        </div>

        <BlueprintPanel className="p-4 sm:p-6 md:p-7">
          <div className="flex items-center justify-between gap-3">
            <span className="kd-mono text-[11px] text-kd-eyebrow-dark">Reflected ceiling plan</span>
            <div role="tablist" aria-label="Cassette type" className="flex gap-1 rounded-[10px] bg-white/5 p-1">
              {HERO_SHAPES.map((x) => (
                <button
                  key={x.id}
                  type="button"
                  role="tab"
                  aria-selected={shape === x.id}
                  onClick={() => setShape(x.id)}
                  className={cn("rounded-[7px] px-2.5 py-1.5 text-[12px] font-semibold transition-colors sm:px-3 sm:text-[13px]", shape === x.id ? "bg-white text-kd-ink" : "text-kd-on-navy hover:text-white")}
                >
                  {x.label}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <CeilingPlan shape={shape} />
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-[12px] bg-white/10">
            {[
              { v: s.flow, l: "airflow" },
              { v: s.body.split(",")[1]?.trim() ?? s.body, l: "height in the ceiling" },
              { v: s.panel, l: "panel" },
            ].map((c) => (
              <div key={c.l} className="bg-kd-navy p-3">
                <dd className="text-[13px] font-bold leading-snug text-white sm:text-[14px]">{c.v}</dd>
                <dt className="mt-0.5 text-[12px] leading-snug text-kd-on-navy-muted">{c.l}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[12px] text-kd-on-navy-muted">{s.text}</p>
        </BlueprintPanel>
      </div>
    </section>
  );
};

/* ── Ceiling check: void depth and room height ───────────────────────────── */

const SETTING_NAMES = ["Standard setting", "High-ceiling setting 1", "High-ceiling setting 2"];

/** Body height (mm) a shape needs, for the chosen size class. */
const bodyFor = (shape: CassetteShape, large: boolean) =>
  shape === "round" || shape === "surround" ? (large ? 298 : 256) : shape === "compact" ? 286 : 145;
const CLEARANCE = 20;

const Section = ({ voidMm, height, body, reach }: { voidMm: number; height: number; body: number; reach: number | null }) => {
  // Not to scale between void and room: the void is drawn at 0.22 px/mm, the room at 44 px/m.
  const slabY = 14;
  const voidPx = Math.min(voidMm, 520) * 0.22;
  const ceilY = slabY + 14 + voidPx;
  const roomPx = height * 44;
  const floorY = ceilY + roomPx;
  const bodyPx = body * 0.22;
  const fits = body + CLEARANCE <= voidMm;
  const reachPx = reach ? Math.min(roomPx, reach * 44) : roomPx * 0.55;
  const ok = reach !== null && reach >= height;
  return (
    <svg viewBox={`0 0 360 ${floorY + 22}`} className="w-full" role="img" aria-label={`Section: ${voidMm} mm ceiling void, ${height} m room`}>
      <rect x="0" y={slabY} width="360" height="14" fill="white" fillOpacity="0.25" />
      <text x="6" y={slabY + 10} className="fill-white/70 font-mono text-[8px]">SLAB</text>
      <line x1="0" y1={ceilY} x2="360" y2={ceilY} stroke="white" strokeOpacity="0.7" strokeWidth="2" />
      <text x="6" y={ceilY - 4} className="fill-white/60 font-mono text-[8px]">FALSE CEILING</text>
      {/* void dimension */}
      <line x1="330" y1={slabY + 14} x2="330" y2={ceilY} stroke="hsl(var(--kd-sky))" />
      <text x="326" y={(slabY + 14 + ceilY) / 2 + 3} textAnchor="end" className="fill-[hsl(var(--kd-sky))] font-mono text-[9px]">
        {voidMm} MM
      </text>
      {/* the unit */}
      <rect
        x="140"
        y={ceilY - bodyPx}
        width="80"
        height={bodyPx}
        rx="2"
        fill={fits ? "hsl(var(--kd-sky) / 0.25)" : "hsl(var(--kd-orange) / 0.35)"}
        stroke={fits ? "hsl(var(--kd-sky))" : "hsl(var(--kd-orange))"}
      />
      <rect x="128" y={ceilY - 1} width="104" height="6" rx="1" fill="white" />
      <text x="180" y={ceilY - bodyPx / 2 + 3} textAnchor="middle" className="fill-white font-mono text-[8px]">
        {body} MM
      </text>
      {/* throw */}
      {[-1, 1].map((d) => (
        <path
          key={d}
          d={`M ${180 + d * 52} ${ceilY + 6} Q ${180 + d * 110} ${ceilY + 20}, ${180 + d * 118} ${ceilY + reachPx}`}
          fill="none"
          stroke={ok ? "hsl(var(--kd-sky))" : "hsl(var(--kd-orange))"}
          strokeWidth="2"
          strokeDasharray="5 4"
          className="cs-flow"
        />
      ))}
      <line x1="0" y1={floorY} x2="360" y2={floorY} stroke="white" strokeOpacity="0.7" strokeWidth="2" />
      <text x="6" y={floorY + 14} className="fill-white/60 font-mono text-[8px]">FLOOR</text>
      <line x1="348" y1={ceilY} x2="348" y2={floorY} stroke="white" strokeOpacity="0.4" />
      <text x="344" y={(ceilY + floorY) / 2 + 3} textAnchor="end" className="fill-white/70 font-mono text-[9px]">
        {fmt(height, 1)} M
      </text>
    </svg>
  );
};

const CeilingCheck = () => {
  const [voidMm, setVoid] = useState(300);
  const [height, setHeight] = useState(3.0);
  const [large, setLarge] = useState(false);
  const [flow, setFlow] = useState<FlowId>("all");

  const limits = CEILING_LIMITS[large ? "large" : "small"][flow];
  const settingIdx = limits.findIndex((l) => l !== null && height <= l);
  const reach = settingIdx >= 0 ? limits[settingIdx] : Math.max(...limits.filter((l): l is number => l !== null));
  const body = bodyFor("round", large);

  const verdicts = SHAPE_ORDER.filter((sh) => !(large && (sh === "compact" || sh === "oneway"))).map((sh) => {
    const b = bodyFor(sh, large);
    return { sh, b, fits: b + CLEARANCE <= voidMm };
  });

  return (
    <section id="ceiling" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Check your ceiling"
          title="Will it fit, and will the air reach the floor?"
          lead="Two numbers decide a cassette: the gap between the slab and the false ceiling, and the height from the false ceiling to the floor. Set yours."
        />
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
          <div className="grid h-fit gap-5 rounded-[16px] border border-kd-ink/10 bg-kd-soft p-5 md:p-7">
            <div className="grid grid-cols-2 gap-3">
              <Stepper label="Ceiling void" value={voidMm} onChange={setVoid} min={120} max={500} step={10} unit="mm" />
              <Stepper label="Room height" value={height} onChange={setHeight} min={2.4} max={5} step={0.1} unit="m" digits={1} />
            </div>
            <div>
              <span className="kd-mono text-[11px] text-kd-ink/50">Cassette size</span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                <Toggle on={!large} onChange={() => setLarge(false)} label="Up to 2 TR" />
                <Toggle on={large} onChange={() => setLarge(true)} label="2.5 to 4 TR" />
              </div>
            </div>
            <div>
              <span className="kd-mono text-[11px] text-kd-ink/50">Flow pattern</span>
              <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {FLOWS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={flow === f.id}
                    onClick={() => setFlow(f.id)}
                    className={cn(
                      "flex flex-col items-center gap-1.5 rounded-[10px] border p-2 text-[12px] font-semibold transition-colors",
                      flow === f.id ? "border-kd-ink bg-kd-ink text-white" : "border-kd-ink/15 bg-white text-kd-ink hover:border-kd-ink/40",
                    )}
                  >
                    <FlowGlyph id={f.id} />
                    {f.label}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[13px] text-kd-body">{FLOWS.find((f) => f.id === flow)!.use}</p>
            </div>
            <ul className="grid gap-2 border-t border-kd-ink/10 pt-4">
              {verdicts.map((v) => (
                <li key={v.sh} className="flex items-start gap-2 text-[14px]">
                  <span className={cn("mt-1 grid h-4 w-4 flex-none place-items-center rounded-full", v.fits ? "bg-kd-green" : "bg-kd-ink/15")}>
                    {v.fits ? <Check className="h-3 w-3 text-white" aria-hidden="true" /> : <Minus className="h-3 w-3 text-kd-ink/50" aria-hidden="true" />}
                  </span>
                  <span>
                    <span className="font-semibold text-kd-ink">{SHAPES[v.sh].label}</span>{" "}
                    <span className="text-kd-body">
                      {v.fits ? `fits: ${v.b} mm body + ${CLEARANCE} mm to hang and level.` : `needs about ${v.b + CLEARANCE} mm.`}
                    </span>
                  </span>
                </li>
              ))}
              {!verdicts.some((v) => v.fits) && (
                <li className="text-[13px] text-kd-body">
                  Too shallow for any cassette. A hi-wall split or, with a little more depth, a slim{" "}
                  <Link to={DUCTABLE_PATH} className="font-semibold text-kd-blue hover:underline">
                    low-static ductable
                  </Link>{" "}
                  is the way.
                </li>
              )}
            </ul>
          </div>

          <BlueprintPanel className="p-4 sm:p-6 md:p-7">
            <span className="kd-mono text-[11px] text-kd-eyebrow-dark">Section through the room</span>
            <div className="mt-3">
              <Section voidMm={voidMm} height={height} body={body} reach={settingIdx >= 0 ? reach : null} />
            </div>
            <div className="mt-4 rounded-[12px] bg-white/5 p-4">
              {settingIdx >= 0 ? (
                <>
                  <p className="font-display text-xl font-extrabold text-white">{SETTING_NAMES[settingIdx]}</p>
                  <p className="mt-1 text-[14px] text-kd-on-navy-muted">
                    A round-flow cassette {large ? "of 2.5 to 4 TR" : "up to 2 TR"} on {FLOWS.find((f) => f.id === flow)!.label.toLowerCase()} flow reaches the floor at {fmt(height, 1)} m
                    {settingIdx > 0 ? ", once we set the high-ceiling mode on the remote at commissioning." : " at its factory setting."}
                  </p>
                </>
              ) : (
                <>
                  <p className="font-display text-xl font-extrabold text-kd-orange">Too high for a cassette</p>
                  <p className="mt-1 text-[14px] text-kd-on-navy-muted">
                    Even on its highest setting this pattern carries air to about {fmt(reach, 1)} m. Above that, cool air hangs at the top: use a{" "}
                    <Link to={DUCTABLE_PATH} className="font-semibold text-kd-eyebrow-dark hover:underline">
                      ductable with jet nozzles
                    </Link>{" "}
                    or a floor-standing unit.
                  </p>
                </>
              )}
            </div>
            <table className="mt-4 w-full text-left text-[12px] text-kd-on-navy-muted">
              <caption className="kd-mono mb-2 text-left text-[10px] text-kd-on-navy-muted">Highest ceiling (m): standard / high 1 / high 2</caption>
              <thead>
                <tr className="text-white">
                  <th className="py-1 font-semibold">Pattern</th>
                  <th className="py-1 font-semibold">Up to 2 TR</th>
                  <th className="py-1 font-semibold">2.5–4 TR</th>
                </tr>
              </thead>
              <tbody>
                {FLOWS.map((f) => (
                  <tr key={f.id} className={cn("border-t border-white/10", f.id === flow && "text-white")}>
                    <td className="py-1.5">{f.label}</td>
                    {(["small", "large"] as const).map((c) => (
                      <td key={c} className={cn("py-1.5 tabular-nums", f.id === flow && (c === "large") === large && "font-bold text-kd-eyebrow-dark")}>
                        {CEILING_LIMITS[c][f.id].map((v) => (v ? fmt(v, 1) : "–")).join(" / ")}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-[11px] text-kd-on-navy-muted">Daikin round-flow figures. 3-way and 2-way need sealing pieces on the unused outlets, and get a little louder.</p>
          </BlueprintPanel>
        </div>
      </div>
    </section>
  );
};

const FlowGlyph = ({ id }: { id: FlowId }) => {
  const open = { all: [1, 1, 1, 1], "4": [1, 1, 1, 1], "3": [1, 1, 1, 0], "2": [1, 0, 1, 0] }[id];
  const sides = [
    { x1: 8, y1: 4, x2: 24, y2: 4 },
    { x1: 28, y1: 8, x2: 28, y2: 24 },
    { x1: 8, y1: 28, x2: 24, y2: 28 },
    { x1: 4, y1: 8, x2: 4, y2: 24 },
  ];
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
      <rect x="8" y="8" width="16" height="16" rx="2" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeOpacity="0.5" />
      {sides.map((s, i) => (
        <line key={i} {...s} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeOpacity={open[i] ? 1 : 0.15} />
      ))}
      {id === "all" &&
        [
          [4, 4],
          [28, 4],
          [28, 28],
          [4, 28],
        ].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.8" fill="currentColor" />)}
    </svg>
  );
};

/* ── Room planner: how many cassettes, which ones, where ─────────────────── */

const PLANNER_FAMILIES = ["fcmf-cv", "fcfq", "fca", "fcqf"];

const pickModel = (famId: string, tr: number): CassetteModel | undefined => {
  const ms = CAS_MODELS.filter((m) => m.family === famId && m.tr >= tr * 0.97).sort((a, b) => a.tr - b.tr || a.phase - b.phase);
  return ms[0];
};

const planRoom = (areaM2: number, tr: number, famId: string) => {
  const famMax = Math.max(...CAS_MODELS.filter((m) => m.family === famId).map((m) => m.tr));
  let n = Math.max(1, Math.ceil(tr / famMax), Math.ceil(areaM2 / MAX_M2_PER_UNIT));
  let model = pickModel(famId, tr / n);
  while (!model && n < 40) {
    n++;
    model = pickModel(famId, tr / n);
  }
  return { n, model };
};

const RoomPlan = ({ l, w, n }: { l: number; w: number; n: number }) => {
  const W = 360;
  const H = Math.max(120, Math.min(260, (W * w) / l));
  const sx = W / l;
  const sy = H / w;
  const cols = Math.max(1, Math.min(n, Math.round(Math.sqrt((n * l) / w))));
  const rows = Math.ceil(n / cols);
  const unit = Math.max(10, Math.min(22, 0.95 * Math.min(sx, sy)));
  const pts: [number, number][] = [];
  for (let r = 0; r < rows; r++) {
    const inRow = r === rows - 1 ? n - cols * (rows - 1) : cols;
    for (let c = 0; c < inRow; c++) pts.push([((c + 0.5) * W) / inRow, ((r + 0.5) * H) / rows]);
  }
  const reach = Math.min(W / cols, H / rows) / 2;
  return (
    <svg viewBox={`-2 -2 ${W + 4} ${H + 20}`} className="w-full" role="img" aria-label={`${n} cassettes laid out in a ${fmt(l, 1)} by ${fmt(w, 1)} metre room`}>
      <rect x="0" y="0" width={W} height={H} fill="white" fillOpacity="0.04" stroke="white" strokeOpacity="0.6" strokeWidth="2" />
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={reach * 0.92} fill="hsl(var(--kd-sky) / 0.12)" stroke="hsl(var(--kd-sky))" strokeOpacity="0.5" strokeDasharray="4 4" />
          <rect x={x - unit / 2} y={y - unit / 2} width={unit} height={unit} rx="2" fill="hsl(var(--kd-navy))" stroke="white" strokeOpacity="0.8" />
          <circle cx={x} cy={y} r={unit * 0.3} fill="none" stroke="white" strokeOpacity="0.6" />
        </g>
      ))}
      <text x={W / 2} y={H + 14} textAnchor="middle" className="fill-white/60 font-mono text-[9px]">
        {fmt(l, 1)} M × {fmt(w, 1)} M
      </text>
    </svg>
  );
};

const Planner = () => {
  const [l, setL] = useState(12);
  const [w, setW] = useState(8);
  const [use, setUse] = useState<RoomUseId>("office");
  const [famId, setFamId] = useState("fcfq");

  const area = l * w;
  const sqft = area * SQFT_PER_M2;
  const tr = sqft / ROOM_USES.find((u) => u.id === use)!.sqftPerTr;
  const { n, model } = planRoom(area, tr, famId);
  const fam = CAS_FAMILIES.find((f) => f.id === famId)!;
  const each = model ? casLowestMrp(model) : 0;

  return (
    <section id="planner" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Plan a room"
          title="How many cassettes, and where"
          lead={`One cassette cools about ${MAX_M2_PER_UNIT} m² well; past that the corners go warm, so a big room gets several smaller units rather than one large one. A rule-of-thumb estimate; we confirm it with a heat-load survey.`}
        />
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-10">
          <div className="grid h-fit gap-5 rounded-[16px] border border-kd-ink/10 bg-white p-5 md:p-7">
            <div className="grid grid-cols-2 gap-3">
              <Stepper label="Length" value={l} onChange={setL} min={3} max={40} step={0.5} unit="m" digits={1} />
              <Stepper label="Width" value={w} onChange={setW} min={3} max={25} step={0.5} unit="m" digits={1} />
            </div>
            <div>
              <span className="kd-mono text-[11px] text-kd-ink/50">Used as</span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {ROOM_USES.map((u) => (
                  <Toggle key={u.id} on={use === u.id} onChange={() => setUse(u.id)} label={u.label} />
                ))}
              </div>
            </div>
            <div>
              <span className="kd-mono text-[11px] text-kd-ink/50">Series</span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {PLANNER_FAMILIES.map((id) => {
                  const f = CAS_FAMILIES.find((x) => x.id === id)!;
                  return <Toggle key={id} on={famId === id} onChange={() => setFamId(id)} label={`${f.name}${f.heatPump ? " (heats)" : ""}`} />;
                })}
              </div>
              <p className="mt-2 text-[13px] text-kd-body">{fam.note}.</p>
            </div>
            <dl className="grid grid-cols-3 gap-3 border-t border-kd-ink/10 pt-4">
              {[
                { v: fmt(area), u: "m²", l: `${fmt(sqft)} sq ft` },
                { v: fmt(tr, 1), u: "TR", l: "estimated load" },
                { v: `${n}`, u: n > 1 ? "units" : "unit", l: model ? `${trText(model.tr)} TR each` : "" },
              ].map((x) => (
                <div key={x.l}>
                  <dd className="font-display text-2xl font-extrabold tabular-nums text-kd-ink">
                    {x.v}
                    <span className="ml-1 text-[13px] font-semibold text-kd-ink/50">{x.u}</span>
                  </dd>
                  <dt className="text-[12px] text-kd-body">{x.l}</dt>
                </div>
              ))}
            </dl>
          </div>

          <BlueprintPanel className="p-4 sm:p-6 md:p-7">
            <span className="kd-mono text-[11px] text-kd-eyebrow-dark">Plan view</span>
            <div className="mt-3">
              <RoomPlan l={l} w={w} n={n} />
            </div>
            {model && (
              <div className="mt-4 grid gap-3 rounded-[12px] bg-white/5 p-4 sm:grid-cols-[1fr_auto] sm:items-end">
                <div className="min-w-0">
                  <p className="kd-mono text-[10px] text-kd-on-navy-muted">Suggested</p>
                  <p className="font-display text-lg font-extrabold text-white">
                    {n} × Daikin {model.model}
                  </p>
                  <p className="break-words font-mono text-[12px] text-kd-on-navy-muted">
                    {model.outdoor} · {trText(model.tr)} TR · {model.phase === 3 ? "3 phase" : "1 phase"} · {model.star} star
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="font-display text-2xl font-extrabold tabular-nums text-white">{inr(each * n)}</p>
                  <p className="text-[12px] text-kd-on-navy-muted">
                    {n > 1 ? `${n} × ${inr(each)}` : "set MRP"} + GST
                  </p>
                </div>
              </div>
            )}
            <div className="mt-4 flex flex-wrap gap-3">
              {model && (
                <a href={`#${model.id}`} className={kdButton.ghost}>
                  See it in the list
                </a>
              )}
              <a
                href={quoteLink(`${n} cassette AC${n > 1 ? "s" : ""} for a ${fmt(l, 1)} × ${fmt(w, 1)} m ${ROOM_USES.find((u) => u.id === use)!.label.toLowerCase()}`)}
                target="_blank"
                rel="noopener noreferrer"
                className={kdButton.primary}
              >
                <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Get this quoted
              </a>
            </div>
          </BlueprintPanel>
        </div>
      </div>
    </section>
  );
};

/* ── The four shapes ─────────────────────────────────────────────────────── */

const Shapes = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading eyebrow="Four shapes" title="Not every cassette is a 950 mm square" lead="The panel you see, the depth it needs and the way it blows all change with the shape. Pick the shape first; the tonnage follows." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {SHAPE_ORDER.map((id) => {
          const s = SHAPES[id];
          const fams = CAS_FAMILIES.filter((f) => f.shape === id);
          return (
            <article key={id} className="flex flex-col overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
              <div className="grid h-44 place-items-center border-b border-kd-ink/10 bg-white p-4">
                <img src={s.image} alt={`Daikin ${s.label.toLowerCase()} cassette`} loading="lazy" className="max-h-36 w-auto object-contain" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className={cn("kd-mono flex items-center gap-1.5 text-[11px]", SHAPE_TEXT[id])}>
                  <i className={cn("h-2 w-2 rounded-full", SHAPE_TONE[id])} />
                  {fams.map((f) => f.name).join(" · ")}
                </p>
                <h3 className="mt-1 font-display text-xl font-extrabold text-kd-ink">{s.label}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-kd-body">{s.text}</p>
                <dl className="mt-auto grid gap-1.5 border-t border-kd-ink/10 pt-3 text-[13px]">
                  {[
                    ["Airflow", s.flow],
                    ["Body", s.body],
                    ["Panel", s.panel],
                    ["Drain", s.drain],
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[64px_1fr] gap-2">
                      <dt className="text-kd-ink/50">{k}</dt>
                      <dd className="text-kd-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

/* ── Price list ──────────────────────────────────────────────────────────── */

const PriceList = () => {
  const [famId, setFamId] = useState("fcfq");
  const [withGst, setWithGst] = useState(false);
  const [flash, setFlash] = useState<string | null>(null);

  // Deep links (#fcfq90cv16) open the right series and highlight the row.
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const m = CAS_MODELS.find((x) => x.id === id);
      if (!m) return;
      setFamId(m.family);
      setFlash(m.id);
      requestAnimationFrame(() => document.getElementById(`row-${m.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }));
      window.setTimeout(() => setFlash(null), 2400);
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  const fam = CAS_FAMILIES.find((f) => f.id === famId)!;
  const models = CAS_MODELS.filter((m) => m.family === fam.id);
  const shown = (n: number) => (withGst ? n * (1 + GST_RATE) : n);
  const priceCols = fam.remotes.length ? fam.remotes : null;
  const shape = SHAPES[fam.shape];

  return (
    <section id="range" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow={`Price list · w.e.f. ${PRICE_LIST_DATE}`}
          title="Every Daikin cassette, with its price"
          lead="Set MRP from Daikin's current list: indoor unit, outdoor unit, decoration panel and remote. Piping, drain, cabling and the stand depend on the site, so we quote them after a visit."
          aside={
            <div className="flex flex-wrap gap-1.5">
              <Toggle on={!withGst} onChange={() => setWithGst(false)} label="+ GST" />
              <Toggle on={withGst} onChange={() => setWithGst(true)} label="Incl. 18% GST" />
            </div>
          }
        />

        <div className="grid gap-6 lg:grid-cols-[300px_1fr] lg:gap-8">
          <div role="tablist" aria-label="Daikin cassette series" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
            {CAS_FAMILIES.map((f) => {
              const ms = CAS_MODELS.filter((m) => m.family === f.id);
              const from = Math.min(...ms.map(casLowestMrp));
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
                  <span className="grid h-12 w-16 flex-none place-items-center rounded-[8px] bg-white p-1">
                    <img src={f.image} alt="" loading="lazy" className="max-h-10 w-auto object-contain" />
                  </span>
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="flex items-center gap-1.5">
                      <i className={cn("h-2 w-2 flex-none rounded-full", SHAPE_TONE[f.shape])} />
                      <span className="truncate text-[14px] font-bold">{f.name}</span>
                    </span>
                    <span className={cn("mt-0.5 block text-[12px]", on ? "text-white/70" : "text-kd-body")}>
                      {ms.length > 1 ? `${trText(Math.min(...ms.map((m) => m.tr)))}–${trText(Math.max(...ms.map((m) => m.tr)))}` : trText(ms[0].tr)} TR · from {inr(shown(from))}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="min-w-0 overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
            <div className="grid gap-5 border-b border-border p-5 md:grid-cols-[220px_1fr] md:p-7">
              <div className="grid h-36 place-items-center rounded-[12px] border border-kd-ink/10 bg-white p-3">
                <img src={fam.image} alt={`Daikin ${fam.name} cassette indoor unit`} loading="lazy" className="max-h-28 w-auto object-contain" />
              </div>
              <div>
                <p className={cn("kd-mono text-[11px]", SHAPE_TEXT[fam.shape])}>Daikin · {shape.label}</p>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-kd-ink">{fam.name}</h3>
                <p className="mt-1 text-[14px] text-kd-body">{fam.note}.</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <Chip>{fam.inverter ? "Inverter" : "Fixed speed"}</Chip>
                  <Chip>{fam.heatPump ? "Heat & cool" : "Cooling only"}</Chip>
                  <Chip>R32</Chip>
                  <Chip>{shape.flow}</Chip>
                  <Chip>Panel {fam.panel.size}</Chip>
                </div>
              </div>
            </div>

            <div className="kd-mono hidden grid-cols-[1.5fr_0.7fr_0.7fr_1fr_1fr_auto] gap-3 border-b border-border bg-kd-soft px-7 py-2.5 text-[10px] text-kd-ink/50 md:grid">
              <span>Indoor / outdoor</span>
              <span>Capacity</span>
              <span>Stars · supply</span>
              {priceCols ? (
                priceCols.map((r) => <span key={r.id}>Set, {r.label.toLowerCase()}</span>)
              ) : (
                <>
                  <span>Set MRP</span>
                  <span />
                </>
              )}
              <span className="w-24" />
            </div>
            <ul>
              {models.map((m) => (
                <li
                  key={m.id}
                  id={`row-${m.id}`}
                  className={cn(
                    "grid grid-cols-2 gap-x-3 gap-y-2 border-b border-border px-5 py-4 transition-colors last:border-b-0 md:grid-cols-[1.5fr_0.7fr_0.7fr_1fr_1fr_auto] md:items-center md:px-7 md:py-3",
                    flash === m.id && "bg-kd-sky/15",
                  )}
                >
                  <span className="col-span-2 md:col-span-1">
                    <span className="block font-mono text-[14px] font-semibold text-kd-ink">{m.model}</span>
                    <span className="font-mono text-[12px] text-kd-body">{m.outdoor}</span>
                  </span>
                  <span className="text-[14px] text-kd-ink">
                    <span className="font-semibold tabular-nums">{trText(m.tr)} TR</span>
                    <span className="block text-[12px] text-kd-body">{fmt(casKw(m), 1)} kW</span>
                  </span>
                  <span className="text-[14px] text-kd-ink">
                    <span className="font-semibold">{m.star} ★</span>
                    <span className="block text-[12px] text-kd-body">{m.phase === 3 ? "3 phase" : "1 phase"}</span>
                  </span>
                  {(priceCols ?? [undefined]).map((r, i) => (
                    <span key={r?.id ?? "set"} className={cn("text-[14px]", !priceCols && "md:col-span-2")}>
                      <span className="kd-mono block text-[10px] text-kd-ink/50 md:hidden">{r ? `Set, ${r.label.toLowerCase()}` : "Set MRP"}</span>
                      <span className={cn("font-display text-[16px] font-extrabold tabular-nums", i === 0 ? "text-kd-ink" : "text-kd-ink/80")}>{inr(shown(casSetMrp(m, r)))}</span>
                      <span className="ml-1 text-[12px] text-kd-body">{withGst ? "incl. GST" : "+ GST"}</span>
                    </span>
                  ))}
                  <span className="col-span-2 flex gap-2 md:col-span-1 md:w-24 md:flex-col md:gap-1">
                    {m.slug && (
                      <Link to={`/product/${m.slug}`} className="text-[13px] font-semibold text-kd-blue hover:underline">
                        Details →
                      </Link>
                    )}
                    <a href={quoteLink(`Daikin ${m.model} / ${m.outdoor} cassette (${trText(m.tr)} TR)`)} target="_blank" rel="noopener noreferrer" className="text-[13px] font-semibold text-kd-green hover:underline">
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

const FamilyNote = ({ fam }: { fam: CassetteFamily }) => (
  <p className="border-t border-border bg-kd-soft px-5 py-3 text-[12px] leading-snug text-kd-body md:px-7">
    Panel {fam.panel.model} ({inr(fam.panel.mrp)}) included in every set.{" "}
    {fam.remotes.length ? `Remote: ${fam.remotes.map((r) => `${r.id} ${r.parts} (${inr(r.mrp)})`).join(", or ")}. ` : "Wireless remote comes with the unit. "}
    MRP as per Daikin's list from {PRICE_LIST_DATE}; GST at 18% is extra. Star ratings as printed in the list; kW worked out from TR.
  </p>
);

/* ── Under the panel ─────────────────────────────────────────────────────── */

const PART_POS: Record<string, { x: number; y: number }> = {
  drain: { x: 286, y: 58 },
  fresh: { x: 56, y: 44 },
  branch: { x: 330, y: 92 },
  spacer: { x: 92, y: 132 },
  filter: { x: 180, y: 150 },
  sensor: { x: 40, y: 190 },
};

const Exploded = ({ active, onPick }: { active: string; onPick: (id: string) => void }) => (
  <svg viewBox="0 0 380 220" className="w-full" role="img" aria-label="A cassette in the ceiling void with its options">
    <rect x="0" y="0" width="380" height="12" fill="white" fillOpacity="0.2" />
    <line x1="0" y1="140" x2="380" y2="140" stroke="white" strokeOpacity="0.6" strokeWidth="2" />
    <rect x="120" y="58" width="140" height="80" rx="4" fill="hsl(var(--kd-sky) / 0.18)" stroke="hsl(var(--kd-sky))" />
    {/* hanging rods */}
    {[132, 248].map((x) => (
      <line key={x} x1={x} y1="12" x2={x} y2="60" stroke="white" strokeOpacity="0.4" strokeDasharray="2 3" />
    ))}
    {/* panel */}
    <rect x="100" y="138" width="180" height="8" rx="2" fill="white" />
    {/* drain riser */}
    <path d="M 250 70 L 250 30 L 372 30" fill="none" stroke="hsl(var(--kd-green))" strokeWidth="3" />
    {/* fresh air duct */}
    <path d="M 0 40 L 90 40 Q 120 40 120 70" fill="none" stroke="white" strokeOpacity="0.6" strokeWidth="8" />
    {/* branch duct */}
    <path d="M 260 100 L 372 100" fill="none" stroke="white" strokeOpacity="0.6" strokeWidth="8" />
    {/* panel spacer */}
    <rect x="110" y="130" width="160" height="8" fill="none" stroke="hsl(var(--kd-orange))" strokeDasharray="3 2" />
    {/* air out */}
    {[-1, 1].map((d) => (
      <path key={d} d={`M ${190 + d * 80} 150 q ${d * 30} 20 ${d * 40} 60`} fill="none" stroke="hsl(var(--kd-sky))" strokeWidth="2" strokeDasharray="5 4" className="cs-flow" />
    ))}
    {/* remote */}
    <rect x="22" y="176" width="20" height="28" rx="3" fill="hsl(var(--kd-navy))" stroke="white" strokeOpacity="0.7" />
    <text x="190" y="102" textAnchor="middle" className="fill-white font-mono text-[9px]">CASSETTE</text>
    <text x="320" y="24" textAnchor="middle" className="fill-white/50 font-mono text-[8px]">DRAIN</text>
    {PANEL_PARTS.map((p, i) => {
      const pos = PART_POS[p.id];
      const on = active === p.id;
      return (
        <g key={p.id} role="button" tabIndex={0} aria-label={p.title} onClick={() => onPick(p.id)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onPick(p.id)} className="cursor-pointer">
          <circle cx={pos.x} cy={pos.y} r="11" fill={on ? "white" : "hsl(var(--kd-orange))"} stroke="white" strokeWidth="2" />
          <text x={pos.x} y={pos.y + 4} textAnchor="middle" className={cn("font-mono text-[10px] font-bold", on ? "fill-[hsl(var(--kd-navy))]" : "fill-white")}>
            {i + 1}
          </text>
        </g>
      );
    })}
  </svg>
);

const UnderPanel = () => {
  const [active, setActive] = useState<string>(PANEL_PARTS[0].id);
  const part = PANEL_PARTS.find((p) => p.id === active)!;
  return (
    <section className="py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Above the false ceiling"
          title="What we sort out before the ceiling closes"
          lead="A cassette needs a drain path, sometimes a fresh-air duct or a branch to the next room, and the right remote. Tap a number."
        />
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
          <BlueprintPanel className="p-4 sm:p-6 md:p-7">
            <Exploded active={active} onPick={setActive} />
            <div className="mt-4 rounded-[12px] bg-white/5 p-4" aria-live="polite">
              <p className="font-display text-lg font-extrabold text-white">{part.title}</p>
              <p className="mt-1 text-[14px] text-kd-on-navy-muted">{part.text}</p>
            </div>
          </BlueprintPanel>
          <ol className="grid h-fit gap-0 border-t-2 border-kd-ink">
            {PANEL_PARTS.map((p, i) => (
              <li key={p.id} className="border-b border-border">
                <button type="button" onClick={() => setActive(p.id)} aria-pressed={active === p.id} className="grid w-full grid-cols-[32px_1fr] gap-2 py-3.5 text-left">
                  <span className={cn("font-mono text-[13px]", active === p.id ? "text-kd-orange" : "text-kd-ink/40")}>{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-display text-[16px] font-bold text-kd-ink">{p.title}</span>
                    {active === p.id && <span className="mt-1 block text-[14px] leading-relaxed text-kd-body">{p.text}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-6 text-[14px] text-kd-body">
          Need a room full of fresh air, not a trickle? That's a job for a{" "}
          <Link to={VENTILATION_META.path} className="font-semibold text-kd-blue hover:underline">
            heat recovery ventilator
          </Link>{" "}
          alongside the cassettes.
        </p>
      </div>
    </section>
  );
};

/* ── Install, projects, FAQ ──────────────────────────────────────────────── */

const STEPS = [
  { t: "Survey and heat load", d: "We measure the room, count people, lights and equipment, check the sun, and size the units from a heat-load calculation.", tags: ["Heat load", "Ceiling depth"] },
  { t: "Layout on the ceiling plan", d: "Units placed on the reflected ceiling plan clear of lights, beams and sprinklers, with even spacing so throws meet rather than clash.", tags: ["RCP", "Spacing"] },
  { t: "Hangers, piping and drain", d: "Threaded rods from the slab before the ceiling goes up, insulated copper piping, and a drain line taken to the nearest point.", tags: ["Copper piping", "Drain"] },
  { t: "Ceiling cut and panel", d: "The false ceiling is cut to Daikin's template and the unit levelled with its adjuster pockets, so the panel sits flat and seals.", tags: ["Template", "Level"] },
  { t: "Commission and set up", d: "Vacuum, gas and temperature checks, then the flow pattern and high-ceiling setting chosen for your room, set from the remote.", tags: ["Flow pattern", "AMC"] },
];

const Install = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading eyebrow="How we install" title="Fitted with the false ceiling, not after it" lead="Cassettes go up quickest when we're on site before the ceiling is closed." />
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
          <h3 className="font-display text-xl font-extrabold text-white">What's in our cassette quote</h3>
          <ol className="mt-4 grid gap-3">
            {CASSETTE_QUOTE_SCOPE.map((q, i) => (
              <li key={q.item} className="grid grid-cols-[24px_1fr] gap-2 border-t border-white/10 pt-3">
                <span className="font-mono text-[12px] text-kd-eyebrow-dark">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block text-[14px] font-semibold text-white">{q.item}</span>
                  <span className="text-[13px] text-kd-on-navy-muted">{q.detail}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[12px] text-kd-on-navy-muted">Piping and drain are measured on site and billed on actuals. GST at 18%.</p>
        </aside>
      </div>
    </div>
  </section>
);

const Projects = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Installed by us"
        title="Cassettes in hospitals, schools and showrooms"
        aside={
          <Link to="/projects" className={kdButton.outline}>
            All projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      <div className="grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {CASSETTE_PROJECTS.slice(0, 6).map((p) => (
          <ProjectCard key={p.name} project={p} tone="blue" />
        ))}
      </div>
      {CASSETTE_PROJECTS.length > 6 && (
        <p className="mt-6 text-[14px] text-kd-body">
          Also: {CASSETTE_PROJECTS.slice(6).map((p) => p.name).join(", ")}.
        </p>
      )}
    </div>
  </section>
);

const Faq = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
      <div>
        <Eyebrow tone="blue">FAQ</Eyebrow>
        <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">Cassette questions, answered</h2>
      </div>
      <div className="border-t-2 border-kd-ink">
        {CASSETTE_FAQS.map((f) => (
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

const CassetteAC = () => {
  const jsonLd = useMemo(() => jsonLdString(buildCassetteJsonLd()), []);
  const url = abs(CASSETTE_PATH);

  return (
    <>
      <Helmet>
        <title>{CASSETTE_META.title}</title>
        <meta name="description" content={CASSETTE_META.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={CASSETTE_META.title} />
        <meta property="og:description" content={CASSETTE_META.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(CASSETTE_META.ogImage)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={CASSETTE_META.title} />
        <meta name="twitter:description" content={CASSETTE_META.description} />
        <script type="application/ld+json">{jsonLd}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <CeilingCheck />
          <Planner />
          <Shapes />
          <PriceList />
          <MitsubishiLink text="1-way and 4-way cassettes, 1.5 to 4 ton, 12% below MRP." />
          <UnderPanel />
          <Install />
          <Projects />
          <Faq />
          <YouTubeVideos category="cassette-ac" title="Cassette ACs in action" description="Installations and explainers from our team." />

          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <Eyebrow onDark>False ceiling going up soon?</Eyebrow>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">Mark the cassettes before the ceiling</h2>
                  <p className="mt-3 max-w-xl text-kd-on-navy-muted">
                    We visit, size the units, place them on your ceiling plan with the lights, and give the interior team the depth and cut-outs they need.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={`tel:${SITE.phoneAlt.tel}`} className={kdButton.primary}>
                    <Phone className="h-4 w-4" aria-hidden="true" /> Book a site visit
                  </a>
                  <a href={whatsappLink("Hi, I'd like a quote for a cassette AC.")} target="_blank" rel="noopener noreferrer" className={kdButton.ghost}>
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

export default CassetteAC;
