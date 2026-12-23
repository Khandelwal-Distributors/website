import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Phone, Plus, Search } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, ChipList, DashList, Eyebrow, SectionHeading, kdButton } from "@/components/kd";
import {
  ACCESSORIES,
  FLOW_STEPS,
  HEAD_STEPS,
  HVAC_GROUPS,
  LEO_FACTS,
  PUMPS,
  PUMP_FAQS,
  PUMP_IMG,
  SECTIONS,
  findPumps,
  pumpById,
  type Pump,
  type Section,
} from "@/data/pumps";
import { PUMPS_META, PUMPS_PATH, buildPumpsJsonLd } from "@/seo/pumps";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const fmt = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 1 });
const quoteLink = (what: string) => whatsappLink(`Hi, I'd like a price for the LEO ${what}.`);
const img = (name: string) => `${PUMP_IMG}/${name}.jpg`;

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

/* ── Hero: the pump finder ───────────────────────────────────────────────── */

const StepSlider = ({ label, unit, steps, index, onChange }: { label: string; unit: string; steps: number[]; index: number; onChange: (i: number) => void }) => (
  <label className="block">
    <span className="flex items-baseline justify-between">
      <span className="kd-mono text-[11px] text-kd-on-navy-muted">{label}</span>
      <span className="font-display text-lg font-extrabold tabular-nums text-white">
        {fmt(steps[index])} {unit}
      </span>
    </span>
    <input type="range" min={0} max={steps.length - 1} step={1} value={index} onChange={(e) => onChange(Number(e.target.value))} className="mt-1 w-full accent-[hsl(var(--kd-sky))]" />
  </label>
);

