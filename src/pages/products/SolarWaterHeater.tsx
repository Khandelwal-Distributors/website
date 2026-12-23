import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, Phone, Plus } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import YouTubeVideos from "@/components/YouTubeVideos";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, DashList, Eyebrow, SectionHeading, kdButton } from "@/components/kd";
import { COMPARE, ETC_SIZES, FPC_SPECS, LITRES_PER_PERSON, SERIES, SOLAR_FAQS, SOLAR_IMG, pickEtc, type Water } from "@/data/solar-water-heater";
import { SOLAR_META, SOLAR_PATH, buildSolarJsonLd } from "@/seo/solar-water-heater";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const fmt = (n: number, digits = 0) => n.toLocaleString("en-IN", { maximumFractionDigits: digits });

/* ── Hero ─────────────────────────────────────────────────────────────────── */

const Hero = () => (
  <section className="relative isolate overflow-hidden bg-kd-ink text-white">
    <img
      src={`${SOLAR_IMG}/etc-array.webp`}
      alt="Sun Stellar evacuated tube solar water heaters installed in a row"
      width={1400}
      height={855}
      fetchPriority="high"
      className="absolute inset-0 -z-10 h-full w-full object-cover"
    />
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-kd-ink via-kd-ink/80 to-kd-ink/20" aria-hidden="true" />
    <div className="container mx-auto px-4 pb-14 pt-8 md:pb-28 md:pt-14">
      <nav aria-label="Breadcrumb" className="kd-mono mb-8 text-[11px] text-white/65 md:mb-16">
        <Link to="/" className="hover:text-white">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/products" className="hover:text-white">Products</Link>
        <span className="mx-2">/</span>
        <span className="text-white">Solar Water Heaters</span>
      </nav>
      <h1 className="kd-display max-w-3xl text-[clamp(2.4rem,6.2vw,4.75rem)] text-white">
        Let the roof <span className="text-kd-orange">heat the water.</span>
      </h1>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 md:text-[19px]">
        Solar water heaters from 100 L for a small family to thousands of litres a day for a hostel. The part most people get wrong is the tank:
        Bareilly's water is often hard, so we match it to your supply first.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#pick" className={kdButton.primary}>
          Find your size <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
        <a href={`tel:${SITE.phoneAlt.tel}`} className={kdButton.ghost}>
          <Phone className="h-4 w-4" aria-hidden="true" /> {SITE.phoneAlt.display}
        </a>
      </div>
    </div>
  </section>
);

/* ── Picker: people + water → system ─────────────────────────────────────── */

const GEYSER_EFFICIENCY = 0.95;
const TEMP_RISE = 35;

/** Roof plan at a fixed scale: 1 ft = 20 units, 14 × 9 ft of roof. */
const RoofPlan = ({ roof, tubes }: { roof: [number, number]; tubes: number }) => {
  const [w, d] = [roof[0] * 20, roof[1] * 20];
  const x = (280 - w) / 2;
  const y = (180 - d) / 2;
  return (
    <svg viewBox="0 0 280 200" className="h-auto w-full" role="img" aria-label={`System footprint of ${roof[0]} by ${roof[1]} feet on a 14 by 9 foot patch of roof`}>
      {Array.from({ length: 15 }, (_, i) => <line key={`v${i}`} x1={i * 20} x2={i * 20} y1={0} y2={180} className="stroke-white/10" />)}
      {Array.from({ length: 10 }, (_, i) => <line key={`h${i}`} x1={0} x2={280} y1={i * 20} y2={i * 20} className="stroke-white/10" />)}
      <rect x={x} y={y} width={w} height={d} rx={4} className="fill-kd-orange/15 stroke-kd-orange" strokeWidth={1.5} strokeDasharray="5 4" />
      <rect x={x + 6} y={y + 6} width={w - 12} height={18} rx={9} className="fill-white" />
      {Array.from({ length: tubes }, (_, i) => (
        <line
          key={i}
          x1={x + 12 + (i * (w - 24)) / (tubes - 1)}
          x2={x + 12 + (i * (w - 24)) / (tubes - 1)}
          y1={y + 26}
          y2={y + d - 8}
          className="stroke-kd-sky"
          strokeWidth={Math.min(2.6, (w - 24) / tubes / 1.6)}
        />
      ))}
      <text x={140} y={195} textAnchor="middle" className="fill-kd-on-navy-muted font-mono text-[10px]">each square = 1 ft</text>
    </svg>
  );
};

