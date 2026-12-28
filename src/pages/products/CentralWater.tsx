import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, Phone, Plus } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/projects/ProjectCard";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, SectionHeading, kdButton } from "@/components/kd";
import { PUMP_IMG } from "@/data/pumps";
import { BIRLA_CHILLERS, CHILL_MARGIN, CPX, MILK_COOLERS, PLANT_PUMPS, RO_PLANTS, STP, WATER_FAQS, WATER_IMG, sizeWater } from "@/data/water-plant";
import { Price } from "@/components/range";
import { WATER_META, WATER_PATH, WATER_PROJECTS, buildWaterJsonLd } from "@/seo/water-plant";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const fmt = (n: number, digits = 0) => n.toLocaleString("en-IN", { maximumFractionDigits: digits });

/* ── Hero ─────────────────────────────────────────────────────────────────── */

const Hero = () => (
  <section className="overflow-hidden border-b border-kd-ink/10 bg-gradient-to-b from-kd-sky/15 to-white">
    <div className="container mx-auto px-4 pt-8 md:pt-14">
      <nav aria-label="Breadcrumb" className="kd-mono mb-6 text-[11px] text-kd-ink/55">
        <Link to="/" className="hover:text-kd-ink">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/products" className="hover:text-kd-ink">Products</Link>
        <span className="mx-2">/</span>
        <span className="text-kd-blue">Central Cold Water & RO</span>
      </nav>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-14">
        <h1 className="kd-display text-[clamp(2.4rem,6.4vw,5rem)] text-kd-ink">
          Clean, cold water on <span className="text-kd-blue">every floor, from one plant.</span>
        </h1>
        <div>
          <p className="text-base leading-relaxed text-kd-body md:text-lg">
            One RO plant, one chiller and one insulated tank can replace a cooler and a purifier on each floor. We test the water, size the plant and
            look after it.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="#size" className={kdButton.primary}>
              Size your plant <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={`tel:${SITE.phone.tel}`} className={kdButton.outline}>
              <Phone className="h-4 w-4" aria-hidden="true" /> {SITE.phone.display}
            </a>
          </div>
        </div>
      </div>
      <PlantLine />
    </div>
  </section>
);

/** The whole line in order, with the real machines standing on one pipe. */
const LINE = [
  { img: `${WATER_IMG}/ro-twin.webp`, title: "Filter and purify", text: "Sand, carbon and cartridge filters, then RO membranes", href: "#ro" },
  { img: `${WATER_IMG}/chiller-twin.webp`, title: "Chill", text: "A 1 to 100 TR chiller cools the treated water", href: "#chillers" },
  { img: `${PUMP_IMG}/bp-lvr.jpg`, title: "Pump to the floors", text: "A constant-pressure LEO set feeds every tap", href: "#pumps" },
];
const PlantLine = () => (
  <ol className="relative mt-10 grid gap-8 pb-10 md:mt-14 md:grid-cols-[1.25fr_1fr_0.75fr] md:gap-0 md:pb-14">
    <span className="absolute inset-x-0 top-[244px] hidden h-3 rounded-full bg-gradient-to-r from-kd-ink/25 via-kd-sky to-kd-blue md:block" aria-hidden="true" />
    {LINE.map((s) => (
      <li key={s.title}>
        <a href={s.href} className="group block md:pr-8">
          <span className="flex h-[200px] items-end justify-center md:h-[244px] md:justify-start">
            <img src={s.img} alt="" className="max-h-full w-auto max-w-full object-contain mix-blend-multiply" />
          </span>
          <span className="mt-5 flex items-center gap-2 font-display text-xl font-extrabold text-kd-ink group-hover:text-kd-blue md:mt-8">
            {s.title} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="mt-1 block max-w-xs text-[15px] text-kd-body">{s.text}</span>
        </a>
      </li>
    ))}
  </ol>
);

/* ── Sizer ───────────────────────────────────────────────────────────────── */

const PEOPLE = [50, 100, 200, 300, 500, 750, 1000, 1500, 2000, 3000, 5000, 7500, 10000];
const PLACES = [
  { label: "Office", people: 200, litres: 2, hours: 9 },
  { label: "School", people: 1500, litres: 1.5, hours: 7 },
  { label: "Hostel", people: 500, litres: 5, hours: 16 },
  { label: "Hospital", people: 750, litres: 4, hours: 20 },
  { label: "Factory", people: 1000, litres: 4, hours: 16 },
];