const Hero = ({ fi, hi, setFi, setHi }: { fi: number; hi: number; setFi: (n: number) => void; setHi: (n: number) => void }) => {
  const flow = FLOW_STEPS[fi];
  const head = HEAD_STEPS[hi];
  const found = useMemo(() => findPumps(flow, head), [flow, head]);
  const shown = found.slice(0, 5);
  return (
    <section className="relative overflow-hidden border-b border-kd-ink/10 bg-[radial-gradient(110%_90%_at_90%_0%,hsl(var(--kd-sky)/0.14),transparent_60%)]">
      <div className="container mx-auto grid items-center gap-10 px-4 pb-10 pt-8 md:pb-14 md:pt-14 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div>
          <nav aria-label="Breadcrumb" className="kd-mono mb-5 text-[11px] text-kd-ink/50">
            <Link to="/" className="hover:text-kd-ink">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="hover:text-kd-ink">Products</Link>
            <span className="mx-2">/</span>
            <span className="text-kd-blue">Pumps</span>
          </nav>
          <Eyebrow tone="blue">Authorised LEO dealer · Bareilly</Eyebrow>
          <h1 className="kd-display text-[clamp(2.375rem,5.6vw,4.25rem)]">
            From a 0.37 kW home pump
            <br />
            <span className="text-kd-blue">to 30 m³/s.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-kd-body md:text-lg">
            We are an authorised LEO dealer. Its {PUMPS.length}-model range covers the tank on your roof, the chilled-water loop in your plant room, the borehole in your field and the sump under your basement. Tell us the flow and head, and see which models reach it.
          </p>
          <dl className="mt-7 grid grid-cols-2 gap-x-6 border-y border-kd-ink/10 sm:grid-cols-[auto_auto_auto_auto] sm:justify-between">
            {[
              { v: `${PUMPS.length}`, l: "models in the range" },
              { v: LEO_FACTS.perYear, l: "LEO pumps built a year" },
              { v: LEO_FACTS.countries, l: "countries and regions" },
              { v: `${LEO_FACTS.founded}`, l: "LEO founded" },
            ].map((x) => (
              <div key={x.l} className="py-4 pr-2">
                <dd className="font-display text-[clamp(1.375rem,3.2vw,2rem)] font-extrabold leading-none tabular-nums text-kd-ink">{x.v}</dd>
                <dt className="mt-1 text-[13px] text-kd-body">{x.l}</dt>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#hvac" className={kdButton.dark}>
              Pumps for air conditioning <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#catalogue" className={kdButton.outline}>
              Full range
            </a>
          </div>
        </div>

        <BlueprintPanel className="p-4 sm:p-6 md:p-7">
          <div className="flex items-center justify-between gap-3">
            <span className="kd-mono text-[11px] text-kd-eyebrow-dark">Pump finder</span>
            <span className="kd-mono text-[11px] text-kd-on-navy-muted">drag the sliders</span>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <StepSlider label="Flow you need" unit="m³/h" steps={FLOW_STEPS} index={fi} onChange={setFi} />
            <StepSlider label="Head you need" unit="m" steps={HEAD_STEPS} index={hi} onChange={setHi} />
          </div>
          <p className="mt-2 text-[12px] text-kd-on-navy-muted">Chilled water at a 5 °C rise needs about 0.6 m³/h per ton of refrigeration.</p>
          <div className="mt-4 overflow-hidden rounded-[12px] bg-white/5">
            {shown.length === 0 ? (
              <p className="p-4 text-[14px] text-kd-on-navy">No single LEO model reaches {fmt(flow)} m³/h at {head} m. Two pumps in parallel or in series might: ask us.</p>
            ) : (
              <ul>
                {shown.map((p) => (
                  <li key={p.id} className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5 last:border-0">
                    <span className="min-w-0">
                      <span className="block truncate text-[14px] font-bold text-white">{p.name}</span>
                      <span className="block truncate text-[12px] text-kd-on-navy-muted">{p.type}</span>
                    </span>
                    <span className="whitespace-nowrap text-right font-mono text-[11px] text-kd-on-navy-muted">
                      up to {fmt(p.flow!)} m³/h
                      <br />
                      up to {p.head} m
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <p className="mt-3 text-[12px] text-kd-on-navy-muted">
            {found.length > 0 && `${found.length} of ${PUMPS.length} models can reach both figures. `}
            Catalogue maxima are never reached together: we confirm the duty point from the pump curve.
          </p>
        </BlueprintPanel>
      </div>
    </section>
  );
};

/* ── HVAC and building services ──────────────────────────────────────────── */

const HvacCard = ({ p }: { p: Pump }) => (
  <article className="flex flex-col overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
    <div className="h-40 overflow-hidden bg-white p-4">
      {p.img && <img src={img(p.img)} alt={`LEO ${p.name} ${p.type}`} loading="lazy" className="h-full w-full object-contain" />}
    </div>
    <div className="flex flex-1 flex-col border-t border-kd-ink/10 p-5">
      <p className="kd-mono text-[11px] text-kd-blue">{p.type}</p>
      <h3 className="mt-1 font-display text-lg font-extrabold text-kd-ink">{p.name}</h3>
      <dl className="mt-3 grid grid-cols-2 gap-2 border-y border-kd-ink/10 py-3">
        <div>
          <dt className="kd-mono text-[10px] text-kd-ink/45">Max flow</dt>
          <dd className="text-[13px] font-semibold tabular-nums text-kd-ink">{p.flow ? `${fmt(p.flow)} m³/h` : "–"}</dd>
        </div>
        <div>
          <dt className="kd-mono text-[10px] text-kd-ink/45">Max head</dt>
          <dd className="text-[13px] font-semibold tabular-nums text-kd-ink">{p.head ? `${p.head} m` : "–"}</dd>
        </div>
      </dl>
      <DashList items={p.uses.slice(0, 2)} className="mt-3 text-[14px]" />
      <div className="mt-auto flex items-end justify-between gap-3 pt-4">
        <span className="kd-mono text-[10px] text-kd-ink/45">{[p.size, p.power].filter(Boolean).join(" · ")}</span>
        <a href={quoteLink(`${p.name} ${p.type}`)} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-[13px] font-semibold text-kd-blue hover:underline">
          Get a price →
        </a>
      </div>
    </div>
  </article>
);

const Hvac = () => (
  <section id="hvac" className="scroll-mt-20 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Air conditioning and building services"
        title="The pumps behind the plant room"
        lead="We install chillers, VRV and AHUs; these are the LEO pumps the catalogue itself points at air-conditioning, cooling-water, heating and fire-water duty."
      />
      <div className="grid gap-12">
        {HVAC_GROUPS.map((g) => (
          <div key={g.id}>
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b-2 border-kd-ink pb-3">
              <h3 className="font-display text-xl font-extrabold text-kd-ink md:text-2xl">{g.title}</h3>
              <p className="max-w-xl text-[14px] text-kd-body">{g.lead}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-5">
              {g.ids.map((id) => {
                const p = pumpById(id);
                return p ? <HvacCard key={id} p={p} /> : null;
              })}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 max-w-3xl text-[13px] text-kd-body">
        Choosing for a chiller or cooling tower? Send us the loop's flow and head, or the chiller's data sheet, and we match the pump to the duty point.
      </p>
    </div>
  </section>
);

/* ── Catalogue ───────────────────────────────────────────────────────────── */

const PAGE = 12;

const Row = ({ p }: { p: Pump }) => (
  <div className="grid grid-cols-[64px_1fr_auto] items-center gap-x-4 gap-y-2 border-b border-kd-ink/10 px-4 py-4 last:border-0 md:grid-cols-[72px_2.2fr_0.9fr_0.8fr_1.4fr_auto] md:px-6">
    <div className="grid h-14 w-16 place-items-center overflow-hidden rounded-[8px] bg-white md:h-16 md:w-[72px]">
      {p.img && <img src={img(p.img)} alt="" loading="lazy" className="h-full w-full object-contain" />}
    </div>
    <div className="min-w-0">
      <p className="font-display text-[15px] font-extrabold text-kd-ink">{p.name}</p>
      <p className="text-[13px] text-kd-body">{p.type}</p>
      <p className="kd-mono mt-0.5 text-[10px] text-kd-ink/45">
        {p.kind} · catalogue p. {String(p.page).padStart(2, "0")}
      </p>
    </div>
    <div className="col-span-3 grid grid-cols-3 gap-3 md:col-span-3 md:grid-cols-[0.9fr_0.8fr_1.4fr] md:gap-4 md:[grid-column:3/6]">
      <p className="text-[13px] font-semibold tabular-nums text-kd-ink">
        <span className="kd-mono block text-[10px] font-normal text-kd-ink/45 md:hidden">Max flow</span>
        {p.flow !== undefined ? `${fmt(p.flow)} m³/h` : "–"}
      </p>
      <p className="text-[13px] font-semibold tabular-nums text-kd-ink">
        <span className="kd-mono block text-[10px] font-normal text-kd-ink/45 md:hidden">Max head</span>
        {p.head !== undefined ? `${p.head} m` : "–"}
      </p>
      <p className="text-[13px] text-kd-body">
        <span className="kd-mono block text-[10px] text-kd-ink/45 md:hidden">Power</span>
        {p.power ?? "–"}
        {p.size && <span className="block text-[12px] text-kd-ink/55">{p.size}</span>}
      </p>
    </div>
    <a href={quoteLink(`${p.name} ${p.type}`)} target="_blank" rel="noopener noreferrer" className="hidden whitespace-nowrap text-[13px] font-semibold text-kd-blue hover:underline md:block md:[grid-column:6]">
      Get a price →
    </a>
  </div>
);

const Catalogue = () => {
  const [section, setSection] = useState<Section>("commercial");
  const [kind, setKind] = useState<string>("all");
  const [q, setQ] = useState("");
  const [all, setAll] = useState(false);
  const inSection = PUMPS.filter((p) => p.section === section);
  const kinds = [...new Set(inSection.map((p) => p.kind))];
  const needle = q.trim().toLowerCase();
  const rows = inSection.filter(
    (p) =>
      (kind === "all" || p.kind === kind) &&
      (!needle || `${p.name} ${p.type} ${p.kind} ${p.uses.join(" ")}`.toLowerCase().includes(needle)),
  );
  const visible = all || needle ? rows : rows.slice(0, PAGE);
  const s = SECTIONS.find((x) => x.id === section)!;
  return (
    <section id="catalogue" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow={`Full range · ${PUMPS.length} models`}
          title="Every LEO pump, with its figures"
          lead="Maximum flow and head across each family's sizes, as LEO prints them. The catalogue has no prices, so tap any model and we quote."
        />
        <div role="tablist" aria-label="Range" className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">
          {SECTIONS.map((x) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={section === x.id}
              onClick={() => {
                setSection(x.id);
                setKind("all");
                setAll(false);
              }}
              className={cn(
                "flex-none rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors",
                section === x.id ? "border-kd-ink bg-kd-ink text-white" : "border-kd-ink/15 bg-white text-kd-ink hover:border-kd-ink/40",
              )}
            >
              {x.label} <span className="ml-1 text-[12px] opacity-60">{PUMPS.filter((p) => p.section === x.id).length}</span>
            </button>
          ))}
        </div>
        <p className="mb-5 max-w-2xl text-[15px] text-kd-body">{s.blurb}</p>
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <Toggle on={kind === "all"} onChange={() => setKind("all")} label="All" />
          {kinds.map((k) => (
            <Toggle key={k} on={kind === k} onChange={() => setKind(k)} label={k} />
          ))}
          <label className="ml-auto flex w-full items-center gap-2 rounded-full border border-kd-ink/15 bg-white px-3 py-1.5 sm:w-64">
            <Search className="h-4 w-4 text-kd-ink/40" aria-hidden="true" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search model or use"
              aria-label="Search pumps"
              className="w-full bg-transparent text-[14px] text-kd-ink outline-none placeholder:text-kd-ink/40"
            />
          </label>
        </div>
        <div className="overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
          <div className="hidden grid-cols-[72px_2.2fr_0.9fr_0.8fr_1.4fr_auto] gap-x-4 border-b border-kd-ink/10 px-6 py-3 md:grid">
            {["", "Model", "Max flow", "Max head", "Power", ""].map((h, i) => (
              <span key={i} className="kd-mono text-[10px] text-kd-ink/45">
                {h}
              </span>
            ))}
          </div>
          {visible.length === 0 && <p className="p-6 text-[15px] text-kd-body">No model matches. Clear the search, or ask us: the catalogue is longer than this page.</p>}
          {visible.map((p) => (
            <Row key={p.id} p={p} />
          ))}
        </div>
        {!all && !needle && rows.length > PAGE && (
          <button type="button" onClick={() => setAll(true)} className={cn(kdButton.outline, "mt-4")}>
            Show all {rows.length} models
          </button>
        )}
        <p className="mt-3 text-[12px] text-kd-body">
          Source: LEO Group general catalogue 2026 (V1.0). Litres per minute converted to m³/h. Specifications may change without notice; LEO reserves the right to modify its products.
        </p>
      </div>
    </section>
  );
};

/* ── Accessories ─────────────────────────────────────────────────────────── */

const Accessories = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Accessories"
        title="Tanks, switches and fittings"
        lead="What a booster or garden set needs around the pump. Controllers, switches, valves and hoses from LEO's accessory range."
      />
      <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {ACCESSORIES.map((a) => (
          <article key={a.name} className="grid grid-cols-[120px_1fr] overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white">
            <div className="grid place-items-center border-r border-kd-ink/10 bg-white p-3">
              <img src={img(a.img)} alt={`LEO ${a.name}`} loading="lazy" className="max-h-28 w-full object-contain" />
            </div>
            <div className="flex flex-col p-4">
              <h3 className="font-display text-[16px] font-extrabold text-kd-ink">{a.name}</h3>
              <DashList items={a.specs} className="mt-2 text-[13px]" />
              <a href={quoteLink(a.name.toLowerCase())} target="_blank" rel="noopener noreferrer" className="mt-auto pt-3 text-[13px] font-semibold text-kd-blue hover:underline">
                Get a price →
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* ── About LEO ───────────────────────────────────────────────────────────── */

const About = () => (
  <section className="bg-kd-navy py-12 text-kd-on-navy md:py-24">
    <div className="container mx-auto grid gap-8 px-4 lg:grid-cols-[1fr_1fr] lg:gap-14">
      <div>
        <SectionHeading
          onDark
          eyebrow="The maker"
          title="LEO Group Pump"
          lead={`Founded in ${LEO_FACTS.founded} in Wenling, Zhejiang, and listed on the Shenzhen Stock Exchange since 2007. Its catalogue says LEO pumps reach ${LEO_FACTS.countries} countries and regions.`}
        />
        <ChipList items={LEO_FACTS.standards} onDark />
        <p className="mt-3 text-[12px] text-kd-on-navy-muted">Management-system standards and product approvals as listed in LEO's catalogue. Which approval applies to which model is on the model's own documents.</p>
      </div>
      <dl className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-[16px] bg-white/10">
        {[
          { v: LEO_FACTS.perYear, l: "pumps produced yearly" },
          { v: `${LEO_FACTS.bases}`, l: "production bases" },
          { v: "8", l: "overseas subsidiaries" },
          { v: LEO_FACTS.baseArea, l: "production base area" },
        ].map((x) => (
          <div key={x.l} className="bg-kd-navy p-5">
            <dd className="font-display text-[clamp(1.375rem,3vw,2rem)] font-extrabold tabular-nums text-white">{x.v}</dd>
            <dt className="mt-1 text-[13px] text-kd-on-navy-muted">{x.l}</dt>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

/* ── FAQ ─────────────────────────────────────────────────────────────────── */

const Faq = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
      <div>
        <Eyebrow tone="blue">FAQ</Eyebrow>
        <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">Pump questions, answered</h2>
        <Link to="/blogs/how-to-choose-water-pump-leo" className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-kd-blue hover:underline">
          Read: how to choose a pump <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="border-t-2 border-kd-ink">
        {PUMP_FAQS.map((f) => (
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

const Pumps = () => {
  const jsonLd = useMemo(() => jsonLdString(buildPumpsJsonLd()), []);
  const url = abs(PUMPS_PATH);
  const [fi, setFi] = useState(FLOW_STEPS.indexOf(30));
  const [hi, setHi] = useState(HEAD_STEPS.indexOf(30));

  return (
    <>
      <Helmet>
        <title>{PUMPS_META.title}</title>
        <meta name="description" content={PUMPS_META.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={PUMPS_META.title} />
        <meta property="og:description" content={PUMPS_META.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(PUMPS_META.ogImage)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PUMPS_META.title} />
        <meta name="twitter:description" content={PUMPS_META.description} />
        <script type="application/ld+json">{jsonLd}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero fi={fi} hi={hi} setFi={setFi} setHi={setHi} />
          <Hvac />
          <Catalogue />
          <Accessories />
          <About />
          <Faq />

          <section className="pb-12 md:pb-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <Eyebrow onDark>Need a pump sized?</Eyebrow>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">Send us the flow, the head and the liquid</h2>
                  <p className="mt-3 max-w-xl text-kd-on-navy-muted">
                    A model code from this page, a photo of the old pump's nameplate, or a chiller data sheet is enough. We reply with the right model and our price.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={quoteLink("pump I need")} target="_blank" rel="noopener noreferrer" className={kdButton.primary}>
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

export default Pumps;