const Picker = () => {
  const [people, setPeople] = useState(4);
  const [water, setWater] = useState<Water>("hard");
  const [tariff, setTariff] = useState(8);
  const [sunny, setSunny] = useState(280);
  const need = people * LITRES_PER_PERSON;
  const size = pickEtc(need);
  const series = SERIES.find((s) => s.water === water)!;
  const kwhDay = (need * (4.186 / 3600) * TEMP_RISE) / GEYSER_EFFICIENCY;
  const saving = kwhDay * sunny * tariff;

  return (
    <section id="pick" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading title="Three answers, one system" lead="How many people, what kind of water, and what you pay for power." />
        <div className="grid overflow-hidden rounded-[18px] border border-kd-ink/10 lg:grid-cols-[1fr_1.15fr]">
          <div className="space-y-8 bg-kd-soft p-5 md:p-8">
            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="people" className="font-semibold text-kd-ink">People at home</label>
                <span className="font-display text-3xl font-extrabold text-kd-ink">{people}</span>
              </div>
              <input id="people" type="range" min={2} max={10} value={people} onChange={(e) => setPeople(Number(e.target.value))} className="mt-3 w-full accent-[hsl(var(--kd-orange))]" />
              <p className="mt-1 text-[13px] text-kd-ink/55">About {LITRES_PER_PERSON} L each: {need} L a day.</p>
            </div>
            <fieldset>
              <legend className="font-semibold text-kd-ink">Your water</legend>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {SERIES.map((s) => (
                  <button
                    key={s.water}
                    type="button"
                    aria-pressed={water === s.water}
                    onClick={() => setWater(s.water)}
                    className={cn(
                      "rounded-[10px] border px-2 py-3 text-[14px] font-semibold transition-colors",
                      water === s.water ? "border-kd-orange bg-kd-orange text-white" : "border-kd-ink/15 bg-white text-kd-ink hover:border-kd-ink/40",
                    )}
                  >
                    {s.waterLabel}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[13px] text-kd-ink/55">White crust on taps and buckets means hard water. Not sure? We test it at the site visit.</p>
            </fieldset>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: "tariff", label: "Power, ₹ a unit", value: tariff, set: setTariff, max: 30 },
                { id: "sunny", label: "Sunny days a year", value: sunny, set: setSunny, max: 365 },
              ].map((f) => (
                <label key={f.id} htmlFor={f.id} className="block text-[14px] font-semibold text-kd-ink">
                  {f.label}
                  <input
                    id={f.id}
                    type="number"
                    min={0}
                    max={f.max}
                    value={f.value}
                    onChange={(e) => f.set(Math.min(f.max, Math.max(0, Number(e.target.value) || 0)))}
                    className="mt-1.5 w-full rounded-[10px] border border-kd-ink/15 bg-white px-3 py-2.5 font-display text-lg font-bold outline-none focus:border-kd-orange"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="bg-kd-ink p-5 text-white md:p-8" aria-live="polite">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="kd-display text-[clamp(3rem,7vw,4.75rem)] leading-none text-white">
                  {size.litres}<span className="ml-1 text-[0.45em] text-kd-on-navy-muted">L</span>
                </p>
                <p className="mt-2 font-display text-2xl font-extrabold text-kd-orange">{series.name}</p>
                <p className="mt-1 text-[15px] text-kd-on-navy-muted">{series.tank}</p>
                <p className="mt-4 text-[15px] text-kd-on-navy">
                  {size.tubes} vacuum tubes on about <strong className="text-white">{size.roof.join(" × ")} feet</strong> of open roof.
                </p>
              </div>
              <RoofPlan roof={size.roof} tubes={size.tubes} />
            </div>
            <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-[15px] text-kd-on-navy">
              {series.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <p className="mt-6 border-t border-white/10 pt-5 text-[15px] text-kd-on-navy">
              Saves about <strong className="font-display text-xl text-white">₹{fmt(Math.round(saving / 100) * 100)}</strong> a year against an electric geyser.
            </p>
            <a
              href={whatsappLink(`Hi, I'd like a price for a ${size.litres} L solar water heater (${series.name}) for ${people} people with ${series.waterLabel.toLowerCase()} water.`)}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(kdButton.primary, "mt-5")}
            >
              <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Get the price
            </a>
            <p className="mt-4 text-[12px] leading-relaxed text-kd-on-navy-muted">
              Estimate: all of the day's hot water raised by {TEMP_RISE} °C on sunny days only ({fmt(kwhDay, 1)} units a day on a geyser). Series advice by water
              type is Sun Stellar's own.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Sizes ───────────────────────────────────────────────────────────────── */

const Sizes = () => (
  <section id="sizes" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto grid gap-8 px-4 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
      <div>
        <h2 className="kd-display text-[clamp(1.75rem,3.8vw,3rem)] text-kd-ink">Every tube system, with its roof space</h2>
        <p className="mt-4 text-[16px] leading-relaxed text-kd-body">
          Each tube is a glass flask with a vacuum wall, so the water stays warm even when the air is cold. Measure your clear, south-facing roof before you
          choose.
        </p>
        <img src={`${SOLAR_IMG}/etc-roof.webp`} alt="Sun Stellar tube solar water heater on a rooftop" loading="lazy" width={1150} height={1200} className="mt-6 aspect-[4/3] w-full rounded-[16px] object-cover object-bottom" />
      </div>
      <div className="self-start overflow-x-auto rounded-[16px] bg-white p-2 md:p-4">
        <table className="w-full text-left text-[13px] tabular-nums sm:text-[15px]">
          <thead>
            <tr className="border-b-2 border-kd-ink text-[13px] text-kd-ink/55">
              {["Tank", "Tubes", "Tube size", "Roof space"].map((h) => <th key={h} scope="col" className="px-1.5 py-3 font-normal sm:px-3">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {ETC_SIZES.map((s) => (
              <tr key={`${s.litres}${s.variant}`} className="border-b border-kd-ink/10 last:border-0">
                <th scope="row" className="px-1.5 py-3.5 sm:px-3">
                  <span className="font-display text-lg font-extrabold text-kd-ink">{s.litres} L</span>
                  {s.variant && <span className="block text-[12px] font-normal text-kd-ink/55 sm:ml-2 sm:inline sm:text-[13px]">{s.variant}</span>}
                </th>
                <td className="px-1.5 py-3.5 sm:px-3">{s.tubes}</td>
                <td className="whitespace-nowrap px-1.5 py-3.5 sm:px-3">{s.tube} mm</td>
                <td className="whitespace-nowrap px-1.5 py-3.5 sm:px-3">{s.roof.join(" × ")} ft</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </section>
);

/* ── ETC vs FPC ──────────────────────────────────────────────────────────── */

const Compare = () => (
  <section id="compare" className="scroll-mt-20 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading title="Tubes or flat plates?" lead="Tubes suit most homes with an overhead tank. Flat plates come in versions that take pump pressure." />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-[13px] sm:text-[15px]">
          <thead>
            <tr className="border-b-2 border-kd-ink align-bottom">
              <th className="w-[22%] py-3"><span className="sr-only">Feature</span></th>
              <th scope="col" className="py-3 pr-3 font-display text-base sm:pr-6 sm:text-xl font-extrabold text-kd-ink">Evacuated tube (ETC)</th>
              <th scope="col" className="py-3 font-display text-base sm:text-xl font-extrabold text-kd-ink">Flat plate (FPC)</th>
            </tr>
          </thead>
          <tbody>
            {COMPARE.map((c) => (
              <tr key={c.label} className="border-b border-kd-ink/10">
                <th scope="row" className="py-4 pr-4 font-normal text-kd-ink/55">{c.label}</th>
                <td className="py-4 pr-3 text-kd-ink sm:pr-6">{c.etc}</td>
                <td className="py-4 text-kd-ink">{c.fpc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <img src={`${SOLAR_IMG}/fpc.webp`} alt="Sun Stellar flat plate solar water heater with five collectors" loading="lazy" width={1400} height={962} className="h-auto w-full rounded-[16px]" />
        <dl className="grid gap-x-8 sm:grid-cols-2">
          {FPC_SPECS.map(([k, v]) => (
            <div key={k} className="border-b border-kd-ink/10 py-3">
              <dt className="text-[13px] text-kd-ink/55">{k}</dt>
              <dd className="font-semibold text-kd-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

/* ── Hybrid & commercial ─────────────────────────────────────────────────── */

const Hybrid = () => (
  <section id="hybrid" className="scroll-mt-20 bg-kd-navy text-kd-on-navy">
    <div className="grid lg:grid-cols-2">
      <img src={`${SOLAR_IMG}/hybrid.webp`} alt="Solar collectors working with a heat pump and insulated hot water tank" loading="lazy" width={1400} height={918} className="h-full min-h-[260px] w-full object-cover" />
      <div className="px-4 py-12 md:px-12 md:py-20">
        <h2 className="kd-display text-[clamp(1.75rem,3.8vw,3rem)] text-white">Sun by day, heat pump when it's foggy</h2>
        <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-kd-on-navy-muted">
          Hotels, hostels and hospitals can't tell guests to wait for the sun. In a hybrid, collectors and a heat pump feed one insulated tank: solar does the
          work on clear days, and the heat pump starts only on cloudy days or when demand peaks. Sun Stellar and Inter Solar both build it.
        </p>
        <ul className="mt-6 grid max-w-xl gap-2.5 text-[15px] text-white">
          <li>Solar from 500 litres a day to several thousand</li>
          <li>Tank in SS 304, SS 316 or GI/MS, with a manhole for cleaning</li>
          <li>Manifold collectors to save roof space</li>
        </ul>
        <Link to="/products/heat-pump#commercial" className={cn(kdButton.primary, "mt-8")}>
          See commercial heat pumps <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  </section>
);

const Faq = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
      <div>
        <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">Before you buy</h2>
        <Link to="/blogs/solar-water-heater-hard-water-guide" className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-kd-blue hover:underline">
          Read: size, roof space and hard water <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="border-t-2 border-kd-ink">
        {SOLAR_FAQS.map((f) => (
          <details key={f.q} className="group border-b border-border">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 font-display text-lg font-bold text-kd-ink [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus className="mt-1 h-5 w-5 flex-none text-kd-orange transition-transform group-open:rotate-45" aria-hidden="true" />
            </summary>
            <p className="-mt-1 pb-5 text-[15px] leading-relaxed text-kd-body md:text-base">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

/* ── Page ─────────────────────────────────────────────────────────────────── */

const SolarWaterHeater = () => {
  const jsonLd = useMemo(() => jsonLdString(buildSolarJsonLd()), []);
  const url = abs(SOLAR_PATH);
  return (
    <>
      <Helmet>
        <title>{SOLAR_META.title}</title>
        <meta name="description" content={SOLAR_META.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={SOLAR_META.title} />
        <meta property="og:description" content={SOLAR_META.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(SOLAR_META.ogImage)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SOLAR_META.title} />
        <meta name="twitter:description" content={SOLAR_META.description} />
        <script type="application/ld+json">{jsonLd}</script>
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Picker />
          <Sizes />
          <Compare />
          <Hybrid />
          <Faq />
          <YouTubeVideos category="solar-water-heater" title="Solar water heaters in action" description="Installations and explainers from our team." />
          <section className="pb-12 md:pb-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <Eyebrow onDark>Free site visit</Eyebrow>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">We check the roof and test the water</h2>
                  <DashList items={["Clear, south-facing space and tank height", "Water hardness, so the tank lasts", "Pipe run to your bathrooms and backup for foggy weeks"]} className="[&_li]:text-kd-on-navy" />
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={whatsappLink("Hi, I'd like a site visit for a solar water heater.")} target="_blank" rel="noopener noreferrer" className={kdButton.primary}>
                    <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> WhatsApp us
                  </a>
                  <a href={`tel:${SITE.phoneAlt.tel}`} className={kdButton.ghost}>
                    <Phone className="h-4 w-4" aria-hidden="true" /> {SITE.phoneAlt.display}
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

export default SolarWaterHeater;