const Range = ({ id, label, value, display, min, max, step, onChange }: { id: string; label: string; value: number; display: string; min: number; max: number; step: number; onChange: (n: number) => void }) => (
  <div>
    <div className="flex items-baseline justify-between gap-3">
      <label htmlFor={id} className="text-[15px] font-semibold text-kd-ink">{label}</label>
      <span className="font-display text-xl font-extrabold tabular-nums text-kd-ink">{display}</span>
    </div>
    <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={display} onChange={(e) => onChange(Number(e.target.value))} className="mt-2 w-full accent-[hsl(var(--kd-blue))]" />
  </div>
);

const Sizer = () => {
  const [place, setPlace] = useState("School");
  const [pi, setPi] = useState(PEOPLE.indexOf(1500));
  const [litres, setLitres] = useState(1.5);
  const [hours, setHours] = useState(7);
  const [inC, setInC] = useState(32);
  const [outC, setOutC] = useState(12);
  const people = PEOPLE[pi];
  const r = sizeWater({ people, litres, hours, inC, outC });

  const message = `Hi, I'd like a central RO and cold water plant for ${fmt(people)} people (about ${fmt(r.daily)} L a day). Your sizer suggests ${r.ro?.model ?? "a custom RO"} and ${r.chiller?.model ?? "a custom chiller"}.`;

  return (
    <section id="size" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading title="How big a plant do you need?" lead="Start from your kind of building, then change anything that doesn't match." />
        <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Kind of building">
          {PLACES.map((p) => (
            <button
              key={p.label}
              type="button"
              aria-pressed={place === p.label}
              onClick={() => {
                setPlace(p.label);
                setPi(PEOPLE.indexOf(p.people));
                setLitres(p.litres);
                setHours(p.hours);
              }}
              className={cn(
                "rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors",
                place === p.label ? "border-kd-blue bg-kd-blue text-white" : "border-kd-ink/15 text-kd-ink hover:border-kd-ink/40",
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="grid overflow-hidden rounded-[18px] border border-kd-ink/10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6 bg-kd-soft p-5 md:p-8">
            <Range id="w-people" label="People" value={pi} display={fmt(people)} min={0} max={PEOPLE.length - 1} step={1} onChange={setPi} />
            <Range id="w-litres" label="Litres each, a day" value={litres} display={`${litres} L`} min={1} max={10} step={0.5} onChange={setLitres} />
            <Range id="w-hours" label="Plant runs for" value={hours} display={`${hours} h a day`} min={4} max={20} step={1} onChange={setHours} />
            <Range id="w-in" label="Tank water in summer" value={inC} display={`${inC} °C`} min={20} max={42} step={1} onChange={setInC} />
            <Range id="w-out" label="Cold water at the tap" value={outC} display={`${outC} °C`} min={7} max={18} step={1} onChange={setOutC} />
          </div>
          <div className="flex flex-col bg-kd-navy p-5 text-white md:p-8" aria-live="polite">
            <p className="kd-display text-[clamp(2.5rem,6vw,4.25rem)] leading-none text-white">
              {fmt(r.daily)} <span className="text-[0.42em] text-kd-on-navy-muted">litres a day</span>
            </p>
            <p className="mt-2 text-[15px] text-kd-on-navy-muted">{fmt(r.perHour)} litres an hour while the plant runs.</p>
            <dl className="mt-7 grid flex-1 content-start gap-6 border-t border-white/15 pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-[14px] text-kd-on-navy-muted">RO plant</dt>
                <dd className="mt-1 font-display text-3xl font-extrabold">{r.ro ? r.ro.model : "Custom"}</dd>
                <dd className="mt-1 text-[14px] text-kd-on-navy">{r.ro ? `Makes ${fmt(r.ro.lph)} L/h` : "Two or more plants in parallel"}</dd>
              </div>
              <div>
                <dt className="text-[14px] text-kd-on-navy-muted">Water chiller</dt>
                <dd className="mt-1 font-display text-3xl font-extrabold">{r.chiller ? r.chiller.model : "Custom"}</dd>
                <dd className="mt-1 text-[14px] text-kd-on-navy">
                  Load {fmt(r.tr, 1)} TR, from {inC} to {outC} °C
                </dd>
              </div>
            </dl>
            <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={cn(kdButton.primary, "mt-7 self-start")}>
              <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Send this to our engineers
            </a>
            <p className="mt-4 text-[12px] leading-relaxed text-kd-on-navy-muted">
              A first estimate. The starting litres are our planning assumptions, and the chiller load includes {fmt((CHILL_MARGIN - 1) * 100)}% for heat picked up in pipes
              and the tank. A storage tank lets a smaller plant cover a rush. We check the chiller's rating at your summer peak before we quote.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── RO plants ───────────────────────────────────────────────────────────── */

const RoPlants = () => {
  const lo = Math.log(150);
  const hi = Math.log(50000);
  return (
    <section id="ro" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
      <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <h2 className="kd-display text-[clamp(1.75rem,3.8vw,3rem)] text-kd-ink">RO plants, 250 to 50,000 litres an hour</h2>
          <p className="mt-4 text-[16px] leading-relaxed text-kd-body">
            We are a CP System dealer. Its skids carry the filters, control panel, cartridge housings and high-pressure pump on one frame. Vessels come in FRP or stainless steel, and
            the membranes are listed for feed water up to 30,000 TDS.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {[
              { f: "ro-single", a: "CP System RO plant with one filter vessel" },
              { f: "ro-compact", a: "CP System RO plant with two filter vessels" },
            ].map((i) => (
              <div key={i.f} className="rounded-[14px] bg-white p-3">
                <img src={`${WATER_IMG}/${i.f}.webp`} alt={i.a} loading="lazy" className="h-40 w-full object-contain md:h-52" />
              </div>
            ))}
          </div>
        </div>
        <div>
          <ul>
            {RO_PLANTS.map((p) => (
              <li key={p.model} className="grid grid-cols-[92px_1fr_auto] items-center gap-4 border-b border-kd-ink/10 py-3.5">
                <span className="font-display font-bold text-kd-ink">{p.model}</span>
                <span className="h-2.5 rounded-full bg-kd-blue" style={{ width: `${((Math.log(p.lph) - lo) / (hi - lo)) * 100}%` }} aria-hidden="true" />
                <span className="font-display text-lg font-extrabold tabular-nums text-kd-ink">{fmt(p.lph)} L/h</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13px] text-kd-ink/55">Bars are on a logarithmic scale. Hard water needs a softener ahead of the RO; we test the source before choosing.</p>
        </div>
      </div>
    </section>
  );
};

/* ── Chillers ────────────────────────────────────────────────────────────── */

const Chillers = () => (
  <section id="chillers" className="scroll-mt-20 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        title="Water chillers, 1 to 100 TR"
        lead="CP System's CPX circulation chillers cool drinking water for a building or a process loop for a factory. The brochure lists them for water from 30 °C down to −10 °C; below about 5 °C the loop runs on glycol."
      />
      <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[15px] tabular-nums">
            <thead>
              <tr className="border-b-2 border-kd-ink text-[13px] text-kd-ink/55">
                <th scope="col" className="py-3 pr-4 font-normal">Model</th>
                <th scope="col" className="py-3 pr-4 font-normal">Capacity</th>
                <th scope="col" className="py-3 text-right font-normal">Flow</th>
              </tr>
            </thead>
            <tbody>
              {CPX.map((c) => (
                <tr key={c.model} className="border-b border-kd-ink/10">
                  <th scope="row" className="py-2.5 pr-4 font-display font-bold text-kd-ink">{c.model}</th>
                  <td className="py-2.5 pr-4">{c.tr} TR</td>
                  <td className="whitespace-nowrap py-2.5 text-right">{fmt(c.flow[0])}–{fmt(c.flow[1])} L/h</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-[13px] text-kd-ink/55">
            Flow as printed by CP System. At those flows a chiller cools water by roughly 10 to 15 °C in one pass; a bigger drop is reached by circulating through the tank.
          </p>
        </div>
        <div className="grid grid-cols-2 content-start gap-3 lg:grid-cols-1">
          <figure className="rounded-[14px] border border-kd-ink/10 p-4">
            <img src={`${WATER_IMG}/chiller-small.webp`} alt="CP System compact circulation water chiller" loading="lazy" className="mx-auto h-40 w-auto max-w-full object-contain md:h-56" />
            <figcaption className="mt-3 text-[14px] text-kd-ink/65">Compact outdoor chiller with its pump on the frame</figcaption>
          </figure>
          <figure className="rounded-[14px] border border-kd-ink/10 p-4">
            <img src={`${WATER_IMG}/chiller-mobile.webp`} alt="CP System cabinet water chiller on wheels" loading="lazy" className="mx-auto h-40 w-auto max-w-full object-contain md:h-56" />
            <figcaption className="mt-3 text-[14px] text-kd-ink/65">Cabinet chiller on wheels for a workshop floor</figcaption>
          </figure>
        </div>
      </div>
      <p className="mt-8 text-[15px] text-kd-body">
        Cooling a building's air rather than its drinking water?{" "}
        <Link to="/products/chiller-system" className="font-semibold text-kd-ink underline decoration-kd-blue underline-offset-4">See HVAC chillers</Link>.
      </p>
    </div>
  </section>
);

/* ── Birla small chillers ────────────────────────────────────────────────── */

const SmallChillers = () => (
  <section id="small-chillers" className="scroll-mt-20 border-t border-kd-ink/10 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        title="Small chillers from Birla Aircon"
        lead="Too big for a water cooler, too small for a plant room. These chill 100 to 500 litres an hour, roll into place on castors and need no cooling tower."
      />
      <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
        {BIRLA_CHILLERS.map((c) => (
          <li key={c.id}>
            <img src={`${WATER_IMG}/${c.img}.webp`} alt={`Birla Aircon ${c.tr} ton water chiller, front and back`} loading="lazy" className="h-52 w-full object-contain md:h-64" />
            <div className="mt-4 flex items-baseline justify-between gap-3 border-t-2 border-kd-ink pt-3">
              <h3 className="font-display text-2xl font-extrabold text-kd-ink">{c.lph} L/h</h3>
              <Price id={c.id} name={`Birla Aircon ${c.tr} ton water chiller`} />
            </div>
            <p className="mt-1 text-[15px] text-kd-body">{c.tr} ton, {c.amps} A, {c.gas} refrigerant</p>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-3xl text-[15px] leading-relaxed text-kd-body">
        Each has a digital temperature controller, refrigerant pressure gauges and a high-airflow fan. Used for school and office drinking water, moulding machines and small process lines. Under 200 litres an hour, a <Link to="/products/water-cooler" className="font-semibold text-kd-blue hover:underline">storage water cooler</Link> may cost less.
      </p>
    </div>
  </section>
);

/* ── Pumps and tank ──────────────────────────────────────────────────────── */

const Pumps = () => (
  <section id="pumps" className="scroll-mt-20 bg-kd-navy py-12 text-kd-on-navy md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        onDark
        title="Moved by LEO, kept cold in steel"
        lead="We are an authorised LEO dealer, so the pumps and the plant come from one place, with one number to call."
      />
      <ul className="grid gap-4 md:grid-cols-3">
        {PLANT_PUMPS.map(({ pump, role }) => (
          <li key={pump.id} className="flex flex-col rounded-[16px] bg-white p-5 text-kd-ink">
            <img src={`${PUMP_IMG}/${pump.img}.jpg`} alt={`LEO ${pump.name} ${pump.type}`} loading="lazy" className="mx-auto h-40 w-auto object-contain" />
            <p className="mt-4 text-[14px] font-semibold text-kd-blue">{role}</p>
            <h3 className="font-display text-xl font-extrabold">{pump.name}</h3>
            <p className="mt-1 text-[14px] text-kd-ink/65">{pump.type}</p>
            <p className="mt-auto pt-4 text-[14px] tabular-nums">
              Up to <strong>{fmt(pump.flow!, 1)} m³/h</strong> and <strong>{pump.head} m</strong>, {pump.power}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[13px] text-kd-on-navy-muted">
        Catalogue maxima, not a duty point; we choose from the pump curve.{" "}
        <Link to="/products/pumps" className="font-semibold text-white underline underline-offset-4">See the full LEO range</Link>.
      </p>
      <div className="mt-10 grid gap-6 border-t border-white/15 pt-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h3 className="font-display text-2xl font-extrabold text-white">Insulated stainless tanks, 250 to 10,000 L</h3>
          <p className="mt-2 max-w-2xl text-[15px] text-kd-on-navy-muted">
            Sun Stellar's multi-layer tanks have a stainless inner shell, PUF insulation and steel cladding, so chilled water stays chilled between runs. Grades from
            SS 304 to SS 316 and duplex 2205 suit water with higher TDS.
          </p>
        </div>
        <a href={whatsappLink("Hi, I'd like a price for an insulated stainless steel water tank.")} target="_blank" rel="noopener noreferrer" className={kdButton.ghost}>
          <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Ask about tanks
        </a>
      </div>
    </div>
  </section>
);

/* ── STP and milk coolers ────────────────────────────────────────────────── */

const AlsoFrom = () => (
  <section id="stp" className="scroll-mt-20 py-12 md:py-24">
    <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
      <div>
        <h2 className="kd-display text-[clamp(1.625rem,3.2vw,2.5rem)] text-kd-ink">Sewage treatment plants</h2>
        <p className="mt-3 max-w-xl text-[16px] text-kd-body">Packaged STPs in mild steel or stainless steel for hotels, hospitals, colonies and factories. Treated water can go to flushing and gardens.</p>
        <div className="mt-6 grid items-center gap-8 sm:grid-cols-2">
          <img src={`${WATER_IMG}/stp-large.webp`} alt="CP System packaged sewage treatment plant" loading="lazy" className="h-auto w-full max-w-[395px]" />
          <table className="w-full text-left text-[15px] tabular-nums">
            <thead>
              <tr className="border-b-2 border-kd-ink text-[13px] text-kd-ink/55">
                {["Model", "A day", "An hour"].map((h) => <th key={h} scope="col" className="py-2.5 pr-3 font-normal">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {STP.map((s) => (
                <tr key={s.model} className="border-b border-kd-ink/10">
                  <th scope="row" className="whitespace-nowrap py-2.5 pr-3 font-display font-bold text-kd-ink">{s.model}</th>
                  <td className="whitespace-nowrap py-2.5 pr-3">{fmt(s.litres)} L</td>
                  <td className="whitespace-nowrap py-2.5">{fmt(s.lph)} L</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div>
        <h2 className="kd-display text-[clamp(1.625rem,3.2vw,2.5rem)] text-kd-ink">Bulk milk coolers</h2>
        <p className="mt-3 text-[16px] text-kd-body">Stainless steel coolers for dairies and collection centres in {MILK_COOLERS.map((m) => fmt(m)).join(", ")} L.</p>
        <img src={`${WATER_IMG}/milk-cooler.webp`} alt="CP System stainless steel bulk milk cooler" loading="lazy" className="mt-6 h-auto w-full max-w-[340px]" />
      </div>
    </div>
  </section>
);

const Projects = () => (
  <section className="pb-12 md:pb-24">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.6fr_1.4fr] lg:gap-14">
      <div>
        <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)] text-kd-ink">Central RO at two medical colleges</h2>
        <Link to="/projects" className={cn(kdButton.outline, "mt-5")}>
          All projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-3 md:grid-cols-2 md:gap-6">
        {WATER_PROJECTS.map((p) => <ProjectCard key={p.name} project={p} tone="blue" />)}
      </div>
    </div>
  </section>
);

const Faq = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
      <div>
        <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">Questions about RO and cold water plants</h2>
        <Link to="/blogs/central-cold-water-ro-plant-guide" className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-kd-blue hover:underline">
          Read: sizing an RO and cold water plant <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="border-t-2 border-kd-ink">
        {WATER_FAQS.map((f) => (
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

const CentralWater = () => {
  const jsonLd = useMemo(() => jsonLdString(buildWaterJsonLd()), []);
  const url = abs(WATER_PATH);
  return (
    <>
      <Helmet>
        <title>{WATER_META.title}</title>
        <meta name="description" content={WATER_META.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={WATER_META.title} />
        <meta property="og:description" content={WATER_META.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(WATER_META.ogImage)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={WATER_META.title} />
        <meta name="twitter:description" content={WATER_META.description} />
        <script type="application/ld+json">{jsonLd}</script>
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Sizer />
          <RoPlants />
          <Chillers />
          <SmallChillers />
          <Pumps />
          <AlsoFrom />
          <Projects />
          <Faq />
          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">Send us a water report, or let us take a sample</h2>
                  <p className="mt-3 max-w-xl text-kd-on-navy-muted">
                    With the TDS, the hardness and your headcount we can recommend the filters, RO, chiller, tank and pumps. The site survey is free.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={whatsappLink("Hi, I'd like a central RO and cold water plant. Please arrange a site survey.")} target="_blank" rel="noopener noreferrer" className={kdButton.primary}>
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

export default CentralWater;
