import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, Phone, Plus } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/projects/ProjectCard";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, SectionHeading, kdButton } from "@/components/kd";
import daikinWordmark from "@/assets/brands/daikin-wordmark.png";
import { useProducts } from "@/hooks/useProducts";
import {
  DAIKIN_BEYOND, DAIKIN_FAQS, DAIKIN_INDOOR, DAIKIN_PLACES, DAIKIN_PROJECTS, DAIKIN_SYSTEMS, DAIKIN_VRV_HP, PRICE_LIST_DATE, coversTr,
} from "@/data/daikin";
import { VRV_IMG } from "@/data/vrv";
import { DAIKIN_META, DAIKIN_PATH, buildDaikinJsonLd } from "@/seo/daikin";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/* ── Hero ─────────────────────────────────────────────────────────────────── */

const Hero = () => (
  <section className="overflow-hidden border-b border-kd-ink/10 bg-gradient-to-b from-kd-sky/20 to-white">
    <div className="container mx-auto grid gap-8 px-4 pt-8 md:pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
      <div className="lg:pb-20">
        <nav aria-label="Breadcrumb" className="kd-mono mb-6 text-[11px] text-kd-ink/55">
          <Link to="/" className="hover:text-kd-ink">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-kd-ink">Products</Link>
          <span className="mx-2">/</span>
          <span className="text-kd-blue">Daikin</span>
        </nav>
        <img src={daikinWordmark} alt="Daikin" className="mb-6 h-8 w-auto mix-blend-multiply md:h-10" />
        <h1 className="kd-display text-[clamp(2.4rem,6vw,4.75rem)] text-kd-ink">
          From one room <span className="text-kd-blue">to a whole campus.</span>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-kd-body md:text-lg">
          We are a Daikin Solution Plaza in Bareilly. We sell, install and service the full range, so the same team stays with you from the first quote to the yearly service.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#systems" className={kdButton.primary}>
            Find your system <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href={`tel:${SITE.phone.tel}`} className={kdButton.outline}>
            <Phone className="h-4 w-4" aria-hidden="true" /> {SITE.phone.display}
          </a>
        </div>
      </div>
      <img src={`${VRV_IMG}/odu-hero.webp`} alt="Daikin VRV Alpha outdoor units" className="mx-auto max-h-[300px] w-auto max-w-full self-end object-contain lg:max-h-[460px]" />
    </div>
  </section>
);

/* ── Capacity chart: every system on one TR scale ─────────────────────────── */

const LO = Math.log(0.7);
const HI = Math.log(Math.max(...DAIKIN_SYSTEMS.map((s) => s.tr[1])) * 1.05);
const pos = (tr: number) => ((Math.log(tr) - LO) / (HI - LO)) * 100;
const TICKS = [1, 3, 10, 30, 100, 300, 1000].filter((t) => Math.log(t) < HI);
const trLabel = (n: number) => (n < 10 ? n.toFixed(1).replace(/\.0$/, "") : Math.round(n).toLocaleString("en-IN"));

