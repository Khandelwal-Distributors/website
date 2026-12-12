import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Minus, Phone, Plus } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import YouTubeVideos from "@/components/YouTubeVideos";
import ProjectCard from "@/components/projects/ProjectCard";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, Chip, Eyebrow, SectionHeading, StepRow, kdButton } from "@/components/kd";
import {
  FS_FAQS,
  FS_IMG,
  FS_LOWEST_SET_MRP,
  FS_SCOPE,
  FVFS_THROW_M,
  GST_RATE,
  HAIER_4TR,
  HAIER_8TR,
  HAIER_8TR_FEATURES,
  PLACEMENT,
  PRICE_LIST_DATE,
  SERIES,
  SPACE_USES,
  TOWERS,
  towerKw,
  towerSetMrp,
  type SpaceUseId,
  type TowerModel,
} from "@/data/floor-standing";
import { FLOOR_STANDING_META, FLOOR_STANDING_PATH, FLOOR_STANDING_PROJECTS, buildFloorStandingJsonLd } from "@/seo/floor-standing";
import { CASSETTE_PATH } from "@/seo/cassette";
import { DUCTABLE_PATH } from "@/seo/ductable";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const fmt = (n: number, digits = 0) => n.toLocaleString("en-IN", { maximumFractionDigits: digits, minimumFractionDigits: digits });
const inr = (n: number) => `₹${fmt(Math.round(n))}`;
const trText = (n: number) => fmt(n, 1).replace(/\.0$/, "");
const quoteLink = (what: string) => whatsappLink(`Hi, I'd like a quote for ${what}.`);
const SQFT_PER_M2 = 10.764;
const tabOf = (m: TowerModel) => (m.brand === "Haier" ? "haier" : m.series);
const dims = (d: { w: number; d: number; h: number }) => `${fmt(d.w)} × ${fmt(d.d)} × ${fmt(d.h)}`;
const kwText = (m: TowerModel) => `${m.kw ? "" : "≈ "}${fmt(towerKw(m), m.kw ? 2 : 1)} kW`;
const shortName = (m: TowerModel) => `${m.brand} ${m.indoor}`;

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

/** How a model's price reads, everywhere on the page. */
const PriceText = ({ m, n = 1, withGst = false, className }: { m: TowerModel; n?: number; withGst?: boolean; className?: string }) => {
  const set = towerSetMrp(m);
  if (set)
    return (
      <span className={className}>
        {inr(set * n * (withGst ? 1 + GST_RATE : 1))}
        <span className="ml-1 text-[11px] font-semibold opacity-60">{withGst ? "incl. GST" : "+ GST"}</span>
      </span>
    );
  if (m.brandMrp)
    return (
      <span className={className}>
        {inr(m.brandMrp * n)}
        <span className="ml-1 text-[11px] font-semibold opacity-60">MRP incl. GST</span>
      </span>
    );
  return <span className={cn(className, "text-kd-body")}>On request</span>;
};

/* ── Hero: the range, to scale ───────────────────────────────────────────── */

const LINEUP = [
  { key: "fvfs", label: "Daikin FVFS", sub: "2–4 TR · R-32", h: 1800, img: `${FS_IMG}/daikin-fvfs.webp`, aspect: 310 / 900, pick: (m: TowerModel) => m.series === "FVFS" },
  { key: "fvrn", label: "Daikin FVRN / FVQN", sub: "2.4–4.6 TR · heat pump option", h: 1850, img: `${FS_IMG}/daikin-fvrn.webp`, aspect: 355 / 900, pick: (m: TowerModel) => m.series === "FVRN" || m.series === "FVQN" },
  { key: "h4", label: "Haier 4 TR", sub: "Inverter, heat pump, fixed", h: 1850, img: `${FS_IMG}/haier-4tr-inverter.webp`, aspect: 172 / 409, pick: (m: TowerModel) => m.brand === "Haier" && m.tr === 4 },
  { key: "h8", label: "Haier 8 TR", sub: "One cabinet, one outdoor unit", h: 1880, img: `${FS_IMG}/haier-8tr.webp`, aspect: 327 / 480, pick: (m: TowerModel) => m.id === HAIER_8TR.id },
];

const MM = 0.115; // px per mm in the lineup
const FLOOR_Y = 262;

const Lineup = ({ active, onPick }: { active: string; onPick: (k: string) => void }) => {
  let x = 64;
  const placed = LINEUP.map((u) => {
    const h = u.h * MM;
    const w = h * u.aspect;
    const at = { ...u, x, w, px: h };
    x += w + 16;
    return at;
  });
  const person = { x: x + 4, h: 1700 * MM };
  const width = person.x + 46;
  return (
    <svg viewBox={`0 0 ${width} 290`} className="h-auto w-full" role="img" aria-label="Floor standing ACs drawn to scale next to a 1.7 m person">
      {[0, 500, 1000, 1500, 2000].map((mm) => (
        <g key={mm}>
          <line x1="40" x2={width} y1={FLOOR_Y - mm * MM} y2={FLOOR_Y - mm * MM} stroke="white" strokeOpacity={mm ? 0.08 : 0.5} strokeDasharray={mm ? "3 5" : undefined} />
          <text x="34" y={FLOOR_Y - mm * MM + 3} textAnchor="end" className="fill-kd-on-navy-muted font-mono" fontSize="9">
            {mm / 1000} m
          </text>
        </g>
      ))}
      {placed.map((u) => {
        const on = u.key === active;
        return (
          <g key={u.key} onClick={() => onPick(u.key)} className="cursor-pointer" opacity={on ? 1 : 0.45}>
            <rect x={u.x - 4} y={FLOOR_Y - u.px - 6} width={u.w + 8} height={u.px + 6} rx="6" fill={on ? "white" : "transparent"} fillOpacity={on ? 0.08 : 0} stroke={on ? "hsl(var(--kd-sky))" : "transparent"} />
            <image href={u.img} x={u.x} y={FLOOR_Y - u.px} width={u.w} height={u.px} preserveAspectRatio="xMidYMax meet" />
            <text x={u.x + u.w / 2} y={FLOOR_Y + 16} textAnchor="middle" className="fill-white font-mono" fontSize="9">
              {fmt(u.h)} mm
            </text>
          </g>
        );
      })}
      {/* 1.7 m person */}
      <g fill="none" stroke="white" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round">
        <circle cx={person.x + 18} cy={FLOOR_Y - person.h + 11} r="10" />
        <line x1={person.x + 18} y1={FLOOR_Y - person.h + 22} x2={person.x + 18} y2={FLOOR_Y - 92} />
        <line x1={person.x + 18} y1={FLOOR_Y - 92} x2={person.x + 8} y2={FLOOR_Y} />
        <line x1={person.x + 18} y1={FLOOR_Y - 92} x2={person.x + 28} y2={FLOOR_Y} />
        <line x1={person.x + 4} y1={FLOOR_Y - 140} x2={person.x + 32} y2={FLOOR_Y - 140} />
      </g>
      <text x={person.x + 18} y={FLOOR_Y + 16} textAnchor="middle" className="fill-kd-on-navy-muted font-mono" fontSize="9">
        1.7 m
      </text>
    </svg>
  );
};

