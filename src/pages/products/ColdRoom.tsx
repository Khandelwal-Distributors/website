import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, Minus, Phone, Plus, Snowflake } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import YouTubeVideos from "@/components/YouTubeVideos";
import ProjectCard from "@/components/projects/ProjectCard";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, Chip, Eyebrow, SectionHeading, kdButton } from "@/components/kd";
import {
  AC_TD,
  AC_TE,
  AIR_COOLERS,
  COLD_IMG,
  COLD_ROOM_FAQS,
  CONDENSING_UNITS,
  CU_TE,
  DUTY_LABEL,
  STORAGE_PRESETS,
  TD_CORRECTION,
  coolerImage,
  interp,
  type AirCooler,
  type CondensingUnit,
  type Duty,
  type StoragePreset,
} from "@/data/cold-room";
import { COLD_ROOM_META, COLD_ROOM_PATH, COLD_ROOM_PROJECTS, MAIN_COOLERS, buildColdRoomJsonLd } from "@/seo/cold-room";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const fmt = (n: number, digits = 0) => n.toLocaleString("en-IN", { maximumFractionDigits: digits });
const kw = (w: number) => fmt(w / 1000, 1);
const signed = (c: number) => (c > 0 ? `+${c}` : `${c}`);

/* ── Hero: the temperature ladder ─────────────────────────────────────────── */

const SCALE = { top: 15, bottom: -30 };

