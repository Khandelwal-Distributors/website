import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, CalendarClock, Check, Minus, Phone, Plus, Snowflake, Wrench, Zap } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import YouTubeVideos from "@/components/YouTubeVideos";
import ProjectCard from "@/components/projects/ProjectCard";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, Chip, Eyebrow, SectionHeading, kdButton } from "@/components/kd";
import laminarPhoto from "@/assets/ot-laminar-airflow.webp";
import {
  AHU_FAQS,
  AHU_IMG,
  AHU_SECTIONS,
  APPLICATIONS,
  FILTER_STAGES,
  FPM_TO_MS,
  M3H_TO_CFM,
  NABH_OT,
  OT_TYPES,
  PARTICLES,
  VALIDATION_CHECKS,
  VRV_AHU,
  type Application,
  type AhuSection,
  type OtType,
} from "@/data/ahu";
import { formatCapacity } from "@/data/projects";
import { AHU_BY_SOURCE, AHU_META, AHU_PATH, AHU_PROJECTS, buildAhuJsonLd } from "@/seo/ahu";
import { VRV_PATH } from "@/seo/vrv";
import { VENTILATION_PATH } from "@/seo/ventilation";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const fmt = (n: number, digits = 0) => n.toLocaleString("en-IN", { maximumFractionDigits: digits, minimumFractionDigits: digits });

/** Stepper over integer decimetres, shown in metres. */
const DmStepper = ({ label, value, onChange, min, max }: { label: string; value: number; onChange: (n: number) => void; min: number; max: number }) => (
  <div>
    <span className="kd-mono text-[11px] text-kd-ink/50">{label}</span>
    <div className="mt-1.5 flex items-center justify-between rounded-[10px] border border-kd-ink/15 bg-white">
      <button type="button" onClick={() => onChange(Math.max(min, value - 1))} className="grid h-10 w-8 flex-none place-items-center text-kd-ink/60 hover:text-kd-ink" aria-label={`Less ${label}`}>
        <Minus className="h-4 w-4" />
      </button>
      <span className="whitespace-nowrap font-display text-base font-extrabold tabular-nums text-kd-ink">
        {fmt(value / 10, 1)}
        <span className="ml-0.5 text-[12px] font-semibold text-kd-ink/50">m</span>
      </span>
      <button type="button" onClick={() => onChange(Math.min(max, value + 1))} className="grid h-10 w-8 flex-none place-items-center text-kd-ink/60 hover:text-kd-ink" aria-label={`More ${label}`}>
        <Plus className="h-4 w-4" />
      </button>
    </div>
  </div>
);

/* ── Hero: the AHU, section by section ────────────────────────────────────── */

const SECTION_ICON: Record<string, (x: number, w: number) => JSX.Element> = {
  mixing: (x, w) => (
    <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      {[0, 1, 2].map((i) => (
        <line key={i} x1={x + w * 0.3} y1={34 + i * 14} x2={x + w * 0.7} y2={28 + i * 14} />
      ))}
    </g>
  ),
  pre: (x, w) => <path d={zigzag(x + w * 0.5, 22, 66, 6, 8)} stroke="currentColor" strokeWidth="2" fill="none" />,
  fine: (x, w) => <path d={zigzag(x + w * 0.5, 22, 66, 11, 6)} stroke="currentColor" strokeWidth="2" fill="none" />,
  coil: (x, w) => (
    <path d={`M${x + w * 0.5 - 8} 22 ${"h16 a4 4 0 0 1 0 8 h-16 a4 4 0 0 0 0 8 ".repeat(3)}`} stroke="currentColor" strokeWidth="2" fill="none" />
  ),
  reheat: (x, w) => <path d={zigzag(x + w * 0.5, 24, 64, 5, 6)} stroke="hsl(var(--kd-orange))" strokeWidth="2.5" fill="none" />,
  fan: (x, w) => (
    <g stroke="currentColor" strokeWidth="2" fill="none">
      <circle cx={x + w / 2} cy={44} r={Math.min(16, w * 0.32)} />
      {[0, 120, 240].map((a) => (
        <path key={a} d={`M${x + w / 2} 44 q6 -10 0 -${Math.min(14, w * 0.28)}`} transform={`rotate(${a} ${x + w / 2} 44)`} />
      ))}
    </g>
  ),
  hepa: (x, w) => <path d={zigzag(x + w * 0.5, 20, 68, 16, 5)} stroke="currentColor" strokeWidth="1.5" fill="none" />,
};

/** Vertical zigzag (a pleated filter) centred on x. */
function zigzag(x: number, y0: number, y1: number, n: number, amp: number) {
  const step = (y1 - y0) / n;
  let d = `M${x} ${y0}`;
  for (let i = 1; i <= n; i++) d += ` L${x + (i % 2 ? amp : -amp)} ${y0 + step * i}`;
  return d;
}

