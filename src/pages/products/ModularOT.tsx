import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Minus, Phone, Plus } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import YouTubeVideos from "@/components/YouTubeVideos";
import ProjectCard from "@/components/projects/ProjectCard";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, Chip, DashList, Eyebrow, SectionHeading, StepRow, kdButton, type Tone } from "@/components/kd";
import {
  MODULAR_VS_CIVIL,
  NABH_NOTES,
  NABH_OT,
  OT_FAQS,
  OT_IMG,
  OT_PARTNERS, OT_PARTS,
  OT_STEPS,
  OT_TYPES,
  PART_GROUPS,
  briefLines,
  briefMessage,
  type OtBrief,
  type OtType,
  type PartGroup,
} from "@/data/modular-ot";
import { HOSPITAL_PROJECTS, MODULAR_OT_META, MODULAR_OT_PATH, buildModularOtJsonLd } from "@/seo/modular-ot";
import { AHU_PATH } from "@/seo/ahu";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const fmt = (n: number) => n.toLocaleString("en-IN");
const GROUP_TONE: Record<PartGroup, Tone> = { air: "sky", envelope: "blue", services: "orange" };
const GROUP_FILL: Record<PartGroup, string> = { air: "hsl(var(--kd-sky))", envelope: "hsl(var(--kd-blue))", services: "hsl(var(--kd-orange))" };

/* ── Hero ─────────────────────────────────────────────────────────────────── */