const TemperatureLadder = ({ preset, onPick }: { preset: StoragePreset; onPick: (p: StoragePreset) => void }) => {
  const pct = (c: number) => ((SCALE.top - c) / (SCALE.top - SCALE.bottom)) * 100;
  const n = STORAGE_PRESETS.length;
  // Labels are spaced evenly; a connector runs from each to its true temperature on the scale.
  const labelY = (i: number) => 6 + (i * 88) / (n - 1);
  return (
    <div className="relative h-[440px] rounded-[18px] border border-kd-ink/10 bg-white/80 shadow-sm backdrop-blur md:h-[500px]">
      <div className="absolute inset-x-4 inset-y-6">
        <div
          className="absolute inset-y-0 left-0 w-3 rounded-full bg-[linear-gradient(to_bottom,hsl(var(--kd-orange)/0.55),hsl(var(--kd-sky)/0.4)_33%,hsl(var(--kd-blue)/0.85))]"
          aria-hidden="true"
        />
        {[15, 5, -5, -15, -25].map((c) => (
          <span key={c} className="kd-mono absolute left-5 -translate-y-1/2 text-[10px] text-kd-ink/40" style={{ top: `${pct(c)}%` }} aria-hidden="true">
            {signed(c)}°
          </span>
        ))}
        <svg className="absolute left-3 top-0 h-full w-14 overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {STORAGE_PRESETS.map((p, i) => (
            <path
              key={p.id}
              d={`M0 ${pct(p.roomC)} C 50 ${pct(p.roomC)}, 50 ${labelY(i)}, 100 ${labelY(i)}`}
              fill="none"
              vectorEffect="non-scaling-stroke"
              className={p.id === preset.id ? "stroke-kd-ink" : "stroke-kd-ink/20"}
              strokeWidth={p.id === preset.id ? 2 : 1}
            />
          ))}
        </svg>
        {STORAGE_PRESETS.map((p) => (
          <span
            key={p.id}
            className={cn("absolute left-0 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-white", p.id === preset.id ? "bg-kd-ink" : "bg-white/70")}
            style={{ top: `${pct(p.roomC)}%` }}
            aria-hidden="true"
          />
        ))}
        <ul className="absolute inset-y-0 left-[4.25rem] right-0" aria-label="Storage temperatures">
          {STORAGE_PRESETS.map((p, i) => {
            const active = p.id === preset.id;
            return (
              <li key={p.id} className="absolute inset-x-0 -translate-y-1/2" style={{ top: `${labelY(i)}%` }}>
                <button
                  type="button"
                  onClick={() => onPick(p)}
                  aria-pressed={active}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-full border px-4 py-2 text-left transition-all",
                    active ? "border-kd-ink bg-kd-ink text-white shadow-lg" : "border-kd-ink/10 bg-white text-kd-ink hover:border-kd-ink/40",
                  )}
                >
                  <span className="truncate text-[14px] font-semibold">{p.label}</span>
                  <span className={cn("font-display text-[15px] font-extrabold tabular-nums", active ? "text-kd-sky" : "text-kd-blue")}>
                    {signed(p.roomC)} °C
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

const Hero = ({ preset, onPick }: { preset: StoragePreset; onPick: (p: StoragePreset) => void }) => (
  <section className="relative overflow-hidden border-b border-kd-ink/10 bg-[radial-gradient(110%_80%_at_80%_0%,hsl(var(--kd-sky)/0.18),transparent_65%)]">
    <div className="container mx-auto grid items-center gap-10 px-4 py-8 md:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
      <div>
        <nav aria-label="Breadcrumb" className="kd-mono mb-5 text-[11px] text-kd-ink/50">
          <Link to="/" className="hover:text-kd-ink">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-kd-ink">Products</Link>
          <span className="mx-2">/</span>
          <span className="text-kd-blue">Cold Rooms</span>
        </nav>
        <Eyebrow>Daikin cold rooms &amp; walk-in freezers</Eyebrow>
        <h1 className="kd-display text-[clamp(2.4rem,6vw,4.5rem)] text-kd-ink">
          Hold it at <span className="text-kd-blue">−25 °C.</span>
          <br />
          Or exactly <span className="text-kd-sky">+4.</span>
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-kd-ink/70 md:mt-5 md:text-[19px]">
          Walk-in cold rooms for potatoes, produce, dairy, medicines, meat and ice cream, built on Daikin condensing units and air coolers.
          Pick what you're storing and we'll show you the room.
        </p>

        <div className="mt-7 rounded-[14px] border border-kd-ink/10 bg-white p-4 md:p-5" aria-live="polite">
          <p className="kd-mono text-[11px] text-kd-ink/50">You picked</p>
          <p className="mt-1 font-display text-xl font-extrabold text-kd-ink">
            {preset.label}: {signed(preset.band[0])} to {signed(preset.band[1])} °C
          </p>
          <p className="mt-1 text-[14px] text-kd-ink/65">{preset.note}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#design" className={kdButton.primary}>
            Design this room <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href={`tel:${SITE.phoneAlt.tel}`} className={kdButton.outline}>
            <Phone className="h-4 w-4" aria-hidden="true" /> Talk to an engineer
          </a>
        </div>
      </div>
      <TemperatureLadder preset={preset} onPick={onPick} />
    </div>
  </section>
);

/* ── Room designer ───────────────────────────────────────────────────────── */

const FT = 0.3048;
const DESIGN_AMBIENT = 40;

/** Rough heat load in W: walls + product pull-down, plus 40% for door air, lights, people and fans, plus 10% margin, over the running hours. */
const heatLoad = (p: StoragePreset, dimsFt: [number, number, number], kgPerDay: number) => {
  const [l, w, h] = dimsFt.map((d) => d * FT);
  const area = 2 * (l * w + l * h + w * h);
  const uValue = p.frozen ? 0.15 : 0.22; // 150 mm vs 100 mm PUF panels
  const walls = uValue * area * (DESIGN_AMBIENT - p.roomC);
  const cp = p.frozen ? 1800 : 3600; // J/kg·K below / above freezing
  const product = (kgPerDay * cp * Math.max(0, p.incomingC - p.roomC)) / 86400;
  const runHours = p.frozen ? 16 : 18;
  const total = (walls + product) * 1.4 * 1.1 * (24 / runHours);
  return { volume: l * w * h, area, walls, product, runHours, total, panelMm: p.frozen ? 150 : 100 };
};

const pickUnit = <T,>(items: T[], capacity: (t: T) => number, need: number) => {
  const fit = items.filter((i) => capacity(i) >= need).sort((a, b) => capacity(a) - capacity(b))[0];
  if (fit) return { item: fit, qty: 1 };
  const biggest = [...items].sort((a, b) => capacity(b) - capacity(a))[0];
  return { item: biggest, qty: Math.ceil(need / capacity(biggest)) };
};

const Stepper = ({ label, value, onChange, min, max }: { label: string; value: number; onChange: (n: number) => void; min: number; max: number }) => (
  <div>
    <span className="kd-mono text-[11px] text-kd-ink/50">{label}</span>
    <div className="mt-1.5 flex items-center justify-between rounded-[10px] border border-kd-ink/15 bg-white">
      <button type="button" onClick={() => onChange(Math.max(min, value - 1))} className="grid h-10 w-8 flex-none place-items-center text-kd-ink/60 hover:text-kd-ink sm:w-10" aria-label={`Less ${label}`}>
        <Minus className="h-4 w-4" />
      </button>
      <span className="whitespace-nowrap font-display text-base font-extrabold tabular-nums text-kd-ink sm:text-lg">
        {value}<span className="ml-0.5 text-[12px] font-semibold text-kd-ink/50">ft</span>
      </span>
      <button type="button" onClick={() => onChange(Math.min(max, value + 1))} className="grid h-10 w-8 flex-none place-items-center text-kd-ink/60 hover:text-kd-ink sm:w-10" aria-label={`More ${label}`}>
        <Plus className="h-4 w-4" />
      </button>
    </div>
  </div>
);

const Designer = ({ preset, onPick }: { preset: StoragePreset; onPick: (p: StoragePreset) => void }) => {
  const [dims, setDims] = useState<[number, number, number]>([10, 8, 8]);
  const [kgDay, setKgDay] = useState(500);
  const load = heatLoad(preset, dims, kgDay);

  const coolerDuty: Duty = preset.duty === "low" ? "low" : "medium";
  const te = preset.roomC - AC_TD[coolerDuty];
  const cus = CONDENSING_UNITS.filter((u) => u.duty === preset.duty);
  const cuCap = (u: CondensingUnit) => interp(CU_TE[u.duty], u.capacityW, te);
  const cu = pickUnit(cus, cuCap, load.total);
  const coolers = MAIN_COOLERS.filter((c) => c.duty === coolerDuty);
  const acCap = (c: AirCooler) => interp(AC_TE[c.duty], c.capacityKw, te) * 1000;
  const ac = pickUnit(coolers, acCap, load.total);
  const compressorKw = (interp(CU_TE[cu.item.duty], cu.item.powerW, te) * cu.qty) / 1000;

  const message = `Hi, I'd like a cold room for ${preset.label.toLowerCase()} at ${signed(preset.roomC)} °C, about ${dims.join(" × ")} ft, ${kgDay} kg a day.`;

  return (
    <section id="design" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Room designer"
          title="Size your cold room in a minute"
          lead="Room size and daily intake in, Daikin equipment out. The quick estimate our engineers start from before the full heat-load calculation."
        />
        <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-6">
          <div className="space-y-6 rounded-[18px] bg-kd-soft p-5 md:p-8">
            <fieldset>
              <legend className="kd-mono text-[11px] text-kd-ink/50">Storing</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {STORAGE_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onPick(p)}
                    aria-pressed={p.id === preset.id}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 text-[14px] font-semibold transition-colors",
                      p.id === preset.id ? "border-kd-blue bg-kd-blue text-white" : "border-kd-ink/15 bg-white text-kd-ink hover:border-kd-ink/40",
                    )}
                  >
                    {p.label} <span className="opacity-70">{signed(p.roomC)}°</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="grid grid-cols-3 gap-2">
              <Stepper label="Length" value={dims[0]} min={4} max={60} onChange={(n) => setDims([n, dims[1], dims[2]])} />
              <Stepper label="Width" value={dims[1]} min={4} max={40} onChange={(n) => setDims([dims[0], n, dims[2]])} />
              <Stepper label="Height" value={dims[2]} min={6} max={14} onChange={(n) => setDims([dims[0], dims[1], n])} />
            </div>

            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="kgday" className="kd-mono text-[11px] text-kd-ink/50">Goods loaded per day</label>
                <span className="font-display text-xl font-extrabold text-kd-ink">{fmt(kgDay)} kg</span>
              </div>
              <input
                id="kgday"
                type="range"
                min={0}
                max={5000}
                step={50}
                value={kgDay}
                onChange={(e) => setKgDay(Number(e.target.value))}
                className="mt-3 w-full accent-[hsl(var(--kd-blue))]"
              />
              <p className="mt-1 text-[13px] text-kd-ink/55">
                Arriving at about {signed(preset.incomingC)} °C{preset.frozen ? ", already frozen" : ""}.
              </p>
            </div>

            <dl className="kd-mono space-y-1.5 border-t border-dashed border-kd-ink/15 pt-5 text-[12px] text-kd-ink/60">
              <div className="flex justify-between gap-4">
                <dt>Room</dt>
                <dd className="text-kd-ink">{fmt(load.volume, 1)} m³ · {load.panelMm} mm PUF panels</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Walls, roof, floor at {DESIGN_AMBIENT} °C outside</dt>
                <dd className="text-kd-ink">{fmt(load.walls)} W</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Goods pull-down</dt>
                <dd className="text-kd-ink">{fmt(load.product)} W</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>+40% door, lights, fans · +10% margin · {load.runHours} h run</dt>
                <dd className="text-kd-ink">{kw(load.total)} kW</dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col rounded-[18px] bg-kd-ink p-5 text-white md:p-8" aria-live="polite">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="kd-mono text-[11px] text-kd-on-navy-muted">Refrigeration needed</p>
                <p className="kd-display mt-1 text-[clamp(2.5rem,6vw,4rem)] leading-none text-white">
                  {kw(load.total)} <span className="text-[0.45em] text-kd-on-navy-muted">kW</span>
                </p>
              </div>
              <p className="kd-mono text-right text-[11px] leading-relaxed text-kd-on-navy-muted">
                Room {signed(preset.roomC)} °C
                <br />
                Evaporating {signed(te)} °C (TD {AC_TD[coolerDuty]} K)
              </p>
            </div>

            <div className="mt-6 grid flex-1 gap-3 sm:grid-cols-2">
              <a href="#condensing" className="flex flex-col rounded-[14px] bg-white p-4 text-kd-ink transition-shadow hover:shadow-lg">
                <p className="kd-mono text-[11px] text-kd-ink/50">Outside · condensing unit</p>
                <img src={`${COLD_IMG}/cu-single.webp`} alt="Daikin condensing unit" loading="lazy" className="mx-auto my-3 h-24 w-auto object-contain" />
                <p className="font-display text-xl font-extrabold">
                  {cu.qty > 1 && `${cu.qty} × `}
                  {cu.item.model}
                </p>
                <p className="mt-1 text-[13px] text-kd-ink/60">
                  {cu.item.hp} HP {cu.item.compressorType.toLowerCase()} · {kw(cuCap(cu.item) * cu.qty)} kW at {signed(te)} °C
                </p>
              </a>
              <a href="#air-coolers" className="flex flex-col rounded-[14px] bg-white p-4 text-kd-ink transition-shadow hover:shadow-lg">
                <p className="kd-mono text-[11px] text-kd-ink/50">Inside · air cooling unit</p>
                <img src={coolerImage(ac.item.fans)} alt={`Daikin ${ac.item.fans}-fan air cooling unit`} loading="lazy" className="mx-auto my-3 h-24 w-auto object-contain" />
                <p className="font-display text-xl font-extrabold">
                  {ac.qty > 1 && `${ac.qty} × `}
                  {ac.item.model}
                </p>
                <p className="mt-1 text-[13px] text-kd-ink/60">
                  {ac.item.fans} × {ac.item.fanMm} mm fans · {kw(acCap(ac.item) * ac.qty)} kW
                  {ac.item.heaterW ? ` · ${fmt(ac.item.heaterW / 1000, 1)} kW defrost` : ""}
                </p>
              </a>
            </div>

            <p className="mt-4 text-[13px] text-kd-on-navy-muted">
              Compressor draws about {fmt(compressorKw, 1)} kW while running; at {load.runHours} h a day that's roughly {fmt(compressorKw * load.runHours * 0.7)} kWh,
              allowing for the thermostat cycling it off.
            </p>
            <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={cn(kdButton.primary, "mt-5 self-start")}>
              <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Get a quote for this room
            </a>
            <p className="mt-3 text-[12px] text-kd-on-navy-muted">
              Estimate only. The final design checks door traffic, product respiration, lighting and site conditions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Anatomy ─────────────────────────────────────────────────────────────── */

const Anatomy = () => (
  <section className="pb-12 md:pb-24">
    <div className="container mx-auto px-4">
      <BlueprintPanel>
        <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <Eyebrow onDark>How it works</Eyebrow>
            <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.75rem)] text-white">Two boxes and an insulated room.</h2>
            <p className="mt-4 text-kd-on-navy-muted">
              The air cooling unit on the ceiling pulls heat out of the room air. Refrigerant carries it through two copper lines to the
              condensing unit outside, which throws it away into the open air. Insulated panels and a tight door keep it from creeping back.
            </p>
            <ol className="mt-6 space-y-3 text-[15px] text-kd-on-navy">
              {[
                ["01", "Air cooling unit", "DX coil and IP44 fans, GI or SS 304 casing. Defrost heaters on freezer models."],
                ["02", "Copper piping", "Insulated suction line and a liquid line with sight glass and filter drier."],
                ["03", "Condensing unit", "Scroll or reciprocating compressor, receiver, IP54 control panel and phase preventer."],
              ].map(([n, t, d]) => (
                <li key={n} className="flex gap-4">
                  <span className="kd-mono pt-0.5 text-[12px] text-kd-sky">{n}</span>
                  <span>
                    <strong className="font-display text-white">{t}.</strong> <span className="text-kd-on-navy-muted">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <svg viewBox="0 0 640 360" className="h-auto w-full text-white" role="img" aria-label="Cross-section of a cold room: air cooler inside on the ceiling, condensing unit outside on the wall, joined by refrigerant piping">
            <defs>
              <pattern id="panel" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" strokeOpacity="0.18" strokeWidth="3" />
              </pattern>
            </defs>
            <line x1="10" y1="330" x2="630" y2="330" stroke="currentColor" strokeOpacity="0.35" />
            {/* insulated room */}
            <rect x="30" y="60" width="380" height="270" fill="url(#panel)" stroke="currentColor" strokeOpacity="0.6" />
            <rect x="46" y="76" width="348" height="254" className="fill-kd-sky/10" stroke="currentColor" strokeOpacity="0.4" />
            {/* air cooler */}
            <rect x="200" y="78" width="160" height="44" rx="4" className="fill-white/90" />
            {[230, 270, 310].map((cx) => (
              <circle key={cx} cx={cx} cy="100" r="15" className="fill-kd-navy" />
            ))}
            {/* cold air throw */}
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M196 ${108 + i * 14} C 150 ${120 + i * 20}, 110 ${170 + i * 26}, 80 ${220 + i * 30}`} fill="none" className="stroke-kd-sky" strokeWidth="2" strokeDasharray="6 6" />
            ))}
            {/* shelves with goods */}
            {[250, 290].map((y) => (
              <g key={y}>
                <line x1="250" y1={y} x2="380" y2={y} stroke="currentColor" strokeOpacity="0.5" strokeWidth="2" />
                {[262, 292, 322, 352].map((x) => (
                  <rect key={x} x={x} y={y - 22} width="22" height="22" rx="3" className="fill-kd-orange/70" />
                ))}
              </g>
            ))}
            {/* piping */}
            <path d="M360 92 H 470 V 214" fill="none" className="stroke-kd-sky" strokeWidth="4" />
            <path d="M360 110 H 456 V 214" fill="none" className="stroke-kd-orange" strokeWidth="3" />
            {/* condensing unit */}
            <rect x="440" y="214" width="170" height="116" rx="6" className="fill-white/90" />
            <circle cx="500" cy="272" r="38" className="fill-kd-navy" />
            <path d="M524 240 l40 0 M524 256 l40 0 M524 272 l40 0" className="stroke-kd-navy/40" strokeWidth="3" />
            {/* labels */}
            <text x="280" y="66" textAnchor="middle" className="fill-kd-on-navy-muted font-mono text-[11px]">01 AIR COOLING UNIT</text>
            <text x="470" y="84" className="fill-kd-on-navy-muted font-mono text-[11px]">02 SUCTION · LIQUID</text>
            <text x="525" y="350" textAnchor="middle" className="fill-kd-on-navy-muted font-mono text-[11px]">03 CONDENSING UNIT</text>
            <text x="38" y="52" className="fill-kd-on-navy-muted font-mono text-[11px]">PUF PANEL 100–150 MM</text>
            <text x="120" y="300" textAnchor="middle" className="fill-kd-sky font-display text-[28px] font-extrabold">+4 °C</text>
            <text x="560" y="190" textAnchor="middle" className="fill-kd-orange font-display text-[22px] font-extrabold">38 °C</text>
          </svg>
        </div>
      </BlueprintPanel>
    </div>
  </section>
);

/* ── Condensing units ────────────────────────────────────────────────────── */

const DUTIES: Duty[] = ["medium", "low", "high-medium"];
const DUTY_ROOM: Record<Duty, string> = { medium: "Chillers, 0 to 15 °C", low: "Freezers, down to −25 °C", "high-medium": "Potatoes, flowers, 8 to 15 °C" };

const Condensing = () => {
  const [duty, setDuty] = useState<Duty>("medium");
  const tes = CU_TE[duty];
  const [teIdx, setTeIdx] = useState(1);
  const idx = Math.min(teIdx, tes.length - 1);
  const units = CONDENSING_UNITS.filter((u) => u.duty === duty);
  const max = Math.max(...units.map((u) => u.capacityW[idx]));

  return (
    <section id="condensing" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Outside · condensing units"
          title="1.5 to 10 HP, scroll or reciprocating"
          lead="Every unit ships factory-assembled: receiver, HP/LP switches, sight glass, filter drier, IP54 panel and phase preventer. Ratings at 38 °C ambient, R404A."
        />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Temperature range">
            {DUTIES.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  setDuty(d);
                  setTeIdx(1);
                }}
                aria-pressed={duty === d}
                className={cn(
                  "rounded-full border px-4 py-2 text-left transition-colors",
                  duty === d ? "border-kd-ink bg-kd-ink text-white" : "border-kd-ink/15 bg-white text-kd-ink hover:border-kd-ink/40",
                )}
              >
                <span className="block text-[14px] font-semibold">{DUTY_LABEL[d]}</span>
                <span className={cn("block text-[12px]", duty === d ? "text-white/70" : "text-kd-ink/55")}>{DUTY_ROOM[d]}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="kd-mono text-[11px] text-kd-ink/50">Evaporating</span>
            {tes.map((t, i) => (
              <button
                key={t}
                type="button"
                onClick={() => setTeIdx(i)}
                aria-pressed={idx === i}
                className={cn(
                  "rounded-full px-2.5 py-1 font-mono text-[12px] transition-colors",
                  idx === i ? "bg-kd-blue text-white" : "bg-white text-kd-ink hover:bg-kd-ink/5",
                )}
              >
                {signed(t)}°
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-[18px] border border-kd-ink/10 bg-white">
          <div className="grid items-center gap-6 border-b border-kd-ink/10 p-5 md:grid-cols-[180px_1fr] md:p-8">
            <img src={`${COLD_IMG}/cu-single.webp`} alt="Daikin commercial condensing unit" loading="lazy" className="mx-auto h-auto w-[160px]" />
            <ul className="space-y-3">
              {units.map((u) => (
                <li key={u.model} className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-3">
                  <span className="font-display text-lg font-extrabold text-kd-ink">{u.hp} HP</span>
                  <span className="h-3 overflow-hidden rounded-full bg-kd-ink/[0.06]">
                    <span
                      className={cn("block h-full rounded-full transition-[width] duration-300", u.compressorType === "Scroll" ? "bg-kd-blue" : "bg-kd-sky")}
                      style={{ width: `${(u.capacityW[idx] / max) * 100}%` }}
                    />
                  </span>
                  <span className="w-20 text-right font-display font-bold tabular-nums text-kd-ink">{kw(u.capacityW[idx])} kW</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-[14px]">
              <thead>
                <tr className="kd-mono border-b border-kd-ink/10 text-[11px] text-kd-ink/50">
                  {["Model", "Compressor", `kW at ${signed(tes[idx])} °C`, "Power in", "Supply", "H × W × D mm", "kg", "dB(A)"].map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-normal md:px-5">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {units.map((u) => (
                  <tr key={u.model} className="border-b border-kd-ink/[0.06] last:border-0">
                    <th scope="row" className="px-4 py-3 font-semibold text-kd-ink md:px-5">{u.model}</th>
                    <td className="px-4 py-3 text-kd-ink/70 md:px-5">{u.compressorType} · {u.compressor}</td>
                    <td className="px-4 py-3 font-semibold tabular-nums text-kd-ink md:px-5">{kw(u.capacityW[idx])}</td>
                    <td className="px-4 py-3 tabular-nums text-kd-ink/70 md:px-5">{kw(u.powerW[idx])} kW</td>
                    <td className="px-4 py-3 text-kd-ink/70 md:px-5">{u.power.startsWith("230") ? "230 V 1-ph" : "415 V 3-ph"}</td>
                    <td className="px-4 py-3 tabular-nums text-kd-ink/70 md:px-5">{u.dims.join(" × ")}</td>
                    <td className="px-4 py-3 tabular-nums text-kd-ink/70 md:px-5">{u.weightKg}</td>
                    <td className="px-4 py-3 tabular-nums text-kd-ink/70 md:px-5">{u.soundDb}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-kd-ink/55">
          <span><i className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-kd-blue align-middle" />Copeland scroll</span>
          <span><i className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-kd-sky align-middle" />Reciprocating / hermetic</span>
          <span>Low-temperature units add an oil separator and check valve.</span>
        </p>
      </div>
    </section>
  );
};

/* ── Air coolers ─────────────────────────────────────────────────────────── */

const REF_TE: Record<"medium" | "low", number> = { medium: -5, low: -30 };

const AirCoolers = () => {
  const [duty, setDuty] = useState<"medium" | "low">("medium");
  const list = MAIN_COOLERS.filter((c) => c.duty === duty);
  const tes = AC_TE[duty];
  const ref = tes.indexOf(REF_TE[duty]);
  const hm = AIR_COOLERS.filter((c) => c.duty === "high-medium");
  const corr = TD_CORRECTION[duty];

  return (
    <section id="air-coolers" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Inside · air cooling units"
          title="One fan to three, ceiling-hung"
          lead="DX coils with a Schrader valve on the suction line for easy superheat checks, pre-wired IP44 fans, GI or SS 304 casing. Works with R404A, R134a, R507A and R410A."
          aside={
            <div className="flex gap-2" role="group" aria-label="Cooler range">
              {(["medium", "low"] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDuty(d)}
                  aria-pressed={duty === d}
                  className={cn(
                    "rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors",
                    duty === d ? "border-kd-ink bg-kd-ink text-white" : "border-kd-ink/15 text-kd-ink hover:border-kd-ink/40",
                  )}
                >
                  {d === "medium" ? "Chiller rooms" : "Freezer rooms"}
                </button>
              ))}
            </div>
          }
        />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((c) => (
            <li key={c.model} className="flex flex-col rounded-[16px] border border-kd-ink/10 bg-white p-4">
              <div className="flex h-28 items-center justify-center overflow-hidden">
                <img src={coolerImage(c.fans)} alt={`Daikin ${c.model}`} loading="lazy" className="h-full w-auto max-w-full object-contain" />
              </div>
              <p className="kd-mono mt-3 text-[11px] text-kd-ink/50">{c.model}</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-kd-ink">
                {c.capacityKw[ref]} <span className="text-base text-kd-ink/50">kW at {signed(REF_TE[duty])} °C</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <Chip>{c.fans} × {c.fanMm} mm</Chip>
                <Chip>{fmt(c.airflowM3h)} m³/h</Chip>
                <Chip>{c.throwM} m throw</Chip>
                {c.heaterW && <Chip>{fmt(c.heaterW / 1000, 1)} kW defrost</Chip>}
              </div>
              <p className="mt-auto pt-3 text-[12px] text-kd-ink/55">
                {c.dims.join(" × ")} mm · {c.weightKg} kg · {c.power.startsWith("230") ? "230 V" : "415 V 3-ph"}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-[14px] bg-kd-soft p-5">
            <p className="font-display font-bold text-kd-ink">Rated at TD {AC_TD[duty]} K</p>
            <p className="mt-1 text-[14px] text-kd-ink/65">
              Room air minus evaporating temperature. A tighter TD keeps humidity up for produce but needs a bigger coil: at {corr.td[0]} K a
              cooler gives {Math.round(corr.factor[0] * 100)}% of its rating, at {corr.td[corr.td.length - 1]} K it gives{" "}
              {Math.round(corr.factor[corr.factor.length - 1] * 100)}%.
            </p>
          </div>
          <div className="rounded-[14px] bg-kd-soft p-5">
            <p className="font-display font-bold text-kd-ink">Double-circuit and R32 options</p>
            <p className="mt-1 text-[14px] text-kd-ink/65">
              The three 2400 mm coolers also come as double-circuit CRU models with the same capacity. For 8–15 °C rooms there are R32
              high-medium coolers: {hm.map((c) => `${c.model} (${c.capacityKw[2]} kW at 0 °C)`).join(" and ")}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Turnkey scope ───────────────────────────────────────────────────────── */

const SCOPE = [
  { t: "Insulated panel room", d: "PUF sandwich panels for walls, roof and floor, 100 mm for chillers and 150 mm for freezers, with cam-lock joints." },
  { t: "Cold room door", d: "Hinged or sliding, with gaskets, a safety release inside and a heater frame on freezer doors." },
  { t: "Daikin refrigeration", d: "Condensing unit and air cooler matched to the room's heat load and evaporating temperature." },
  { t: "Controls & alarms", d: "Digital temperature controller with defrost timer, high/low alarms and optional data logging for pharma." },
  { t: "Inside fit-out", d: "Strip curtain, LED lights, shelving or racks, and a floor finish rated for the load." },
  { t: "Commissioning & AMC", d: "Pressure test, vacuum, charge, pull-down test and a maintenance plan that keeps it there." },
];

const Scope = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading eyebrow="Turnkey" title="Everything from panels to pull-down" />
      <ol className="grid gap-px overflow-hidden rounded-[18px] border border-kd-ink/10 bg-kd-ink/10 md:grid-cols-2 lg:grid-cols-3">
        {SCOPE.map((s, i) => (
          <li key={s.t} className="bg-white p-5 md:p-7">
            <span className="kd-mono text-[11px] text-kd-blue">{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-2 font-display text-lg font-extrabold text-kd-ink">{s.t}</p>
            <p className="mt-1 text-[14px] text-kd-ink/65">{s.d}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

/* ── Projects, FAQ ───────────────────────────────────────────────────────── */

const Projects = () =>
  COLD_ROOM_PROJECTS.length ? (
    <section className="py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Installed by us"
          title="Cold rooms we've built"
          aside={
            <Link to="/projects" className={kdButton.outline}>
              All projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />
        <div className="grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {COLD_ROOM_PROJECTS.map((p) => (
            <ProjectCard key={p.name} project={p} tone="blue" />
          ))}
        </div>
      </div>
    </section>
  ) : null;

const Faq = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
      <div>
        <Eyebrow>FAQ</Eyebrow>
        <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">Cold room questions, answered</h2>
      </div>
      <div className="border-t-2 border-kd-ink">
        {COLD_ROOM_FAQS.map((f) => (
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

const ColdRoom = () => {
  const jsonLd = useMemo(() => jsonLdString(buildColdRoomJsonLd()), []);
  const url = abs(COLD_ROOM_PATH);
  const [preset, setPreset] = useState(STORAGE_PRESETS.find((p) => p.id === "fruit")!);

  return (
    <>
      <Helmet>
        <title>{COLD_ROOM_META.title}</title>
        <meta name="description" content={COLD_ROOM_META.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={COLD_ROOM_META.title} />
        <meta property="og:description" content={COLD_ROOM_META.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(COLD_ROOM_META.ogImage)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={COLD_ROOM_META.title} />
        <meta name="twitter:description" content={COLD_ROOM_META.description} />
        <script type="application/ld+json">{jsonLd}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero preset={preset} onPick={setPreset} />
          <Designer preset={preset} onPick={setPreset} />
          <Anatomy />
          <Condensing />
          <AirCoolers />
          <Scope />
          <Projects />
          <Faq />
          <YouTubeVideos category="cold-room" title="Cold rooms in action" description="Cold room builds and refrigeration installs by our team." />

          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <Eyebrow onDark>
                    <Snowflake className="h-3.5 w-3.5" aria-hidden="true" /> Planning cold storage?
                  </Eyebrow>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">Get a free heat-load calculation</h2>
                  <p className="mt-3 max-w-xl text-kd-on-navy-muted">
                    Tell us what you store, how much and where. We'll size the room and the Daikin equipment and quote it line by line.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={`tel:${SITE.phoneAlt.tel}`} className={kdButton.primary}>
                    <Phone className="h-4 w-4" aria-hidden="true" /> Book a site visit
                  </a>
                  <a
                    href={whatsappLink("Hi, I'd like a quote for a cold room.")}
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

export default ColdRoom;