const Hero = () => {
  const [active, setActive] = useState("h8");
  const u = LINEUP.find((x) => x.key === active)!;
  const ms = TOWERS.filter(u.pick);
  const trs = ms.map((m) => m.tr);
  const priced = ms.filter((m) => towerSetMrp(m) || m.brandMrp);
  const cheapest = priced.sort((a, b) => (towerSetMrp(a) ?? a.brandMrp!) - (towerSetMrp(b) ?? b.brandMrp!))[0];
  const foot = ms[0].indoorDims;
  return (
    <section className="relative overflow-hidden border-b border-kd-ink/10 bg-[radial-gradient(110%_90%_at_90%_0%,hsl(var(--kd-sky)/0.14),transparent_60%)]">
      <div className="container mx-auto grid items-center gap-10 px-4 pb-10 pt-8 md:pb-14 md:pt-14 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div>
          <nav aria-label="Breadcrumb" className="kd-mono mb-5 text-[11px] text-kd-ink/50">
            <Link to="/" className="hover:text-kd-ink">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="hover:text-kd-ink">Products</Link>
            <span className="mx-2">/</span>
            <span className="text-kd-blue">Floor standing ACs</span>
          </nav>
          <Eyebrow tone="blue">Floor standing ACs · Daikin · Haier</Eyebrow>
          <h1 className="kd-display text-[clamp(2.375rem,5.6vw,4.25rem)]">
            Stand it in the corner.
            <br />
            <span className="text-kd-blue">Cool the whole floor.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-kd-body md:text-lg">
            A tower AC needs no false ceiling and no wall to hang from: a pipe hole, a drain and a spot on the floor. It pushes air the length of a showroom, a banquet
            hall or an open office, from 2 TR up to Haier's 8 TR in a single cabinet.
          </p>
          <dl className="mt-7 grid grid-cols-2 gap-x-6 border-y border-kd-ink/10 sm:grid-cols-[auto_auto_auto_auto] sm:justify-between">
            {[
              { v: inr(FS_LOWEST_SET_MRP), l: "Daikin 2 TR set, + GST" },
              { v: "2–8", l: "TR per tower" },
              { v: "21.3 m", l: "FVFS air throw" },
              { v: `${TOWERS.length}`, l: "models compared" },
            ].map((x) => (
              <div key={x.l} className="py-4 pr-2">
                <dd className="font-display text-[clamp(1.5rem,3.6vw,2.25rem)] font-extrabold leading-none tabular-nums text-kd-ink">{x.v}</dd>
                <dt className="mt-1 text-[13px] text-kd-body">{x.l}</dt>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#size" className={kdButton.dark}>
              Size my room <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#haier-8-ton" className={kdButton.outline}>
              The 8 TR tower
            </a>
          </div>
        </div>

        <BlueprintPanel className="p-4 sm:p-6 md:p-7">
          <div className="flex items-center justify-between gap-3">
            <span className="kd-mono text-[11px] text-kd-eyebrow-dark">The range, to scale</span>
            <span className="kd-mono text-[11px] text-kd-on-navy-muted">tap a unit</span>
          </div>
          <div className="mt-4">
            <Lineup active={active} onPick={setActive} />
          </div>
          <div role="tablist" aria-label="Floor standing range" className="mt-3 flex flex-wrap gap-1 rounded-[10px] bg-white/5 p-1">
            {LINEUP.map((x) => (
              <button
                key={x.key}
                type="button"
                role="tab"
                aria-selected={active === x.key}
                onClick={() => setActive(x.key)}
                className={cn("rounded-[7px] px-2.5 py-1.5 text-[12px] font-semibold transition-colors sm:text-[13px]", active === x.key ? "bg-white text-kd-ink" : "text-kd-on-navy hover:text-white")}
              >
                {x.label}
              </button>
            ))}
          </div>
          <dl className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-[12px] bg-white/10 sm:grid-cols-4">
            {[
              { v: `${trText(Math.min(...trs))}${trs.length > 1 && Math.max(...trs) !== Math.min(...trs) ? `–${trText(Math.max(...trs))}` : ""} TR`, l: u.sub.split(" · ")[1] ?? "capacity" },
              { v: `${fmt(Math.max(...ms.map((m) => m.airflowCfm ?? 0)))} CFM`, l: "top airflow" },
              { v: `${foot.w} × ${foot.d} mm`, l: "floor footprint" },
              {
                v: cheapest ? (towerSetMrp(cheapest) ? `${inr(towerSetMrp(cheapest)!)} + GST` : `${inr(cheapest.brandMrp!)}`) : "On request",
                l: cheapest ? (towerSetMrp(cheapest) ? "from, Daikin list" : "from, MRP incl. GST") : "price",
              },
            ].map((c) => (
              <div key={c.l} className="bg-kd-navy p-3">
                <dd className="text-[13px] font-bold leading-snug text-white sm:text-[14px]">{c.v}</dd>
                <dt className="mt-0.5 text-[12px] leading-snug text-kd-on-navy-muted">{c.l}</dt>
              </div>
            ))}
          </dl>
        </BlueprintPanel>
      </div>
    </section>
  );
};

/* ── Room sizer: how many towers, and where they stand ───────────────────── */

interface Option {
  m: TowerModel;
  n: number;
  total: number;
}

/** One best fit per series (per model for Haier), fewest units first. */
const optionsFor = (needTr: number, heating: boolean): Option[] => {
  const all = TOWERS.filter((m) => m.heatPump === heating)
    .map((m) => {
      const n = Math.max(1, Math.ceil(needTr / m.tr - 0.08));
      return { m, n, total: n * m.tr };
    })
    .filter((o) => o.n <= 6);
  const best = new Map<string, Option>();
  for (const o of all) {
    const key = o.m.brand === "Haier" ? `haier-${o.m.tr}-${o.m.inverter}` : o.m.series;
    const cur = best.get(key);
    const better = !cur || o.n < cur.n || (o.n === cur.n && (o.total < cur.total || (o.total === cur.total && !!towerSetMrp(o.m) && !towerSetMrp(cur.m))));
    if (better) best.set(key, o);
  }
  return [...best.values()].sort((a, b) => a.n - b.n || a.total - b.total).slice(0, 5);
};

const RoomPlan = ({ l, w, n }: { l: number; w: number; n: number }) => {
  const maxW = 520;
  const maxH = 200;
  const s = Math.min(maxW / l, maxH / w);
  const rw = l * s;
  const rh = w * s;
  const ox = (560 - rw) / 2;
  const oy = (250 - rh) / 2;
  const bothEnds = n > 1 && l > FVFS_THROW_M * 0.8;
  const left = bothEnds ? Math.ceil(n / 2) : n;
  const right = n - left;
  const reach = Math.min(bothEnds ? l / 2 + 1 : l, FVFS_THROW_M) * s;
  const units = [
    ...Array.from({ length: left }, (_, i) => ({ x: ox + 6, y: oy + (rh * (i + 1)) / (left + 1), dir: 1 })),
    ...Array.from({ length: right }, (_, i) => ({ x: ox + rw - 6, y: oy + (rh * (i + 1)) / (right + 1), dir: -1 })),
  ];
  return (
    <svg viewBox="0 0 560 275" className="mx-auto h-auto max-h-[380px] w-full" role="img" aria-label={`Plan of a ${fmt(l, 1)} by ${fmt(w, 1)} metre room with ${n} floor standing units`}>
      <defs>
        <marker id="fs-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="hsl(var(--kd-sky))" />
        </marker>
      </defs>
      <rect x={ox} y={oy} width={rw} height={rh} fill="white" fillOpacity="0.04" stroke="white" strokeOpacity="0.6" strokeWidth="2" />
      {units.map((u, i) => (
        <g key={i}>
          <path
            d={`M ${u.x + u.dir * 10} ${u.y} L ${u.x + u.dir * reach} ${u.y - Math.min(rh / (2 * Math.max(left, 1)), 40)} L ${u.x + u.dir * reach} ${u.y + Math.min(rh / (2 * Math.max(left, 1)), 40)} Z`}
            fill="hsl(var(--kd-sky))"
            fillOpacity="0.12"
          />
          <line x1={u.x + u.dir * 10} y1={u.y} x2={u.x + u.dir * (reach - 4)} y2={u.y} stroke="hsl(var(--kd-sky))" strokeWidth="2" strokeDasharray="6 5" className="fs-flow" markerEnd="url(#fs-head)" />
          <rect x={u.x - 7} y={u.y - 9} width="14" height="18" rx="2" fill="white" />
        </g>
      ))}
      {l > FVFS_THROW_M && !bothEnds && (
        <g>
          <line x1={ox + FVFS_THROW_M * s} x2={ox + FVFS_THROW_M * s} y1={oy} y2={oy + rh} stroke="hsl(var(--kd-orange))" strokeDasharray="4 4" />
          <text x={ox + FVFS_THROW_M * s + 4} y={oy + 12} className="fill-kd-orange font-mono" fontSize="10">
            21.3 m
          </text>
        </g>
      )}
      <text x={ox + rw / 2} y={oy + rh + 18} textAnchor="middle" className="fill-kd-on-navy-muted font-mono" fontSize="10">
        {fmt(l, 1)} m
      </text>
      <text x={ox - 8} y={oy + rh / 2} textAnchor="end" dominantBaseline="middle" className="fill-kd-on-navy-muted font-mono" fontSize="10">
        {fmt(w, 1)} m
      </text>
    </svg>
  );
};

const Sizer = () => {
  const [l, setL] = useState(14);
  const [w, setW] = useState(8);
  const [use, setUse] = useState<SpaceUseId>("showroom");
  const [heating, setHeating] = useState(false);
  const [pick, setPick] = useState(0);

  const sqft = l * w * SQFT_PER_M2;
  const per = SPACE_USES.find((x) => x.id === use)!.sqftPerTr;
  const need = Math.round((sqft / per) * 10) / 10;
  const options = useMemo(() => optionsFor(need, heating), [need, heating]);
  useEffect(() => setPick(0), [need, heating]);
  const chosen = options[Math.min(pick, options.length - 1)];
  const throwShort = l > FVFS_THROW_M;

  return (
    <section id="size" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Room sizer"
          title="How many towers, and where they stand"
          lead="Give us the room and what it's used for. We estimate the load with a rule of thumb, list the towers that cover it, and show where they'd stand. A site survey sets the final number."
        />
        <div className="grid gap-6 lg:grid-cols-[340px_1fr] lg:gap-8">
          <div className="grid h-fit gap-4 rounded-[16px] border border-kd-ink/10 bg-white p-5">
            <div className="grid grid-cols-2 gap-3">
              <Stepper label="Length" value={l} onChange={setL} min={4} max={40} unit="m" />
              <Stepper label="Width" value={w} onChange={setW} min={3} max={25} unit="m" />
            </div>
            <div>
              <span className="kd-mono text-[11px] text-kd-ink/50">Used as</span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {SPACE_USES.map((x) => (
                  <Toggle key={x.id} on={use === x.id} onChange={() => setUse(x.id)} label={x.label} />
                ))}
              </div>
            </div>
            <div>
              <span className="kd-mono text-[11px] text-kd-ink/50">Winter heating</span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                <Toggle on={!heating} onChange={() => setHeating(false)} label="Cooling only" />
                <Toggle on={heating} onChange={() => setHeating(true)} label="Heat pump" />
              </div>
            </div>
            <dl className="grid grid-cols-2 border-t border-border pt-4">
              <div>
                <dd className="font-display text-3xl font-extrabold tabular-nums text-kd-ink">{fmt(sqft)}</dd>
                <dt className="text-[13px] text-kd-body">sq ft</dt>
              </div>
              <div>
                <dd className="font-display text-3xl font-extrabold tabular-nums text-kd-blue">≈ {trText(need)}</dd>
                <dt className="text-[13px] text-kd-body">TR, at {per} sq ft/TR</dt>
              </div>
            </dl>
          </div>

          <div className="grid gap-4">
            <BlueprintPanel className="p-4 sm:p-6">
              <style>{`
                @keyframes fs-flow { to { stroke-dashoffset: -22; } }
                .fs-flow { animation: fs-flow 1.1s linear infinite; }
                @media (prefers-reduced-motion: reduce) { .fs-flow { animation: none; } }
              `}</style>
              <div className="flex items-center justify-between gap-3">
                <span className="kd-mono text-[11px] text-kd-eyebrow-dark">Plan view</span>
                {chosen && (
                  <span className="kd-mono text-[11px] text-white">
                    {chosen.n} × {chosen.m.brand} {trText(chosen.m.tr)} TR
                  </span>
                )}
              </div>
              <RoomPlan l={l} w={w} n={chosen?.n ?? 1} />
              <p className="mt-2 text-[13px] text-kd-on-navy-muted">
                {throwShort
                  ? chosen && chosen.n > 1
                    ? `At ${fmt(l)} m the room is longer than the FVFS's 21.3 m throw, so the towers face each other from both ends.`
                    : `At ${fmt(l)} m the room is longer than the FVFS's 21.3 m throw (orange line). Plan a second tower at the far end.`
                  : "Towers stand on the short wall and blow down the length of the room."}
              </p>
            </BlueprintPanel>

            <div className="overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
              <div className="kd-mono border-b border-border bg-kd-soft px-5 py-2.5 text-[10px] text-kd-ink/50">Towers that cover ≈ {trText(need)} TR</div>
              {options.length ? (
                <ul>
                  {options.map((o, i) => (
                    <li key={o.m.id} className="border-b border-border last:border-0">
                      <button
                        type="button"
                        onClick={() => setPick(i)}
                        aria-pressed={i === pick}
                        className={cn("grid w-full grid-cols-[48px_1fr_auto] items-center gap-3 px-5 py-3 text-left transition-colors", i === pick ? "bg-kd-sky/10" : "hover:bg-kd-soft")}
                      >
                        <img src={o.m.image} alt="" loading="lazy" className="h-12 w-auto justify-self-center object-contain" />
                        <span className="min-w-0">
                          <span className="block text-[15px] font-bold text-kd-ink">
                            {o.n} × {shortName(o.m)}
                          </span>
                          <span className="block text-[12px] text-kd-body">
                            {trText(o.total)} TR · {o.m.inverter ? "inverter" : "fixed speed"} · {o.m.phase === 3 ? "3 phase" : "1 phase"}
                          </span>
                        </span>
                        <PriceText m={o.m} n={o.n} className="text-right font-display text-[15px] font-extrabold tabular-nums text-kd-ink" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="p-5 text-[14px] text-kd-body">This room needs more than six towers. A ductable or VRV system will serve it better; we'll suggest one after a visit.</p>
              )}
              <p className="border-t border-border px-5 py-3 text-[12px] text-kd-body">
                Daikin: list MRP + GST for the indoor and outdoor units. Haier: MRP, GST included. Piping and installation extra.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Haier 8 TR showcase ─────────────────────────────────────────────────── */

const Haier8 = () => {
  const h = HAIER_8TR;
  const f = HAIER_4TR;
  const rows: { l: string; a: string; b: string }[] = [
    { l: "Indoor units", a: "1", b: "2" },
    { l: "Outdoor units", a: "1", b: "2" },
    { l: "Floor space (indoor)", a: `${fmt((h.indoorDims.w * h.indoorDims.d) / 1e6, 2)} m²`, b: `${fmt((2 * f.indoorDims.w * f.indoorDims.d) / 1e6, 2)} m²` },
    { l: "Top airflow", a: `${fmt(h.airflowCfm!)} CFM`, b: `${fmt(2 * f.airflowCfm!)} CFM` },
    { l: "Refrigerant", a: h.refrigerant, b: f.refrigerant },
    { l: "Haier MRP", a: inr(h.brandMrp!), b: inr(2 * f.brandMrp!) },
  ];
  return (
    <section id="haier-8-ton" className="scroll-mt-20 bg-kd-navy py-12 text-kd-on-navy md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="relative rounded-[20px] bg-white p-6 sm:p-10">
            <span className="kd-mono absolute left-5 top-5 text-[11px] text-kd-ink/50">{h.indoor}</span>
            <div className="mx-auto grid max-w-[360px] grid-cols-[1fr_auto] gap-3 pt-6">
              <img src={h.image} alt="Haier AP96FS1ERA 8 ton floor standing inverter AC" loading="lazy" className="w-full object-contain" />
              <div className="flex flex-col items-center">
                <span className="w-px flex-1 bg-kd-ink/30" />
                <span className="kd-mono py-1 text-[11px] text-kd-ink [writing-mode:vertical-rl]">1880 mm</span>
                <span className="w-px flex-1 bg-kd-ink/30" />
              </div>
              <div className="flex items-center gap-2">
                <span className="h-px flex-1 bg-kd-ink/30" />
                <span className="kd-mono text-[11px] text-kd-ink">1200 mm wide · 420 deep</span>
                <span className="h-px flex-1 bg-kd-ink/30" />
              </div>
            </div>
          </div>

          <div>
            <Eyebrow onDark>Haier · {h.indoor} / {h.outdoor}</Eyebrow>
            <h2 className="kd-display text-[clamp(2rem,4.6vw,3.5rem)] text-white">
              8 tons.
              <br />
              <span className="text-kd-sky">One cabinet.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-kd-on-navy-muted md:text-base">
              Haier's biggest tower puts 8 TR of inverter cooling in a single indoor unit with a single outdoor unit. That's one floor spot, one pipe run and one drain
              where you'd otherwise need two or three towers: banquet halls, showrooms, gyms and factory offices.
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] bg-white/10 sm:grid-cols-3">
              {[
                { v: `${fmt(h.airflowCfm!)} CFM`, l: "indoor airflow, high" },
                { v: `${h.iseer}`, l: "ISEER" },
                { v: `${h.pipe!.length} m`, l: "total piping" },
                { v: h.ambient!, l: "outdoor working range" },
                { v: "300–460 V", l: "three-phase window" },
                { v: `${h.indoorKg} kg`, l: "indoor unit" },
              ].map((c) => (
                <div key={c.l} className="bg-kd-navy p-4">
                  <dd className="font-display text-xl font-extrabold text-white">{c.v}</dd>
                  <dt className="mt-0.5 text-[12px] text-kd-on-navy-muted">{c.l}</dt>
                </div>
              ))}
            </dl>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {HAIER_8TR_FEATURES.map((x) => (
                <li key={x.title} className="border-t border-white/10 pt-3">
                  <span className="block text-[14px] font-bold text-white">{x.title}</span>
                  <span className="text-[13px] text-kd-on-navy-muted">{x.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <div className="overflow-hidden rounded-[16px] border border-white/10">
            <div className="kd-mono grid grid-cols-[1.2fr_1fr_1fr] gap-3 bg-white/5 px-5 py-3 text-[10px] text-kd-eyebrow-dark">
              <span>One 8 TR or two 4 TR?</span>
              <span className="text-white">1 × {h.indoor}</span>
              <span>2 × {f.indoor}</span>
            </div>
            {rows.map((r) => (
              <div key={r.l} className="grid grid-cols-[1.2fr_1fr_1fr] gap-3 border-t border-white/10 px-5 py-3 text-[14px]">
                <span className="text-kd-on-navy-muted">{r.l}</span>
                <span className="font-bold tabular-nums text-white">{r.a}</span>
                <span className="tabular-nums">{r.b}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-between gap-6">
            <p className="text-[14px] leading-relaxed text-kd-on-navy-muted">
              The single 8 TR costs less and leaves one outdoor unit to place and service. Two 4 TR towers take a little less floor space, run on R-32, and can stand at
              opposite ends of a long room, so air reaches the far wall. Which is better depends on the room's shape; we'll tell you after a look.
            </p>
            <p className="text-[12px] text-kd-on-navy-muted">
              We're Haier dealers: we supply, install and service it. Prices are Haier's MRP, GST included. {h.note}. Ask us for today's price and delivery.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={quoteLink("the Haier 8 TR tower AC (AP96FS1ERA)")} target="_blank" rel="noopener noreferrer" className={kdButton.primary}>
                <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Ask about the 8 TR
              </a>
              <a href="#ap96fs1era" className={kdButton.ghost}>
                Full specification
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Range: every model, by series ───────────────────────────────────────── */

const Spec = ({ l, v }: { l: string; v?: string | number }) =>
  v === undefined || v === "" ? null : (
    <div>
      <dt className="kd-mono text-[10px] text-kd-ink/45">{l}</dt>
      <dd className="text-[13px] font-semibold text-kd-ink">{v}</dd>
    </div>
  );

const ModelRow = ({ m, withGst, flash }: { m: TowerModel; withGst: boolean; flash: boolean }) => (
  <div id={`row-${m.id}`} className={cn("scroll-mt-28 border-b border-border p-5 transition-colors last:border-0 md:px-7", flash && "bg-kd-sky/15")}>
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <p className="kd-mono text-[11px] text-kd-blue">
          {trText(m.tr)} TR · {kwText(m)}{m.heatKw ? ` cool · ${fmt(m.heatKw, 2)} kW heat` : ""}
        </p>
        <h4 className="mt-0.5 font-display text-lg font-extrabold text-kd-ink">
          {m.slug ? (
            <Link to={`/product/${m.slug}`} className="hover:text-kd-blue">
              {m.indoor}
            </Link>
          ) : (
            m.indoor
          )}
          <span className="ml-2 text-[13px] font-semibold text-kd-body">+ {m.outdoor === m.indoor ? "outdoor" : m.outdoor}</span>
        </h4>
      </div>
      <div className="text-right">
        <PriceText m={m} withGst={withGst} className="font-display text-xl font-extrabold tabular-nums text-kd-ink" />
        {m.slug ? (
          <Link to={`/product/${m.slug}`} className="mt-1 block text-[12px] font-semibold text-kd-blue hover:underline">
            Buy in the shop →
          </Link>
        ) : (
          <a href={quoteLink(`${m.brand} ${m.indoor}`)} target="_blank" rel="noopener noreferrer" className="mt-1 block text-[12px] font-semibold text-kd-blue hover:underline">
            Get a quote →
          </a>
        )}
      </div>
    </div>
    <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3 lg:grid-cols-6">
      <Spec l="Supply" v={m.phase === 3 ? "3 phase" : "1 phase"} />
      <Spec l="Efficiency" v={[m.iseer && `ISEER ${m.iseer}`, m.eer && `EER ${m.eer}`, m.cop && `COP ${m.cop}`, m.star && `${m.star}★`].filter(Boolean).join(" · ") || undefined} />
      <Spec l="Airflow" v={m.airflowCfm && `${fmt(m.airflowCfm)} CFM`} />
      <Spec l="Indoor W×D×H" v={`${dims(m.indoorDims)} mm`} />
      <Spec l="Outdoor W×D×H" v={m.outdoorDims && `${dims(m.outdoorDims)} mm${m.outdoorKg ? `, ${m.outdoorKg} kg` : ""}`} />
      <Spec l="Pipe / lift" v={m.pipe && `${m.pipe.length} m / ${m.pipe.lift} m`} />
    </dl>
    {m.note && <p className="mt-2 text-[12px] text-kd-body">{m.note}.</p>}
  </div>
);

const Range = () => {
  const [tab, setTab] = useState("FVFS");
  const [withGst, setWithGst] = useState(false);
  const [flash, setFlash] = useState<string | null>(null);

  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const m = TOWERS.find((x) => x.id === id);
      if (!m) return;
      setTab(tabOf(m));
      setFlash(m.id);
      requestAnimationFrame(() => document.getElementById(`row-${m.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }));
      window.setTimeout(() => setFlash(null), 2400);
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  const s = SERIES.find((x) => x.id === tab)!;
  const models = TOWERS.filter((m) => tabOf(m) === tab);

  return (
    <section id="range" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow={`Range · Daikin list w.e.f. ${PRICE_LIST_DATE}`}
          title="Every tower, with its specification"
          lead="Daikin prices are list MRP for the indoor and outdoor unit, plus GST. Haier prices are Haier's MRP, GST included. Models without a price are supplied on order; ask us."
          aside={
            <div className="flex flex-wrap gap-1.5">
              <Toggle on={!withGst} onChange={() => setWithGst(false)} label="+ GST" />
              <Toggle on={withGst} onChange={() => setWithGst(true)} label="Incl. 18% GST" />
            </div>
          }
        />
        <div className="grid gap-6 lg:grid-cols-[280px_1fr] lg:gap-8">
          <div role="tablist" aria-label="Floor standing series" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
            {SERIES.map((x) => {
              const ms = TOWERS.filter((m) => tabOf(m) === x.id);
              const on = x.id === tab;
              return (
                <button
                  key={x.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setTab(x.id)}
                  className={cn(
                    "flex min-w-[210px] items-center gap-3 rounded-[12px] border p-2.5 text-left transition-colors lg:min-w-0",
                    on ? "border-kd-ink bg-kd-ink text-white" : "border-kd-ink/10 bg-white hover:border-kd-ink/30",
                  )}
                >
                  <span className="grid h-14 w-12 flex-none place-items-center rounded-[8px] bg-white p-1">
                    <img src={x.image} alt="" loading="lazy" className="max-h-12 w-auto object-contain" />
                  </span>
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block text-[11px] font-semibold opacity-60">{x.brand}</span>
                    <span className="block truncate text-[14px] font-bold">{x.name}</span>
                    <span className={cn("mt-0.5 block text-[12px]", on ? "text-white/70" : "text-kd-body")}>
                      {trText(Math.min(...ms.map((m) => m.tr)))}–{trText(Math.max(...ms.map((m) => m.tr)))} TR · {ms.length} models
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="min-w-0 overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
            <div className="grid gap-5 border-b border-border p-5 md:grid-cols-[150px_1fr] md:p-7">
              <div className="grid h-44 place-items-center rounded-[12px] border border-kd-ink/10 bg-white p-3">
                <img src={s.image} alt={`${s.brand} ${s.name} floor standing AC`} loading="lazy" className="max-h-40 w-auto object-contain" />
              </div>
              <div>
                <p className="kd-mono text-[11px] text-kd-blue">{s.brand}</p>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-kd-ink">{s.name}</h3>
                <p className="mt-1 text-[14px] text-kd-body">{s.line}</p>
                <ul className="mt-3 grid gap-1.5 text-[13px] text-kd-ink sm:grid-cols-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 flex-none text-kd-green" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                {s.remote && <p className="mt-3 text-[12px] text-kd-body">Remote: {s.remote}.</p>}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {[...new Set(models.map((m) => m.refrigerant))].map((r) => (
                    <Chip key={r}>{r}</Chip>
                  ))}
                  {[...new Set(models.map((m) => (m.inverter ? "Inverter" : "Fixed speed")))].map((r) => (
                    <Chip key={r}>{r}</Chip>
                  ))}
                </div>
              </div>
            </div>
            {models.map((m) => (
              <ModelRow key={m.id} m={m} withGst={withGst} flash={flash === m.id} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Compare any two, with a footprint overlay ───────────────────────────── */

const Footprint = ({ a, b }: { a: TowerModel; b: TowerModel }) => {
  const s = 0.2; // px per mm
  const tile = 300 * s;
  const W = 1500 * s;
  const H = 600 * s;
  return (
    <svg viewBox={`0 0 ${W + 2} ${H + 2}`} className="h-auto w-full" role="img" aria-label={`Floor footprints: ${a.indoor} ${a.indoorDims.w} by ${a.indoorDims.d} mm, ${b.indoor} ${b.indoorDims.w} by ${b.indoorDims.d} mm`}>
      {Array.from({ length: 6 }, (_, i) => (
        <line key={`v${i}`} x1={1 + i * tile} x2={1 + i * tile} y1="1" y2={H + 1} stroke="hsl(var(--kd-ink))" strokeOpacity="0.1" />
      ))}
      {Array.from({ length: 3 }, (_, i) => (
        <line key={`h${i}`} y1={1 + i * tile} y2={1 + i * tile} x1="1" x2={W + 1} stroke="hsl(var(--kd-ink))" strokeOpacity="0.1" />
      ))}
      {[
        { m: b, fill: "hsl(var(--kd-orange))", dash: "6 4" },
        { m: a, fill: "hsl(var(--kd-sky))", dash: undefined },
      ]
        .sort((x, y) => y.m.indoorDims.w * y.m.indoorDims.d - x.m.indoorDims.w * x.m.indoorDims.d)
        .map(({ m, fill, dash }, i) => (
          <rect key={i} x="1" y="1" width={m.indoorDims.w * s} height={m.indoorDims.d * s} fill={fill} fillOpacity="0.3" stroke={fill} strokeWidth="2" strokeDasharray={dash} />
        ))}
    </svg>
  );
};

const Compare = () => {
  const [aId, setA] = useState("fvfs24av16");
  const [bId, setB] = useState(HAIER_8TR.id);
  const a = TOWERS.find((m) => m.id === aId)!;
  const b = TOWERS.find((m) => m.id === bId)!;
  const rows: [string, (m: TowerModel) => string][] = [
    ["Capacity", (m) => `${trText(m.tr)} TR · ${kwText(m)}`],
    ["Heating", (m) => (m.heatKw ? `${fmt(m.heatKw, 2)} kW` : m.heatPump ? "Yes" : "No")],
    ["Compressor", (m) => (m.inverter ? "Inverter" : "Fixed speed")],
    ["Refrigerant", (m) => m.refrigerant],
    ["Supply", (m) => (m.phase === 3 ? "Three phase" : "Single phase")],
    ["Efficiency", (m) => [m.iseer && `ISEER ${m.iseer}`, m.eer && `EER ${m.eer}`, m.cop && `COP ${m.cop}`, m.star && `${m.star} star`].filter(Boolean).join(" · ") || "–"],
    ["Airflow", (m) => (m.airflowCfm ? `${fmt(m.airflowCfm)} CFM` : "–")],
    ["Indoor sound", (m) => (m.indoorDb ? `${m.indoorDb} dB(A)` : "–")],
    ["Outdoor sound", (m) => (m.outdoorDb ? `${m.outdoorDb} dB(A)` : "–")],
    ["Indoor W × D × H", (m) => `${dims(m.indoorDims)} mm${m.indoorKg ? `, ${m.indoorKg} kg` : ""}`],
    ["Outdoor W × D × H", (m) => (m.outdoorDims ? `${dims(m.outdoorDims)} mm${m.outdoorKg ? `, ${m.outdoorKg} kg` : ""}` : "–")],
    ["Pipe / lift", (m) => (m.pipe ? `${m.pipe.length} m / ${m.pipe.lift} m` : "–")],
    ["Outdoor range", (m) => m.ambient ?? "–"],
  ];
  const Select = ({ value, onChange, tone }: { value: string; onChange: (v: string) => void; tone: string }) => (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn("w-full min-w-0 rounded-[10px] border-2 bg-white px-1.5 py-2 text-[12px] font-bold text-kd-ink sm:px-3 sm:py-2.5 sm:text-[14px]", tone)}
    >
      {(["Daikin", "Haier"] as const).map((brand) => (
        <optgroup key={brand} label={brand}>
          {TOWERS.filter((m) => m.brand === brand).map((m) => (
            <option key={m.id} value={m.id}>
              {m.indoor} · {trText(m.tr)} TR
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
  return (
    <section id="compare" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading eyebrow="Compare" title="Any two towers, side by side" lead="Pick two models. Rows that differ are marked, and the plan shows how much floor each one takes." />
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
          <div className="overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
            <div className="grid grid-cols-[64px_1fr_1fr] sm:grid-cols-[0.8fr_1fr_1fr] gap-3 border-b border-border bg-kd-soft p-3 sm:p-4">
              <span className="kd-mono self-center text-[10px] text-kd-ink/50">Model</span>
              <Select value={aId} onChange={setA} tone="border-kd-sky" />
              <Select value={bId} onChange={setB} tone="border-kd-orange" />
            </div>
            <div className="grid grid-cols-[64px_1fr_1fr] sm:grid-cols-[0.8fr_1fr_1fr] gap-3 border-b border-border px-3 py-3 sm:px-4">
              <span />
              {[a, b].map((m) => (
                <div key={m.id} className="flex items-center gap-2">
                  <img src={m.image} alt="" loading="lazy" className="h-14 w-auto object-contain" />
                  <PriceText m={m} className="font-display text-[14px] font-extrabold tabular-nums text-kd-ink sm:text-base" />
                </div>
              ))}
            </div>
            {rows.map(([l, f]) => {
              const va = f(a);
              const vb = f(b);
              const diff = va !== vb;
              return (
                <div key={l} className="grid grid-cols-[64px_1fr_1fr] sm:grid-cols-[0.8fr_1fr_1fr] gap-3 border-b border-border px-3 py-2.5 text-[13px] last:border-0 sm:px-4">
                  <span className="flex items-center gap-1.5 text-kd-body">
                    {diff && <i className="h-1.5 w-1.5 flex-none rounded-full bg-kd-orange" aria-label="differs" />}
                    {l}
                  </span>
                  <span className="font-semibold text-kd-ink">{va}</span>
                  <span className="font-semibold text-kd-ink">{vb}</span>
                </div>
              );
            })}
          </div>
          <div className="h-fit rounded-[16px] border border-kd-ink/10 bg-white p-5">
            <span className="kd-mono text-[11px] text-kd-ink/50">Floor footprint · 300 mm tiles</span>
            <div className="mt-3">
              <Footprint a={a} b={b} />
            </div>
            <ul className="mt-4 grid gap-2 text-[13px]">
              {[
                { m: a, c: "bg-kd-sky" },
                { m: b, c: "bg-kd-orange" },
              ].map(({ m, c }) => (
                <li key={m.id + c} className="flex items-center gap-2">
                  <i className={cn("h-3 w-3 flex-none rounded-sm", c)} />
                  <span className="font-semibold text-kd-ink">{m.indoor}</span>
                  <span className="text-kd-body">
                    {m.indoorDims.w} × {m.indoorDims.d} mm = {fmt((m.indoorDims.w * m.indoorDims.d) / 1e6, 2)} m²
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[12px] text-kd-body">Leave clear floor in front of the return grille and a gap behind for the pipes.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Where towers work, and how we place them ────────────────────────────── */

const USES_PHOTOS = [
  { img: `${FS_IMG}/use-1.webp`, t: "Retail and showrooms", d: "Glass fronts and display walls leave nowhere to hang a split." },
  { img: `${FS_IMG}/use-2.webp`, t: "Offices and banks", d: "Open floors with exposed or low ceilings." },
  { img: `${FS_IMG}/use-3.webp`, t: "Homes and lounges", d: "Large living rooms and double-height halls." },
  { img: `${FS_IMG}/use-4.webp`, t: "Restaurants", d: "Long dining rooms that need air pushed a distance." },
];

const Uses = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Where they fit"
        title="When a tower beats a split or a cassette"
        lead="Choose a tower when there's no false ceiling for a cassette, no wall for a split, or a long room that needs air thrown a distance."
        aside={
          <div className="flex flex-wrap gap-2">
            <Link to={CASSETTE_PATH} className={kdButton.outline}>
              Cassette ACs
            </Link>
            <Link to={DUCTABLE_PATH} className={kdButton.outline}>
              Ductable ACs
            </Link>
          </div>
        }
      />
      <div className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
        {USES_PHOTOS.map((u) => (
          <figure key={u.t} className="overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
            <img src={u.img} alt={`Floor standing AC in a ${u.t.toLowerCase()} setting`} loading="lazy" className="aspect-[5/4] w-full object-cover" />
            <figcaption className="p-3 md:p-4">
              <span className="block text-[14px] font-bold text-kd-ink md:text-[15px]">{u.t}</span>
              <span className="text-[12px] text-kd-body md:text-[13px]">{u.d}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-3 text-[12px] text-kd-body">Photos: Daikin FVFS brochure.</p>
    </div>
  </section>
);

const Placement = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading eyebrow="Placement and installation" title="Where it stands decides how well it cools" lead="We fix the spot with you before the outdoor unit and pipe route are planned." />
      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
        <div className="border-t-2 border-kd-ink">
          {PLACEMENT.map((p, i) => (
            <StepRow key={p.title} number={`0${i + 1}`} tone="sky" title={p.title}>
              {p.text}
            </StepRow>
          ))}
        </div>
        <aside className="h-fit rounded-[16px] bg-kd-navy p-5 text-kd-on-navy md:p-7">
          <Eyebrow onDark>Itemised, line by line</Eyebrow>
          <h3 className="font-display text-xl font-extrabold text-white">What's in our tower AC quote</h3>
          <ol className="mt-4 grid gap-3">
            {FS_SCOPE.map((q, i) => (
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

const Projects = () =>
  FLOOR_STANDING_PROJECTS.length ? (
    <section className="bg-kd-soft py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Installed by us"
          title="Towers on our project list"
          aside={
            <Link to="/projects" className={kdButton.outline}>
              All projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />
        <div className="grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {FLOOR_STANDING_PROJECTS.slice(0, 6).map((p) => (
            <ProjectCard key={p.name} project={p} tone="sky" />
          ))}
          {FLOOR_STANDING_PROJECTS.length < 3 && (
            <div className="flex flex-col justify-between gap-6 rounded-[16px] border border-kd-ink/10 bg-white p-6 lg:col-span-2 md:p-8">
              <div>
                <p className="kd-mono text-[11px] text-kd-blue">Usually part of a bigger job</p>
                <p className="mt-2 max-w-lg font-display text-xl font-extrabold text-kd-ink md:text-2xl">
                  Towers go in alongside splits and cassettes, in the halls and lobbies where neither fits.
                </p>
                <p className="mt-3 max-w-lg text-[14px] text-kd-body">
                  For a building-wide view, see the cassette and ductable projects, or ask us for sites near you that you can visit.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link to={`${CASSETTE_PATH}`} className={kdButton.outline}>
                  Cassette projects
                </Link>
                <Link to={`${DUCTABLE_PATH}`} className={kdButton.outline}>
                  Ductable projects
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  ) : null;

const Faq = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
      <div>
        <Eyebrow tone="blue">FAQ</Eyebrow>
        <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">Tower AC questions, answered</h2>
      </div>
      <div className="border-t-2 border-kd-ink">
        {FS_FAQS.map((f) => (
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

const FloorStandingAC = () => {
  const jsonLd = useMemo(() => jsonLdString(buildFloorStandingJsonLd()), []);
  const url = abs(FLOOR_STANDING_PATH);

  return (
    <>
      <Helmet>
        <title>{FLOOR_STANDING_META.title}</title>
        <meta name="description" content={FLOOR_STANDING_META.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={FLOOR_STANDING_META.title} />
        <meta property="og:description" content={FLOOR_STANDING_META.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(FLOOR_STANDING_META.ogImage)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={FLOOR_STANDING_META.title} />
        <meta name="twitter:description" content={FLOOR_STANDING_META.description} />
        <script type="application/ld+json">{jsonLd}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Sizer />
          <Haier8 />
          <Range />
          <Compare />
          <Uses />
          <Placement />
          <Projects />
          <Faq />
          <YouTubeVideos category="floor-standing-ac" title="Floor standing ACs in action" description="Installations and explainers from our team." />

          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <Eyebrow onDark>Big room, no ceiling to work with?</Eyebrow>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">We'll mark the spot and the pipe route</h2>
                  <p className="mt-3 max-w-xl text-kd-on-navy-muted">
                    A visit tells us the load, where the towers should stand, how far the outdoor units can go and whether you need three-phase supply.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={`tel:${SITE.phoneAlt.tel}`} className={kdButton.primary}>
                    <Phone className="h-4 w-4" aria-hidden="true" /> Book a site visit
                  </a>
                  <a href={quoteLink("a floor standing AC")} target="_blank" rel="noopener noreferrer" className={kdButton.ghost}>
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

export default FloorStandingAC;