const Systems = () => {
  const [step, setStep] = useState(Math.round(pos(DAIKIN_PLACES[1].tr) * 10));
  const { data: shop = [] } = useProducts({ brand: "Daikin", acType: ["split"] });
  const load = Math.exp(LO + (step / 1000) * (HI - LO));
  const splitFrom = shop.length ? Math.min(...shop.map((p) => Number(p.price))) : null;
  const marker = step / 10;

  return (
    <section id="systems" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading title="Which Daikin fits your building?" lead="Move the slider to your cooling load. The systems that can carry it stay lit." />
        <div className="rounded-[18px] bg-kd-navy p-5 text-white md:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <label htmlFor="dk-load" className="text-[15px] text-kd-on-navy-muted">Cooling load</label>
              <p className="kd-display text-[clamp(2.5rem,6vw,4rem)] leading-none text-white">
                {trLabel(load)} <span className="text-[0.42em] text-kd-on-navy-muted">TR</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Example buildings">
              {DAIKIN_PLACES.map((p) => {
                const v = Math.round(pos(p.tr) * 10);
                return (
                  <button
                    key={p.label} type="button" aria-pressed={v === step} onClick={() => setStep(v)}
                    className={cn("rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors", v === step ? "border-white bg-white text-kd-navy" : "border-white/25 hover:border-white/60")}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>
          <input
            id="dk-load" type="range" min={0} max={1000} value={step} aria-valuetext={`${trLabel(load)} TR`}
            onChange={(e) => setStep(Number(e.target.value))}
            className="mt-6 w-full accent-[hsl(var(--kd-orange))]"
          />
          <p className="mt-3 text-[13px] text-kd-on-navy-muted">1 TR is 3.5 kW of cooling. The building buttons are examples; we calculate your real load from the site or the drawings.</p>
        </div>

        <ul className="mt-6">
          {DAIKIN_SYSTEMS.map((s) => {
            const on = coversTr(s, load);
            return (
              <li key={s.id} className="border-b border-kd-ink/10">
                <Link
                  to={s.href}
                  className={cn("group grid grid-cols-[72px_1fr] items-center gap-x-4 gap-y-3 py-5 transition-opacity md:grid-cols-[110px_260px_1fr_170px] md:gap-6", on ? "opacity-100" : "opacity-45 hover:opacity-100 focus-visible:opacity-100")}
                >
                  <img src={s.image} alt="" loading="lazy" className="h-14 w-full object-contain mix-blend-multiply md:h-20" />
                  <span>
                    <span className="flex items-center gap-1.5 font-display text-xl font-extrabold text-kd-ink group-hover:text-kd-blue">
                      {s.name} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="mt-0.5 block text-[14px] leading-snug text-kd-body">{s.use}</span>
                  </span>
                  <span className="relative col-span-2 block h-9 md:col-span-1" aria-hidden="true">
                    <span className="absolute inset-x-0 top-1/2 h-px bg-kd-ink/15" />
                    <span className={cn("absolute top-1/2 h-3 -translate-y-1/2 rounded-full transition-colors", on ? "bg-kd-blue" : "bg-kd-ink/35")} style={{ left: `${pos(s.tr[0])}%`, width: `${pos(s.tr[1]) - pos(s.tr[0])}%` }} />
                    <span className="absolute inset-y-0 w-0.5 bg-kd-orange" style={{ left: `${marker}%` }} />
                  </span>
                  <span className="col-span-2 flex items-baseline justify-between gap-3 md:col-span-1 md:block md:text-right">
                    <span className="block font-semibold tabular-nums text-kd-ink">{trLabel(s.tr[0])}–{trLabel(s.tr[1])} TR</span>
                    <span className="block text-[13.5px] tabular-nums text-kd-body">
                      {s.from ? `from ${inr(s.from)} + GST` : s.id === "split" ? (splitFrom ? `from ${inr(splitFrom)} with GST` : "Prices in the shop") : "Quoted per project"}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="hidden grid-cols-[110px_260px_1fr_170px] gap-6 md:grid" aria-hidden="true">
          <span /><span />
          <span className="relative block h-6 text-[12px] text-kd-ink/55">
            {TICKS.map((t) => (
              <span key={t} className="absolute top-2 -translate-x-1/2" style={{ left: `${pos(t)}%` }}>{t.toLocaleString("en-IN")}</span>
            ))}
          </span>
          <span className="pt-2 text-[12px] text-kd-ink/55">TR, log scale</span>
        </div>
        <p className="mt-5 text-[13px] text-kd-ink/60">Prices marked + GST are Daikin's MRP for the smallest set, from the list of {PRICE_LIST_DATE}. A large load can also be shared between several smaller units.</p>
      </div>
    </section>
  );
};

/* ── VRV ──────────────────────────────────────────────────────────────────── */

const INDOOR = [
  { f: "iu-round-flow", a: "Round flow cassette" },
  { f: "iu-wall", a: "Wall mounted unit" },
  { f: "iu-slim-duct", a: "Slim duct unit" },
  { f: "iu-floor-standing", a: "Floor standing unit" },
];

const Vrv = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto grid items-center gap-10 px-4 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="kd-display text-[clamp(1.875rem,4vw,3.25rem)] text-kd-ink">Over 20,000 HP of VRV installed</h2>
        <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-kd-body md:text-lg">
          That is our own count across Bareilly and West UP. One VRV Alpha system runs from {DAIKIN_VRV_HP[0]} to {DAIKIN_VRV_HP[1]} HP, and there are {DAIKIN_INDOOR} indoor
          models to suit each room.
        </p>
        <Link to="/products/vrv-system" className={cn(kdButton.dark, "mt-6")}>
          Plan a VRV system <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <ul className="grid grid-cols-2 gap-3">
        {INDOOR.map((i) => (
          <li key={i.f} className="rounded-[14px] bg-white p-4">
            <img src={`${VRV_IMG}/${i.f}.webp`} alt={`Daikin VRV ${i.a.toLowerCase()}`} loading="lazy" className="h-24 w-full object-contain md:h-32" />
            <p className="mt-3 text-[14px] text-kd-body">{i.a}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const Beyond = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading title="More than cooling" />
      <ul className="grid gap-x-10 md:grid-cols-2">
        {DAIKIN_BEYOND.map((b) => (
          <li key={b.href} className="border-t border-kd-ink/15">
            <Link to={b.href} className="group grid grid-cols-[96px_1fr] items-center gap-5 py-6 md:grid-cols-[140px_1fr]">
              <img src={b.image} alt="" loading="lazy" className="h-20 w-full object-contain mix-blend-multiply md:h-28" />
              <span>
                <span className="flex items-center gap-1.5 font-display text-xl font-extrabold text-kd-ink group-hover:text-kd-blue">
                  {b.name} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="mt-1 block text-[15px] leading-snug text-kd-body">{b.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const Projects = () => (
  <section className="pb-12 md:pb-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        title="VRV projects by our team"
        aside={
          <Link to="/projects" className={kdButton.outline}>
            All projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />
      <div className="grid gap-3 md:grid-cols-3 md:gap-6">
        {DAIKIN_PROJECTS.map((p) => <ProjectCard key={p.name} project={p} tone="blue" />)}
      </div>
    </div>
  </section>
);

const Faq = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
      <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">Questions about Daikin</h2>
      <div className="border-t-2 border-kd-ink">
        {DAIKIN_FAQS.map((f) => (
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

const Daikin = () => {
  const jsonLd = useMemo(() => jsonLdString(buildDaikinJsonLd()), []);
  const url = abs(DAIKIN_PATH);
  return (
    <>
      <Helmet>
        <title>{DAIKIN_META.title}</title>
        <meta name="description" content={DAIKIN_META.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={DAIKIN_META.title} />
        <meta property="og:description" content={DAIKIN_META.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(DAIKIN_META.ogImage)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={DAIKIN_META.title} />
        <meta name="twitter:description" content={DAIKIN_META.description} />
        <script type="application/ld+json">{jsonLd}</script>
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Systems />
          <Vrv />
          <Beyond />
          <Projects />
          <Faq />
          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">Send a floor plan, get a Daikin quote</h2>
                  <p className="mt-3 max-w-xl text-kd-on-navy-muted">No plan yet? Tell us the rooms and their sizes and we'll visit the site. For repairs, call the service line on {SITE.service.display}.</p>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={whatsappLink("Hi, I'd like a quote for a Daikin system. I can send the floor plan.")} target="_blank" rel="noopener noreferrer" className={kdButton.primary}>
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

export default Daikin;