const Hero = () => {
  const hp = HOSPITAL_PROJECTS.reduce((s, p) => s + (p.unit === "TR" ? 0 : p.hp), 0);
  return (
    <section className="relative overflow-hidden border-b border-kd-ink/10 bg-[radial-gradient(110%_90%_at_90%_0%,hsl(var(--kd-sky)/0.14),transparent_60%)]">
      <div className="container mx-auto grid items-center gap-10 px-4 pb-10 pt-8 md:pb-14 md:pt-14 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div>
          <nav aria-label="Breadcrumb" className="kd-mono mb-5 text-[11px] text-kd-ink/50">
            <Link to="/" className="hover:text-kd-ink">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="hover:text-kd-ink">Products</Link>
            <span className="mx-2">/</span>
            <span className="text-kd-sky">Modular OT</span>
          </nav>
          <Eyebrow tone="sky">Modular operation theatres · NABH {NABH_OT.year}</Eyebrow>
          <h1 className="kd-display text-[clamp(2.375rem,5.6vw,4.25rem)]">
            A sealed room,
            <br />
            <span className="text-kd-sky">clean air on the table.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-kd-body md:text-lg">
            A modular OT is a sealed shell of factory-made panels and gasketed doors, with a dedicated AHU and a HEPA laminar plenum over the table. We build the shell with
            our OT partners {OT_PARTNERS.join(" and ")} and the air side ourselves, so the theatre holds its pressure and passes validation.
          </p>
          <dl className="mt-7 grid grid-cols-3 border-y border-kd-ink/10">
            {[
              { v: `${HOSPITAL_PROJECTS.length}`, l: "hospitals & medical colleges on our HVAC" },
              { v: fmt(hp), l: "HP installed at them" },
              { v: `${NABH_OT.totalAch}`, l: "air changes an hour, per NABH" },
            ].map((s) => (
              <div key={s.l} className="py-4 pr-2">
                <dd className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold leading-none tabular-nums text-kd-ink">{s.v}</dd>
                <dt className="mt-1 text-[13px] leading-snug text-kd-body">{s.l}</dt>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#room" className={kdButton.dark}>
              Walk the room <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#plan" className={kdButton.outline}>
              Plan your OT
            </a>
          </div>
        </div>

        <figure className="relative">
          <div className="relative overflow-hidden rounded-[18px] border border-kd-ink/10 bg-kd-soft">
            <img src={`${OT_IMG}/hero-bg.jpg`} alt="A modular operation theatre with stainless steel wall panels, ceiling pendants and an operating table" className="aspect-[4/3] w-full object-cover md:aspect-[16/11]" fetchPriority="high" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-kd-navy/90 via-kd-navy/50 to-transparent p-4 pt-16 md:p-6 md:pt-24">
              <ul className="grid grid-cols-3 gap-2 text-white md:gap-4">
                {[
                  { v: OT_TYPES.A.iso.replace("ISO Class ", "ISO "), l: "Type A at the grille" },
                  { v: `+${NABH_OT.pressurePa} Pa`, l: "over the corridor" },
                  { v: `${NABH_OT.faceFpm[0]}–${NABH_OT.faceFpm[1]}`, l: "FPM downflow" },
                ].map((s) => (
                  <li key={s.l} className="border-l-2 border-kd-sky pl-2.5 md:pl-3">
                    <span className="block font-display text-lg font-extrabold leading-none md:text-2xl">{s.v}</span>
                    <span className="mt-1 block text-[11px] leading-tight text-white/75 md:text-[13px]">{s.l}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <figcaption className="kd-mono mt-2 text-[10px] text-kd-ink/40">Illustrative photo · figures from NABH {NABH_OT.year}</figcaption>
        </figure>
      </div>
    </section>
  );
};

/* ── Walk the room: plan + part detail ────────────────────────────────────── */

const Plan = ({ active, onPick }: { active: string; onPick: (id: string) => void }) => (
  <svg viewBox="-8 -20 136 108" className="w-full" role="img" aria-label="Plan view of a modular operation theatre with its parts numbered">
    <defs>
      <pattern id="ot-flow" width="4" height="6" patternUnits="userSpaceOnUse">
        <path d="M2 0v4m-1.2-1.2L2 4l1.2-1.2" stroke="hsl(var(--kd-sky))" strokeWidth="0.45" fill="none" />
      </pattern>
    </defs>
    {/* duct from AHU to plenum */}
    <path d="M104 0 H70 V31" stroke="hsl(var(--kd-sky))" strokeWidth="1.4" strokeDasharray="2.5 2" fill="none" opacity="0.7" />
    {/* AHU outside the room */}
    <rect x="104" y="-14" width="18" height="28" rx="2" fill="white" stroke="hsl(var(--kd-ink)/0.35)" strokeWidth="0.8" />
    <text x="113" y="20" textAnchor="middle" className="fill-kd-ink/50 font-mono" fontSize="3.4">AHU</text>
    {/* room shell */}
    <rect x="0" y="0" width="100" height="80" rx="1.5" fill="hsl(var(--kd-soft))" stroke="hsl(var(--kd-ink))" strokeWidth="1.6" />
    {/* door gap */}
    <rect x="40" y="78.4" width="20" height="3.2" fill="white" />
    <line x1="40" y1="80" x2="60" y2="80" stroke="hsl(var(--kd-ink)/0.35)" strokeWidth="0.8" strokeDasharray="1.5 1" />
    {/* laminar plenum: table + 1 ft each side */}
    <rect x="31" y="31" width="38" height="22" rx="1" fill="url(#ot-flow)" stroke="hsl(var(--kd-sky))" strokeWidth="0.8" strokeDasharray="2 1.2" />
    <rect x="31" y="31" width="38" height="22" rx="1" fill="hsl(var(--kd-sky)/0.08)" />
    {/* table */}
    <rect x="40" y="38.5" width="20" height="7" rx="1.2" fill="white" stroke="hsl(var(--kd-ink)/0.6)" strokeWidth="0.8" />
    {/* returns in the corners */}
    {[[1.5, 1.5], [93, 1.5], [1.5, 73], [93, 73]].map(([x, y]) => (
      <rect key={`${x}-${y}`} x={x} y={y} width="5.5" height="5.5" fill="hsl(var(--kd-ink)/0.12)" />
    ))}
    {OT_PARTS.map((p, i) => {
      const on = p.id === active;
      return (
        <g key={p.id} role="button" tabIndex={0} aria-label={p.name} aria-pressed={on} className="cursor-pointer outline-none" onClick={() => onPick(p.id)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onPick(p.id)}>
          {on && <circle cx={p.at[0]} cy={p.at[1]} r="6.2" fill={GROUP_FILL[p.group]} opacity="0.22" />}
          <circle cx={p.at[0]} cy={p.at[1]} r="4" fill={on ? GROUP_FILL[p.group] : "white"} stroke={GROUP_FILL[p.group]} strokeWidth="1" />
          <text x={p.at[0]} y={p.at[1] + 1.35} textAnchor="middle" fontSize="3.8" fontWeight="700" fill={on ? "white" : "hsl(var(--kd-ink))"} className="pointer-events-none select-none font-mono">
            {i + 1}
          </text>
        </g>
      );
    })}
  </svg>
);

const Room = () => {
  const [active, setActive] = useState(OT_PARTS[0].id);
  const idx = OT_PARTS.findIndex((p) => p.id === active);
  const part = OT_PARTS[idx];
  const tone = GROUP_TONE[part.group];

  return (
    <section id="room" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Walk the room"
          title="Twelve parts, one sealed theatre"
          lead="Tap a number on the plan. Each part either keeps the air clean, keeps the room sealed, or serves the team at the table."
        />
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
          <div>
            <div className="rounded-[18px] border border-border bg-white p-3 md:p-6">
              <Plan active={active} onPick={setActive} />
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 border-t border-border pt-3 text-[12px] text-kd-body">
                {(Object.keys(PART_GROUPS) as PartGroup[]).map((g) => (
                  <span key={g} className="inline-flex items-center gap-1.5">
                    <i className="h-2.5 w-2.5 rounded-full" style={{ background: GROUP_FILL[g] }} /> {PART_GROUPS[g].label}
                  </span>
                ))}
                <span className="inline-flex items-center gap-1.5">
                  <i className="h-2.5 w-3.5 border border-dashed border-kd-sky bg-kd-sky/10" /> Laminar zone, table + 1 ft
                </span>
              </div>
            </div>
            <div className="mt-4 hidden gap-3 sm:grid sm:grid-cols-3">
              {(Object.keys(PART_GROUPS) as PartGroup[]).map((g) => (
                <div key={g}>
                  <p className="kd-mono mb-1.5 text-[10px] text-kd-ink/50">{PART_GROUPS[g].label}</p>
                  <ul className="grid gap-1">
                    {OT_PARTS.map((p, i) =>
                      p.group !== g ? null : (
                        <li key={p.id}>
                          <button
                            type="button"
                            onClick={() => setActive(p.id)}
                            className={cn(
                              "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[13.5px] transition-colors",
                              p.id === active ? "bg-kd-navy text-white" : "text-kd-ink hover:bg-kd-soft",
                            )}
                          >
                            <span className="w-4 font-mono text-[11px] opacity-60">{i + 1}</span>
                            {p.name}
                          </button>
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <article className="flex flex-col overflow-hidden rounded-[18px] border border-border bg-card shadow-[var(--shadow-card)] lg:sticky lg:top-24 lg:self-start" aria-live="polite">
            <div className="relative bg-kd-soft">
              <img key={part.image} src={part.image} alt={part.name} className="aspect-[16/10] w-full object-cover" loading="lazy" />
              <span className="kd-mono absolute bottom-2 right-2 rounded bg-black/45 px-1.5 py-0.5 text-[9px] text-white/85">Illustrative</span>
            </div>
            <div className="p-5 md:p-7">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm text-kd-ink/40">{String(idx + 1).padStart(2, "0")}</span>
                <Chip className={cn(tone === "sky" && "bg-kd-sky/10 text-kd-sky", tone === "blue" && "bg-kd-blue/10 text-kd-blue", tone === "orange" && "bg-kd-orange/10 text-kd-orange")}>
                  {PART_GROUPS[part.group].label}
                </Chip>
              </div>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-kd-ink">{part.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-kd-body">{part.text}</p>
              {part.nabh && (
                <div className="mt-4 rounded-[10px] border-l-[3px] border-kd-sky bg-kd-sky/5 px-4 py-3">
                  <p className="kd-mono text-[10px] text-kd-sky">NABH {NABH_OT.year}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-kd-ink">{part.nabh}</p>
                </div>
              )}
              <p className="kd-mono mt-5 text-[10px] text-kd-ink/50">Ask your vendor for</p>
              <DashList items={part.ask} className="mt-2 text-[14.5px]" />
              {part.group === "air" && (
                <Link to={`${AHU_PATH}#laminar`} className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-kd-sky hover:underline">
                  Size the plenum and airflow <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
              <div className="mt-6 flex gap-2 border-t border-border pt-4">
                <button type="button" onClick={() => setActive(OT_PARTS[(idx + OT_PARTS.length - 1) % OT_PARTS.length].id)} className={cn(kdButton.outline, "px-3 py-2 text-[13px]")}>
                  ← Previous
                </button>
                <button type="button" onClick={() => setActive(OT_PARTS[(idx + 1) % OT_PARTS.length].id)} className={cn(kdButton.outline, "px-3 py-2 text-[13px]")}>
                  Next →
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

/* ── Planner: NABH brief for the OTs you describe ─────────────────────────── */

const Seg = <T extends string | boolean>({ value, options, onChange, label }: { value: T; options: { v: T; l: string }[]; onChange: (v: T) => void; label: string }) => (
  <div>
    <p className="kd-mono mb-1.5 text-[10px] text-kd-eyebrow-dark">{label}</p>
    <div className="grid grid-flow-col auto-cols-fr gap-1 rounded-[10px] bg-white/5 p-1" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          key={String(o.v)}
          type="button"
          role="radio"
          aria-checked={value === o.v}
          onClick={() => onChange(o.v)}
          className={cn("rounded-[7px] px-3 py-2 text-[13.5px] font-semibold transition-colors", value === o.v ? "bg-white text-kd-ink" : "text-kd-on-navy hover:bg-white/10")}
        >
          {o.l}
        </button>
      ))}
    </div>
  </div>
);

const Planner = () => {
  const [b, setB] = useState<OtBrief>({ type: "A", jointReplacement: false, count: 1, retrofit: false, small: false, tightSpace: false });
  const set = <K extends keyof OtBrief>(k: K) => (v: OtBrief[K]) => setB((x) => ({ ...x, [k]: v }));
  const lines = briefLines(b);
  const t = OT_TYPES[b.type];

  return (
    <section id="plan" className="scroll-mt-20 py-12 md:py-20">
      <div className="container mx-auto px-4">
        <BlueprintPanel>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div>
              <Eyebrow onDark>Plan your OT</Eyebrow>
              <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.75rem)] text-white">What NABH {NABH_OT.year} asks of your theatres</h2>
              <p className="mt-3 text-kd-on-navy-muted">Describe the OTs. The brief on the right follows the guideline line by line.</p>

              <div className="mt-6 grid gap-4">
                <Seg<OtType>
                  label="OT type"
                  value={b.type}
                  onChange={set("type")}
                  options={(Object.keys(OT_TYPES) as OtType[]).map((k) => ({ v: k, l: OT_TYPES[k].label }))}
                />
                <p className="-mt-2 text-[13px] text-kd-on-navy-muted">{t.covers}.</p>
                {b.type === "A" && (
                  <Seg<boolean> label="Joint replacement" value={b.jointReplacement} onChange={set("jointReplacement")} options={[{ v: false, l: "No" }, { v: true, l: "Yes" }]} />
                )}
                <div>
                  <p className="kd-mono mb-1.5 text-[10px] text-kd-eyebrow-dark">Number of OTs</p>
                  <div className="flex items-center justify-between rounded-[10px] bg-white/5 p-1">
                    <button type="button" onClick={() => set("count")(Math.max(1, b.count - 1))} className="grid h-9 w-10 place-items-center rounded-[7px] text-white hover:bg-white/10" aria-label="Fewer OTs">
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="font-display text-xl font-extrabold tabular-nums text-white">{b.count}</span>
                    <button type="button" onClick={() => set("count")(Math.min(8, b.count + 1))} className="grid h-9 w-10 place-items-center rounded-[7px] text-white hover:bg-white/10" aria-label="More OTs">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <Seg<boolean>
                  label="Building"
                  value={b.retrofit}
                  onChange={set("retrofit")}
                  options={[
                    { v: false, l: "New" },
                    { v: true, l: `Existing, pre-${2015}` },
                  ]}
                />
                {b.retrofit && <Seg<boolean> label="Room for an AHU" value={b.tightSpace} onChange={set("tightSpace")} options={[{ v: false, l: "Enough" }, { v: true, l: "Tight" }]} />}
                <Seg<boolean>
                  label="Hospital"
                  value={b.small}
                  onChange={set("small")}
                  options={[
                    { v: false, l: "Multi-speciality" },
                    { v: true, l: "Eye / small HCO" },
                  ]}
                />
              </div>
            </div>

            <div className="rounded-[14px] bg-white p-5 text-kd-ink md:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-kd-ink pb-3">
                <h3 className="font-display text-xl font-extrabold">
                  {b.count} × {t.label} OT{b.count > 1 ? "s" : ""}
                </h3>
                <span className="kd-mono text-[10px] text-kd-ink/50">NABH {NABH_OT.year} brief</span>
              </div>
              <dl className="divide-y divide-border">
                {lines.map((l) => (
                  <div key={l.label} className="grid gap-0.5 py-3 sm:grid-cols-[130px_1fr] sm:gap-4">
                    <dt className="kd-mono pt-0.5 text-[10px] text-kd-ink/50">{l.label}</dt>
                    <dd>
                      <span className="font-semibold">{l.value}</span>
                      {l.note && <span className="mt-0.5 block text-[13px] leading-snug text-kd-body">{l.note}</span>}
                    </dd>
                  </div>
                ))}
                <div className="grid gap-0.5 py-3 sm:grid-cols-[130px_1fr] sm:gap-4">
                  <dt className="kd-mono pt-0.5 text-[10px] text-kd-red">Never</dt>
                  <dd className="text-[13px] leading-snug text-kd-body">
                    <span className="font-semibold text-kd-ink">Split or window ACs.</span> They only recirculate room air and can't be sealed.
                  </dd>
                </div>
              </dl>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={whatsappLink(briefMessage(b))} target="_blank" rel="noopener noreferrer" className={kdButton.primary}>
                  <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Send this brief
                </a>
                <Link to={`${AHU_PATH}#laminar`} className={kdButton.outline}>
                  Size the plenum
                </Link>
              </div>
            </div>
          </div>
        </BlueprintPanel>
      </div>
    </section>
  );
};

/* ── Modular or civil ─────────────────────────────────────────────────────── */

const Compare = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Modular or conventional"
        title="Same air rules, different walls"
        aside={
          <blockquote className="border-l-[3px] border-kd-sky pl-4 text-[15px] leading-relaxed text-kd-body">
            “{NABH_NOTES.modularOptional}”
            <footer className="kd-mono mt-2 text-[10px] text-kd-ink/50">NABH, {NABH_OT.year}</footer>
          </blockquote>
        }
      />
      <div className="overflow-x-auto rounded-[14px] border border-border bg-white">
        <table className="w-full min-w-[560px] text-left text-[14.5px]">
          <thead>
            <tr className="border-b-2 border-kd-ink">
              <th className="w-[22%] p-4" />
              <th className="p-4 font-display text-lg font-extrabold text-kd-sky">Modular</th>
              <th className="p-4 font-display text-lg font-extrabold text-kd-ink/60">Conventional</th>
            </tr>
          </thead>
          <tbody>
            {MODULAR_VS_CIVIL.map((r) => (
              <tr key={r.aspect} className="border-b border-border last:border-0">
                <th className="kd-mono p-4 align-top text-[11px] text-kd-ink/60">{r.aspect}</th>
                <td className="p-4 align-top text-kd-ink">{r.modular}</td>
                <td className="p-4 align-top text-kd-body">{r.civil}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 max-w-3xl text-[14px] text-kd-body">
        Either way the theatre has to hold {NABH_OT.totalAch} air changes, +{NABH_OT.pressurePa} Pa and its ISO class. A sealed modular shell makes the pressure easier to hold; it doesn't
        replace the AHU and the plenum.
      </p>
    </div>
  </section>
);

/* ── Process ──────────────────────────────────────────────────────────────── */

const STEP_TONES: Tone[] = ["blue", "sky", "orange", "green", "sky", "blue"];

const Process = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading eyebrow="How a project runs" title="From survey to six-monthly validation" />
      <div className="border-t-2 border-kd-ink">
        {OT_STEPS.map((s, i) => (
          <StepRow key={s.title} number={String(i + 1).padStart(2, "0")} tone={STEP_TONES[i]} title={s.title} tags={s.tags}>
            {s.text}
          </StepRow>
        ))}
      </div>
    </div>
  </section>
);

/* ── Hospitals ────────────────────────────────────────────────────────────── */

const Hospitals = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Installed by us"
        title="Hospitals on our HVAC"
        lead="Chillers, AHUs, fresh air and VRV we've installed at hospitals and medical colleges across West UP and Uttarakhand."
        aside={
          <Link to="/projects" className={kdButton.outline}>
            All projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      <div className="grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {HOSPITAL_PROJECTS.filter((p) => p.image)
          .slice(0, 6)
          .map((p) => (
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
        <Eyebrow tone="sky">FAQ</Eyebrow>
        <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">Modular OTs, answered</h2>
        <Link to="/blogs/modular-operation-theatre-india-hospitals" className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-kd-sky hover:underline">
          Read: modular OTs in Indian hospitals <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="border-t-2 border-kd-ink">
        {OT_FAQS.map((f) => (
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

const ModularOT = () => {
  const jsonLd = useMemo(() => jsonLdString(buildModularOtJsonLd()), []);
  const url = abs(MODULAR_OT_PATH);

  return (
    <>
      <Helmet>
        <title>{MODULAR_OT_META.title}</title>
        <meta name="description" content={MODULAR_OT_META.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={MODULAR_OT_META.title} />
        <meta property="og:description" content={MODULAR_OT_META.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(MODULAR_OT_META.ogImage)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={MODULAR_OT_META.title} />
        <meta name="twitter:description" content={MODULAR_OT_META.description} />
        <script type="application/ld+json">{jsonLd}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Room />
          <Planner />
          <Compare />
          <Process />
          <Hospitals />
          <Faq />
          <YouTubeVideos category="ahu-system" title="OTs and AHUs in action" description="Installations and explainers from our team." />

          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <Eyebrow onDark>Building or upgrading an OT?</Eyebrow>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">Get a site survey and an NABH design</h2>
                  <ul className="mt-4 grid gap-1.5 text-kd-on-navy-muted sm:grid-cols-2">
                    {["Shell, doors and services", "Dedicated AHU and HEPA plenum", "Pressure cascade to the corridor", "Validation and AMC"].map((x) => (
                      <li key={x} className="flex items-center gap-2">
                        <Check className="h-4 w-4 flex-none text-kd-sky" aria-hidden="true" /> {x}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={`tel:${SITE.phoneAlt.tel}`} className={kdButton.primary}>
                    <Phone className="h-4 w-4" aria-hidden="true" /> Book a site visit
                  </a>
                  <a href={whatsappLink("Hi, I'd like a quote for a modular OT.")} target="_blank" rel="noopener noreferrer" className={kdButton.ghost}>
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

export default ModularOT;