const AhuCutaway = () => {
  const [app, setApp] = useState<Application>("ot");
  const [active, setActive] = useState<AhuSection>(AHU_SECTIONS[0]);
  const n = AHU_SECTIONS.length;
  const x0 = 34;
  const width = 400 - x0 * 2;
  const w = width / n;
  const appInfo = APPLICATIONS.find((a) => a.id === app)!;
  const state = active.use[app];

  return (
    <BlueprintPanel className="p-4 sm:p-6 md:p-7">
      <div role="tablist" aria-label="Application" className="flex gap-1 rounded-[10px] bg-white/5 p-1">
        {APPLICATIONS.map((a) => (
          <button
            key={a.id}
            type="button"
            role="tab"
            aria-selected={a.id === app}
            onClick={() => setApp(a.id)}
            className={cn("flex-1 rounded-[7px] px-2 py-1.5 text-[12px] font-semibold transition-colors sm:text-[13px]", a.id === app ? "bg-white text-kd-ink" : "text-kd-on-navy hover:text-white")}
          >
            {a.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-[13px] text-kd-on-navy-muted">{appInfo.note}</p>

      <svg viewBox="0 0 400 104" className="mt-4 w-full text-white" role="group" aria-label="AHU sections">
        <defs>
          <marker id="ahu-head" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto">
            <path d="M0 0 10 5 0 10z" fill="hsl(var(--kd-sky))" />
          </marker>
        </defs>
        <path d="M2 34 H28" stroke="hsl(var(--kd-green))" strokeWidth="4" markerEnd="url(#ahu-head)" />
        <path d="M2 56 H28" stroke="hsl(var(--kd-sky))" strokeWidth="4" strokeOpacity="0.6" markerEnd="url(#ahu-head)" />
        <path d={`M${x0 + width + 2} 44 H${396}`} stroke="hsl(var(--kd-sky))" strokeWidth="4" markerEnd="url(#ahu-head)" />
        {AHU_SECTIONS.map((s, i) => {
          const x = x0 + i * w;
          const use = s.use[app];
          const on = s.id === active.id;
          return (
            <g
              key={s.id}
              role="button"
              tabIndex={0}
              aria-pressed={on}
              aria-label={`${s.name}${use === "no" ? " (not used)" : use === "optional" ? " (optional)" : ""}`}
              onClick={() => setActive(s)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setActive(s))}
              className="cursor-pointer outline-none"
              opacity={use === "no" ? 0.22 : 1}
            >
              <rect
                x={x + 1}
                y={12}
                width={w - 2}
                height={64}
                rx={4}
                fill={on ? "hsl(var(--kd-green) / 0.28)" : "hsl(0 0% 100% / 0.05)"}
                stroke={on ? "hsl(var(--kd-green))" : "white"}
                strokeOpacity={on ? 1 : 0.35}
                strokeWidth={on ? 2 : 1}
                strokeDasharray={use === "optional" ? "4 3" : undefined}
              />
              {SECTION_ICON[s.id](x, w)}
              <text x={x + w / 2} y={94} textAnchor="middle" className="fill-white/70 font-mono text-[9px]">
                {s.short}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-1 flex justify-between text-[10px] text-kd-on-navy-muted kd-mono">
        <span>
          <span className="text-kd-green">■</span> fresh + <span className="text-kd-sky">■</span> return
        </span>
        <span>supply →</span>
      </div>

      <div className="mt-4 min-h-[148px] rounded-[12px] bg-white p-4 text-kd-ink sm:min-h-[132px]">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-extrabold">{active.name}</h3>
          <Chip className={cn(state === "yes" ? "bg-kd-green/15 text-kd-green" : state === "optional" ? "" : "bg-kd-red/10 text-kd-red")}>
            {state === "yes" ? "Fitted" : state === "optional" ? "If needed" : "Not used"}
          </Chip>
        </div>
        <p className="mt-1 text-[14px] leading-relaxed text-kd-body">{active.text}</p>
        {app === "ot" && active.ot && (
          <p className="mt-2 border-t border-border pt-2 text-[13px] leading-snug text-kd-ink">
            <span className="kd-mono mr-1.5 text-[10px] text-kd-green">NABH</span>
            {active.ot}
          </p>
        )}
      </div>
      <p className="mt-3 text-[12px] text-kd-on-navy-muted">Tap a section. Dashed: fitted when the job needs it.</p>
    </BlueprintPanel>
  );
};

const Hero = () => {
  const sites = AHU_PROJECTS.length;
  const hp = AHU_PROJECTS.reduce((s, p) => s + p.hp, 0);
  const hospitals = AHU_PROJECTS.filter((p) => /hospital|medical/i.test(`${p.name} ${p.meta}`)).length;
  return (
    <section className="relative overflow-hidden border-b border-kd-ink/10 bg-[radial-gradient(110%_90%_at_90%_0%,hsl(var(--kd-sky)/0.14),transparent_60%)]">
      <div className="container mx-auto grid items-center gap-10 px-4 pb-10 pt-8 md:pb-14 md:pt-14 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <div>
          <nav aria-label="Breadcrumb" className="kd-mono mb-5 text-[11px] text-kd-ink/50">
            <Link to="/" className="hover:text-kd-ink">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="hover:text-kd-ink">Products</Link>
            <span className="mx-2">/</span>
            <span className="text-kd-sky">AHU &amp; Laminar Airflow</span>
          </nav>
          <Eyebrow tone="sky">Air handling units · laminar airflow for OTs</Eyebrow>
          <h1 className="kd-display text-[clamp(2.375rem,5.6vw,4.25rem)]">
            Air, handled.
            <br />
            <span className="text-kd-sky">Down to 0.3 µm.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-kd-body md:text-lg">
            An AHU decides how much fresh air a building gets, how clean it is, and how cold and dry it arrives. We design them for banquet halls and factory floors, and
            for operation theatres where the air over the table has to meet NABH, every day.
          </p>
          <dl className="mt-7 grid grid-cols-3 border-y border-kd-ink/10">
            {[
              { v: `${sites}`, l: "AHU sites built" },
              { v: fmt(hp), l: "HP on those sites" },
              { v: `${hospitals}`, l: "hospitals" },
            ].map((s) => (
              <div key={s.l} className="py-4">
                <dd className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold leading-none tabular-nums text-kd-ink">{s.v}</dd>
                <dt className="mt-1 text-[13px] text-kd-body">{s.l}</dt>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#laminar" className={kdButton.dark}>
              Laminar airflow for OTs <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#cooling" className={kdButton.outline}>
              Chilled water or VRV?
            </a>
          </div>
        </div>
        <AhuCutaway />
      </div>
    </section>
  );
};

/* ── Two ways to cool the coil ────────────────────────────────────────────── */

const SourceSites = ({ list }: { list: typeof AHU_PROJECTS }) => (
  <ul className="mt-5 grid gap-1.5 border-t border-border pt-4">
    {list.map((p) => (
      <li key={p.name} className="flex items-baseline justify-between gap-3 text-[14px]">
        <span className="font-semibold text-kd-ink">
          {p.name}
          <span className="ml-2 text-[12px] font-normal text-kd-body">{p.city}</span>
        </span>
        <span className="kd-mono whitespace-nowrap text-[11px] text-kd-ink/50">{formatCapacity(p)}</span>
      </li>
    ))}
  </ul>
);

const Cooling = () => (
  <section id="cooling" className="scroll-mt-20 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="The coil"
        title="Two ways to cool an AHU"
        lead="The box is the same. What feeds its coil decides the plant room, the running cost and how easily it fits an existing building."
      />
      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        <article className="flex flex-col rounded-[16px] border border-kd-ink/10 bg-white p-5 md:p-7">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-kd-blue text-white">
              <Snowflake className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="kd-mono text-[11px] text-kd-blue">Central plant</p>
              <h3 className="font-display text-xl font-extrabold text-kd-ink">Chilled water</h3>
            </div>
          </div>
          <svg viewBox="0 0 320 70" className="mt-5 w-full" aria-hidden="true">
            {[
              { x: 4, label: "Chiller" },
              { x: 116, label: "Pumps" },
              { x: 228, label: "AHUs" },
            ].map((b) => (
              <g key={b.label}>
                <rect x={b.x} y={14} width={88} height={34} rx={6} fill="hsl(var(--kd-blue) / 0.08)" stroke="hsl(var(--kd-blue))" />
                <text x={b.x + 44} y={36} textAnchor="middle" className="fill-kd-ink font-mono text-[11px]">{b.label}</text>
              </g>
            ))}
            <path d="M92 26 H116 M204 26 H228" stroke="hsl(var(--kd-sky))" strokeWidth="3" />
            <path d="M116 38 H92 M228 38 H204" stroke="hsl(var(--kd-orange))" strokeWidth="3" />
            <text x="160" y="64" textAnchor="middle" className="fill-kd-ink/50 font-mono text-[9px]">CHILLED WATER OUT · WARM WATER BACK</text>
          </svg>
          <ul className="mt-4 grid gap-2 text-[14px] text-kd-body">
            {[
              "One water-cooled or air-cooled chiller plant serves many AHUs across a campus",
              "The usual choice for large hospitals, plants and multi-building sites",
              "Needs pumps, insulated water piping and, if water-cooled, a cooling tower",
            ].map((t) => (
              <li key={t} className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 flex-none text-kd-blue" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
          <SourceSites list={AHU_BY_SOURCE.chilledWater} />
          <Link to="/products/chiller-system" className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-kd-blue hover:underline">
            Chiller systems <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </article>

        <article className="flex flex-col rounded-[16px] border border-kd-ink/10 bg-white p-5 md:p-7">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-kd-sky text-white">
              <Zap className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="kd-mono text-[11px] text-kd-sky">
                Daikin VRV · {VRV_AHU.hp[0]}–{VRV_AHU.hp[1]} HP
              </p>
              <h3 className="font-display text-xl font-extrabold text-kd-ink">DX on VRV</h3>
            </div>
          </div>
          <div className="mt-5 flex items-center gap-3">
            <img src={`${AHU_IMG}/daikin-ahu.webp`} alt="Daikin air handling unit for VRV" loading="lazy" className="w-36 flex-none sm:w-44" />
            <p className="text-[13px] leading-snug text-kd-body">
              Refrigerant runs straight from the VRV outdoor unit to the AHU coil through Daikin's control box and expansion valve kit.
            </p>
          </div>
          <ul className="mt-4 grid gap-2 text-[14px] text-kd-body">
            {VRV_AHU.points.filter((p) => !/control box/i.test(p)).map((t) => (
              <li key={t} className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 flex-none text-kd-sky" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
          <SourceSites list={AHU_BY_SOURCE.dx} />
          <Link to={VRV_PATH} className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-kd-sky hover:underline">
            Daikin VRV Alpha <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </article>
      </div>
      <p className="mt-5 rounded-[12px] border-l-4 border-kd-green bg-kd-green/10 px-4 py-3 text-[14px] text-kd-ink">
        <strong>Retrofitting an OT?</strong> NABH recommends a DX unit with AHU where an existing OT is being upgraded, and as the cost-effective option for small and eye
        hospitals.
      </p>
    </div>
  </section>
);

/* ── Laminar airflow for modular OTs ──────────────────────────────────────── */

const LafSection = () => (
  <svg viewBox="0 0 360 250" className="w-full" role="img" aria-label="Section through an operation theatre: HEPA laminar plenum above the table, downflow, low-level returns">
    <style>{`
      @keyframes laf-fall { to { stroke-dashoffset: -24; } }
      .laf-stream { animation: laf-fall 1.1s linear infinite; }
      @media (prefers-reduced-motion: reduce) { .laf-stream { animation: none; } }
    `}</style>
    {/* room */}
    <rect x="20" y="20" width="320" height="210" fill="none" stroke="white" strokeOpacity="0.35" />
    {/* plenum: table width + margin */}
    <rect x="104" y="20" width="152" height="14" fill="hsl(var(--kd-sky) / 0.35)" stroke="hsl(var(--kd-sky))" />
    <text x="180" y="14" textAnchor="middle" className="fill-kd-eyebrow-dark font-mono text-[9px]">HEPA PLENUM</text>
    {/* streams */}
    {Array.from({ length: 9 }, (_, i) => 112 + i * 17).map((x) => (
      <line key={x} x1={x} y1={38} x2={x} y2={150} stroke="hsl(var(--kd-sky))" strokeOpacity="0.75" strokeWidth="1.6" strokeDasharray="8 4" className="laf-stream" />
    ))}
    {/* table + patient */}
    <rect x="128" y="152" width="104" height="8" rx="2" fill="white" fillOpacity="0.85" />
    <rect x="176" y="160" width="8" height="40" fill="white" fillOpacity="0.5" />
    <rect x="156" y="200" width="48" height="6" rx="2" fill="white" fillOpacity="0.5" />
    <ellipse cx="146" cy="147" rx="9" ry="5" fill="white" fillOpacity="0.6" />
    <rect x="152" y="143" width="66" height="9" rx="4" fill="white" fillOpacity="0.6" />
    {/* margin dimension */}
    <path d="M104 44 H128 M232 44 H256" stroke="hsl(var(--kd-green))" strokeWidth="1.5" />
    <text x="100" y="47" textAnchor="end" className="fill-kd-green font-mono text-[9px]">≥1 ft</text>
    <text x="260" y="47" className="fill-kd-green font-mono text-[9px]">≥1 ft</text>
    {/* spill to returns */}
    <path d="M122 160 C 90 175, 60 200, 34 214" stroke="hsl(var(--kd-sky))" strokeOpacity="0.5" strokeWidth="1.5" fill="none" strokeDasharray="5 4" className="laf-stream" />
    <path d="M238 160 C 270 175, 300 200, 326 214" stroke="hsl(var(--kd-sky))" strokeOpacity="0.5" strokeWidth="1.5" fill="none" strokeDasharray="5 4" className="laf-stream" />
    {/* returns */}
    <rect x="20" y="206" width="8" height="20" fill="hsl(var(--kd-orange))" />
    <rect x="332" y="206" width="8" height="20" fill="hsl(var(--kd-orange))" />
    <text x="34" y="244" className="fill-white/60 font-mono text-[8px]">LOW-LEVEL RETURN</text>
    <text x="326" y="244" textAnchor="end" className="fill-white/60 font-mono text-[8px]">LOW-LEVEL RETURN</text>
    {/* pressure */}
    <text x="30" y="104" className="fill-white font-display text-[13px] font-extrabold">+{NABH_OT.pressurePa} Pa</text>
    <text x="30" y="116" className="fill-white/60 font-mono text-[8px]">VS CORRIDOR</text>
  </svg>
);

const OtPlanner = () => {
  const [room, setRoom] = useState<[number, number, number]>([60, 60, 30]);
  const [table, setTable] = useState<[number, number]>([20, 5]);
  const [fpm, setFpm] = useState(30);
  const marginDm = NABH_OT.marginM * 10;
  const minPlenum: [number, number] = [Math.ceil(table[0] + 2 * marginDm), Math.ceil(table[1] + 2 * marginDm)];
  const [extra, setExtra] = useState<[number, number]>([0, 0]);
  const plenum: [number, number] = [Math.min(room[0], minPlenum[0] + extra[0]), Math.min(room[1], minPlenum[1] + extra[1])];

  const vol = (room[0] * room[1] * room[2]) / 1000;
  const achFlow = NABH_OT.totalAch * vol;
  const area = (plenum[0] * plenum[1]) / 100;
  const lafFlow = area * fpm * FPM_TO_MS * 3600;
  const design = Math.max(achFlow, lafFlow);
  const governs = lafFlow > achFlow ? "laminar" : "ach";

  const setR = (i: number) => (v: number) => setRoom((r) => r.map((x, j) => (j === i ? v : x)) as [number, number, number]);
  const setT = (i: number) => (v: number) => setTable((t) => t.map((x, j) => (j === i ? v : x)) as [number, number]);
  const setP = (i: number) => (v: number) => setExtra((e) => e.map((x, j) => (j === i ? Math.max(0, v - minPlenum[i]) : x)) as [number, number]);

  // Plan view, scaled to fit 200 × 160.
  const s = Math.min(200 / room[0], 136 / room[1]);
  const rw = room[0] * s;
  const rh = room[1] * s;
  const cx = 110;
  const cy = 76;

  return (
    <div className="mt-8 grid gap-6 rounded-[16px] bg-white p-5 text-kd-ink md:p-7 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
      <div>
        <p className="kd-mono text-[11px] text-kd-green">OT air planner</p>
        <h3 className="font-display text-xl font-extrabold">Size the AHU and laminar plenum for your theatre</h3>
        <p className="kd-mono mt-5 text-[11px] text-kd-ink/50">Theatre · L × W × H</p>
        <div className="mt-1 grid grid-cols-2 gap-2 sm:grid-cols-3">
          <DmStepper label="Length" value={room[0]} onChange={setR(0)} min={35} max={120} />
          <DmStepper label="Width" value={room[1]} onChange={setR(1)} min={35} max={120} />
          <DmStepper label="Height" value={room[2]} onChange={setR(2)} min={27} max={45} />
        </div>
        <p className="kd-mono mt-4 text-[11px] text-kd-ink/50">OT table · L × W</p>
        <div className="mt-1 grid grid-cols-2 gap-2 sm:grid-cols-3">
          <DmStepper label="Table length" value={table[0]} onChange={setT(0)} min={16} max={24} />
          <DmStepper label="Table width" value={table[1]} onChange={setT(1)} min={4} max={8} />
        </div>
        <p className="kd-mono mt-4 text-[11px] text-kd-ink/50">Laminar plenum · min {fmt(minPlenum[0] / 10, 1)} × {fmt(minPlenum[1] / 10, 1)} m</p>
        <div className="mt-1 grid grid-cols-2 gap-2 sm:grid-cols-3">
          <DmStepper label="Plenum length" value={plenum[0]} onChange={setP(0)} min={minPlenum[0]} max={room[0]} />
          <DmStepper label="Plenum width" value={plenum[1]} onChange={setP(1)} min={minPlenum[1]} max={room[1]} />
          <div>
            <span className="kd-mono text-[11px] text-kd-ink/50">Face velocity</span>
            <div className="mt-1.5 flex items-center justify-between rounded-[10px] border border-kd-ink/15">
              <button type="button" onClick={() => setFpm((v) => Math.max(NABH_OT.faceFpm[0], v - 5))} className="grid h-10 w-8 place-items-center text-kd-ink/60" aria-label="Lower face velocity">
                <Minus className="h-4 w-4" />
              </button>
              <span className="font-display text-base font-extrabold tabular-nums">
                {fpm}
                <span className="ml-0.5 text-[11px] font-semibold text-kd-ink/50">FPM</span>
              </span>
              <button type="button" onClick={() => setFpm((v) => Math.min(NABH_OT.faceFpm[1], v + 5))} className="grid h-10 w-8 place-items-center text-kd-ink/60" aria-label="Higher face velocity">
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col">
        <svg viewBox="0 0 220 170" className="mx-auto w-full max-w-[300px]" role="img" aria-label="Plan view of the theatre with the laminar plenum over the table">
          <rect x={cx - rw / 2} y={cy - rh / 2} width={rw} height={rh} fill="hsl(var(--kd-soft))" stroke="hsl(var(--kd-ink) / 0.4)" />
          <rect
            x={cx - (plenum[0] * s) / 2}
            y={cy - (plenum[1] * s) / 2}
            width={plenum[0] * s}
            height={plenum[1] * s}
            fill="hsl(var(--kd-sky) / 0.25)"
            stroke="hsl(var(--kd-sky))"
          />
          <rect
            x={cx - (minPlenum[0] * s) / 2}
            y={cy - (minPlenum[1] * s) / 2}
            width={minPlenum[0] * s}
            height={minPlenum[1] * s}
            fill="none"
            stroke="hsl(var(--kd-green))"
            strokeDasharray="3 2"
          />
          <rect x={cx - (table[0] * s) / 2} y={cy - (table[1] * s) / 2} width={table[0] * s} height={table[1] * s} rx="1.5" fill="hsl(var(--kd-ink))" />
          {[
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1],
          ].map(([dx, dy]) => (
            <rect key={`${dx}${dy}`} x={cx + dx * (rw / 2 - 5) - 4} y={cy + dy * (rh / 2 - 5) - 4} width="8" height="8" fill="hsl(var(--kd-orange))" />
          ))}
          <text x={cx} y={cy + rh / 2 + 12} textAnchor="middle" className="fill-kd-ink/50 font-mono text-[8px]">
            {fmt(room[0] / 10, 1)} × {fmt(room[1] / 10, 1)} m · returns at corners
          </text>
        </svg>

        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-4 text-[13px]">
          <div className={cn(governs === "ach" && "rounded-[8px] bg-kd-green/10 p-2 -m-2")}>
            <dt className="text-kd-body">{NABH_OT.totalAch} air changes</dt>
            <dd className="font-display text-lg font-extrabold tabular-nums">{fmt(achFlow)} m³/h</dd>
          </div>
          <div className={cn(governs === "laminar" && "rounded-[8px] bg-kd-green/10 p-2 -m-2")}>
            <dt className="text-kd-body">Plenum at {fpm} FPM</dt>
            <dd className="font-display text-lg font-extrabold tabular-nums">{fmt(lafFlow)} m³/h</dd>
          </div>
          <div>
            <dt className="text-kd-body">Fresh air ({NABH_OT.freshAch} ACH)</dt>
            <dd className="font-display text-lg font-extrabold tabular-nums">{fmt(NABH_OT.freshAch * vol)} m³/h</dd>
          </div>
          <div>
            <dt className="text-kd-body">Night set-back</dt>
            <dd className="font-display text-lg font-extrabold tabular-nums">{fmt(design * NABH_OT.setback)} m³/h</dd>
          </div>
        </dl>
        <div className="mt-4 rounded-[12px] bg-kd-navy p-4 text-white">
          <p className="kd-mono text-[11px] text-kd-eyebrow-dark">AHU supply air</p>
          <p className="font-display text-3xl font-extrabold tabular-nums">
            {fmt(design)} m³/h <span className="text-base font-semibold text-kd-on-navy-muted">≈ {fmt(design * M3H_TO_CFM, 0)} CFM</span>
          </p>
          <p className="mt-1 text-[12px] text-kd-on-navy-muted">
            {governs === "laminar" ? "The laminar plenum sets the airflow" : "The 20 air changes set the airflow"}: {fmt(design / vol, 1)} air changes in a {fmt(vol)} m³ theatre.
          </p>
        </div>
      </div>
    </div>
  );
};

const Laminar = () => {
  const [type, setType] = useState<OtType>("A");
  const t = OT_TYPES[type];
  const tiles = [
    { v: `${NABH_OT.totalAch}`, u: "ACH", l: `air changes an hour, ${NABH_OT.freshAch} of them fresh` },
    { v: `${NABH_OT.faceFpm[0]}–${NABH_OT.faceFpm[1]}`, u: "FPM", l: "downflow face velocity over the table" },
    { v: `+${NABH_OT.pressurePa}`, u: "Pa", l: "minimum over adjoining areas, day and night" },
    { v: "99.97", u: "%", l: `HEPA at 0.3 µm · ${t.hepa.toLowerCase()}` },
    { v: t.iso.replace("ISO Class ", "ISO "), u: "", l: `${t.usClass} at the grille, at rest` },
    { v: "21 ± 3", u: "°C", l: type === "A" ? "18 ± 2 °C for joint replacement" : "at all times" },
    { v: `${NABH_OT.rh[0]}–${NABH_OT.rh[1]}`, u: "% RH", l: `ideal ${NABH_OT.idealRh}%` },
    { v: `${NABH_OT.validationMonths}`, u: "months", l: "between validations, to ISO 14644" },
  ];

  return (
    <section id="laminar" className="scroll-mt-20 py-12 md:py-20">
      <div className="container mx-auto px-4">
        <BlueprintPanel>
          <SectionHeading
            onDark
            eyebrow="Modular OT · laminar airflow"
            title="Clean air, falling straight onto the table"
            lead="A ceiling plenum of HEPA filters sends air down over the operating table in slow, parallel streams. It washes particles away from the wound and out through low-level returns, instead of stirring them around the room."
            aside={<img src={laminarPhoto} alt="Laminar airflow ceiling plenum above an operating table" loading="lazy" className="hidden rounded-[12px] lg:block lg:w-80" />}
          />
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <LafSection />
              <p className="mt-3 text-[13px] text-kd-on-navy-muted">
                NABH: the filtration area must extend at least one foot beyond the OT table on every side.
              </p>
            </div>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="kd-mono text-[11px] text-kd-eyebrow-dark">NABH {NABH_OT.year} · OT air conditioning</p>
                <div role="tablist" aria-label="OT type" className="flex gap-1 rounded-[10px] bg-white/5 p-1">
                  {(Object.keys(OT_TYPES) as OtType[]).map((k) => (
                    <button
                      key={k}
                      type="button"
                      role="tab"
                      aria-selected={k === type}
                      onClick={() => setType(k)}
                      className={cn("rounded-[7px] px-3 py-1.5 text-[13px] font-semibold", k === type ? "bg-white text-kd-ink" : "text-kd-on-navy hover:text-white")}
                    >
                      {OT_TYPES[k].label}
                    </button>
                  ))}
                </div>
              </div>
              <p className="mt-2 text-[14px] text-kd-on-navy">{t.covers}.</p>
              <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-[12px] bg-white/10 sm:grid-cols-4">
                {tiles.map((x) => (
                  <div key={x.l} className="bg-kd-navy p-3">
                    <dd className="font-display text-xl font-extrabold leading-none tabular-nums text-white sm:text-2xl">
                      {x.v}
                      {x.u && <span className="ml-1 text-[12px] font-semibold text-kd-eyebrow-dark">{x.u}</span>}
                    </dd>
                    <dt className="mt-1.5 text-[12px] leading-snug text-kd-on-navy-muted">{x.l}</dt>
                  </div>
                ))}
              </dl>
              <ul className="mt-5 grid gap-2 text-[14px] text-kd-on-navy">
                {[
                  "One dedicated AHU per theatre; a shared AHU only with redundant direct-drive fans, UPS/DG backup and a contingency plan",
                  "Fresh-air intake away from DG exhausts, lab vents and parking",
                  "Blower runs round the clock; air changes may drop to 25% out of hours if positive pressure holds",
                ].map((x) => (
                  <li key={x} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 flex-none text-kd-green" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <OtPlanner />
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[14px] text-kd-on-navy">The AHU and laminar flow are half the theatre. Panels, hermetic doors, pendants and pass boxes:</p>
            <Link to="/products/modular-ot" className={kdButton.primary}>
              Modular OT <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </BlueprintPanel>
      </div>
    </section>
  );
};

/* ── Filtration ladder ────────────────────────────────────────────────────── */

const LOG_MIN = Math.log10(0.01);
const LOG_MAX = Math.log10(100);
const pos = (um: number) => ((Math.log10(um) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * 100;

const Filtration = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Filtration"
        title="Three filters, each finer than the last"
        lead="Coarse filters protect the fine ones; the HEPA at the end does what nothing else can. The bars show what typically floats in the air, by size."
      />
      <div className="grid gap-3 md:grid-cols-3">
        {FILTER_STAGES.map((f, i) => (
          <div key={f.name} className="rounded-[14px] border border-kd-ink/10 p-4">
            <p className="kd-mono text-[11px] text-kd-sky">Stage {i + 1}</p>
            <p className="font-display text-lg font-extrabold text-kd-ink">{f.name}</p>
            <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-kd-ink">
              {f.efficiency}%<span className="ml-1.5 text-base font-semibold text-kd-ink/50">down to {f.downToUm} µm</span>
            </p>
            <p className="mt-1 text-[13px] text-kd-body">{f.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-[16px] bg-kd-soft p-5 md:p-7">
        <div className="relative">
          {FILTER_STAGES.map((f) => (
            <div key={f.name} className="pointer-events-none absolute inset-y-0 border-l-2 border-dashed border-kd-sky" style={{ left: `${pos(f.downToUm)}%` }}>
              <span className={cn("kd-mono absolute -top-1 whitespace-nowrap text-[10px] text-kd-sky", f.name === "Fine filter" ? "right-1" : "left-1")}>{f.name === "HEPA" ? "HEPA" : f.name.split(" ")[0]}</span>
            </div>
          ))}
          <ul className="grid gap-3 pt-6">
            {PARTICLES.map((p) => (
              <li key={p.name} className="relative h-7">
                <span
                  className="absolute inset-y-0 flex items-center rounded-full bg-kd-ink/80 px-2 text-[12px] font-semibold text-white"
                  style={{ left: `${pos(p.range[0])}%`, width: `${pos(p.range[1]) - pos(p.range[0])}%`, minWidth: "4.5rem" }}
                >
                  <span className="truncate">{p.name}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="relative mt-3 h-4 border-t border-kd-ink/20 font-mono text-[10px] text-kd-ink/50">
            {[0.01, 0.1, 1, 10, 100].map((v) => (
              <span key={v} className={cn("absolute top-1 whitespace-nowrap", v === 100 ? "-translate-x-full" : v === 0.01 ? "" : "-translate-x-1/2")} style={{ left: `${pos(v)}%` }}>
                {v} µm
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ── Validation and care ──────────────────────────────────────────────────── */

const Care = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading eyebrow="After handover" title="An OT is only as clean as its last validation" />
      <div className="grid gap-4 md:grid-cols-3 md:gap-6">
        <div className="rounded-[16px] bg-white p-5 md:p-6">
          <CalendarClock className="h-6 w-6 text-kd-green" aria-hidden="true" />
          <h3 className="mt-3 font-display text-lg font-bold text-kd-ink">Every {NABH_OT.validationMonths} months</h3>
          <p className="mt-1 text-[14px] text-kd-body">Validation to ISO 14644:</p>
          <ul className="mt-3 grid gap-1.5 text-[14px] text-kd-ink">
            {VALIDATION_CHECKS.map((c) => (
              <li key={c} className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 flex-none text-kd-green" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[16px] bg-white p-5 md:p-6">
          <Wrench className="h-6 w-6 text-kd-sky" aria-hidden="true" />
          <h3 className="mt-3 font-display text-lg font-bold text-kd-ink">Every {NABH_OT.filterCleaningDays} days</h3>
          <p className="mt-1 text-[14px] text-kd-body">Pre-filters and micro-vee filters cleaned, with the rest of the AHU maintained to the maker's schedule.</p>
          <p className="mt-4 text-[14px] text-kd-body">
            Our AMC teams handle both, with a written report after every visit.{" "}
            <a href={whatsappLink("Hi, I'd like an AMC for our AHU / OT.")} target="_blank" rel="noopener noreferrer" className="font-semibold text-kd-sky hover:underline">
              Ask about an AMC
            </a>
          </p>
        </div>
        <div className="rounded-[16px] border-2 border-kd-red/30 bg-white p-5 md:p-6">
          <AlertTriangle className="h-6 w-6 text-kd-red" aria-hidden="true" />
          <h3 className="mt-3 font-display text-lg font-bold text-kd-ink">No split ACs in an OT</h3>
          <p className="mt-1 text-[14px] text-kd-body">
            NABH rules out window and split ACs in every type of OT: they only recirculate room air and have pockets for microbial growth that can't be sealed.
          </p>
          <p className="mt-3 text-[14px] text-kd-body">
            Need fresh air without an AHU elsewhere in the hospital?{" "}
            <Link to={VENTILATION_PATH} className="font-semibold text-kd-sky hover:underline">
              HRV &amp; TFA
            </Link>
          </p>
        </div>
      </div>
    </div>
  </section>
);

/* ── Projects, FAQ ────────────────────────────────────────────────────────── */

const Projects = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Installed by us"
        title="AHUs at hospitals, plants and resorts"
        aside={
          <Link to="/projects" className={kdButton.outline}>
            All projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      <div className="grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {AHU_PROJECTS.slice(0, 6).map((p) => (
          <ProjectCard key={p.name} project={p} tone="sky" />
        ))}
      </div>
    </div>
  </section>
);

const Faq = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
      <div>
        <Eyebrow tone="sky">FAQ</Eyebrow>
        <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">AHU and OT air, answered</h2>
        <Link to="/blogs/ahu-tfa-hrv-differences-ventilation-guide" className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-kd-sky hover:underline">
          Read: AHU vs TFA vs HRV <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="border-t-2 border-kd-ink">
        {AHU_FAQS.map((f) => (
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

const AHUSystem = () => {
  const jsonLd = useMemo(() => jsonLdString(buildAhuJsonLd()), []);
  const url = abs(AHU_PATH);

  return (
    <>
      <Helmet>
        <title>{AHU_META.title}</title>
        <meta name="description" content={AHU_META.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={AHU_META.title} />
        <meta property="og:description" content={AHU_META.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(AHU_META.ogImage)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={AHU_META.title} />
        <meta name="twitter:description" content={AHU_META.description} />
        <script type="application/ld+json">{jsonLd}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Cooling />
          <Laminar />
          <Filtration />
          <Care />
          <Projects />
          <Faq />
          <YouTubeVideos category="ahu-system" title="AHUs and OTs in action" description="Installations and explainers from our team." />

          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <Eyebrow onDark>Building or upgrading an OT?</Eyebrow>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">Get an NABH air-side design</h2>
                  <p className="mt-3 max-w-xl text-kd-on-navy-muted">
                    We size the AHU, the laminar plenum and the pressure cascade, choose chilled water or VRV, and validate the theatre after handover.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={`tel:${SITE.phoneAlt.tel}`} className={kdButton.primary}>
                    <Phone className="h-4 w-4" aria-hidden="true" /> Book a site visit
                  </a>
                  <a href={whatsappLink("Hi, I'd like a quote for an AHU / OT laminar airflow system.")} target="_blank" rel="noopener noreferrer" className={kdButton.ghost}>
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

export default AHUSystem;
