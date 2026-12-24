import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, Phone, Plus, Wifi } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, SectionHeading, kdButton } from "@/components/kd";
import mitsubishiLogo from "@/assets/brands/mitsubishi-logo.jpg";
import {
  KXZ, KXZ_PIPE, MHI_FAQS, MHI_GROUPS, MHI_IMG, MHI_INSTALL, MHI_KINDS, MHI_LOWEST, MHI_MODELS, MHI_ON_SALE, MHI_WARRANTY, MHI_WIRED_REMOTE,
  fitsRoom, lowestOf, mhiGroup, mhiPrice, type MhiKind, type MhiModel,
} from "@/data/mitsubishi";
import { MHI_META, MHI_PATH, buildMhiJsonLd } from "@/seo/mitsubishi";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const askFor = (x: MhiModel) =>
  whatsappLink(
    x.soon
      ? `Hi, please tell me when the Mitsubishi Heavy ${x.model} (${x.ton} ton) is available.`
      : `Hi, I'd like the Mitsubishi Heavy ${x.model} (${x.ton} ton) at ${inr(mhiPrice(x))}. Is it available?`,
  );

/* ── Hero ─────────────────────────────────────────────────────────────────── */

const Hero = () => (
  <section className="overflow-hidden border-b border-kd-ink/10 bg-kd-soft">
    <div className="container mx-auto px-4 pt-8 md:pt-14">
      <nav aria-label="Breadcrumb" className="kd-mono mb-6 text-[11px] text-kd-ink/55">
        <Link to="/" className="hover:text-kd-ink">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/products" className="hover:text-kd-ink">Products</Link>
        <span className="mx-2">/</span>
        <span className="text-kd-blue">Mitsubishi Heavy</span>
      </nav>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-14">
        <h1 className="kd-display text-[clamp(2.4rem,6.4vw,5rem)] text-kd-ink">
          Mitsubishi Heavy ACs, <span className="text-kd-red">12% below MRP.</span>
        </h1>
        <div>
          <img src={mitsubishiLogo} alt="Mitsubishi Heavy Industries" className="mb-4 h-12 w-auto rounded-md bg-white mix-blend-multiply" />
          <p className="text-base leading-relaxed text-kd-body md:text-lg">
            We are an authorised channel partner in Bareilly. Wall splits start at {inr(MHI_LOWEST)} with GST, and the range goes up to VRF for a whole building.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="#prices" className={kdButton.primary}>
              See all prices <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={`tel:${SITE.phone.tel}`} className={kdButton.outline}>
              <Phone className="h-4 w-4" aria-hidden="true" /> {SITE.phone.display}
            </a>
          </div>
        </div>
      </div>
      <img
        src={`${MHI_IMG}/srk-capda.webp`}
        alt="Mitsubishi Heavy SRK wall split AC, indoor unit"
        width={746}
        height={220}
        className="mx-auto mt-10 h-auto w-full max-w-[900px] pb-10 drop-shadow-[0_26px_24px_hsl(var(--kd-navy)/0.22)] md:mt-14 md:pb-16"
      />
    </div>
  </section>
);

/* ── Room finder ──────────────────────────────────────────────────────────── */

const TECHS = [
  { id: "any", label: "Any type" },
  { id: "inverter", label: "Inverter" },
  { id: "fixed", label: "Fixed speed" },
] as const;
const REACH_MAX = 20;

const Finder = () => {
  const [sqft, setSqft] = useState(180);
  const [tech, setTech] = useState<(typeof TECHS)[number]["id"]>("any");
  const fits = fitsRoom(sqft, tech);
  return (
    <section id="room" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading title="Which one suits your room?" lead="Set the floor area. The list shows wall splits whose printed coverage includes it, cheapest first." />
        <div className="grid overflow-hidden rounded-[18px] border border-kd-ink/10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="bg-kd-navy p-5 text-white md:p-8">
            <label htmlFor="mhi-area" className="text-[15px] text-kd-on-navy-muted">Room area</label>
            <p className="kd-display mt-1 text-[clamp(2.5rem,6vw,4.25rem)] leading-none text-white">
              {sqft} <span className="text-[0.42em] text-kd-on-navy-muted">sq ft</span>
            </p>
            <input
              id="mhi-area" type="range" min={110} max={600} step={10} value={sqft}
              aria-valuetext={`${sqft} square feet`}
              onChange={(e) => setSqft(Number(e.target.value))}
              className="mt-6 w-full accent-[hsl(var(--kd-orange))]"
            />
            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Compressor type">
              {TECHS.map((t) => (
                <button
                  key={t.id} type="button" aria-pressed={tech === t.id} onClick={() => setTech(t.id)}
                  className={cn("rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors", tech === t.id ? "border-white bg-white text-kd-navy" : "border-white/25 text-white hover:border-white/60")}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <p className="mt-6 text-[13px] leading-relaxed text-kd-on-navy-muted">
              Coverage is Mitsubishi Heavy's figure for standard conditions. A top floor, a sunny wall or a crowded room needs more, so we check the room before you buy.
            </p>
          </div>
          <div className="p-5 md:p-8" aria-live="polite">
            {fits.length ? (
              <ul className="divide-y divide-kd-ink/10">
                {fits.map((x) => (
                  <li key={x.id} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-4 first:pt-0 last:pb-0 sm:grid-cols-[130px_1fr_auto]">
                    <img src={x.image} alt="" loading="lazy" className="col-span-2 h-auto w-40 rounded-lg bg-kd-soft p-2 sm:col-span-1 sm:w-full" />
                    <div className="min-w-0">
                      <p className="font-display text-lg font-extrabold leading-tight text-kd-ink">{x.model}</p>
                      <p className="mt-0.5 text-[14px] text-kd-body">
                        {x.ton} ton {mhiGroup(x).inverter ? "inverter" : "fixed speed"}, ISEER {x.iseer}
                      </p>
                      <div className="mt-2 flex items-center gap-2 text-[12.5px] text-kd-ink/65">
                        <span className="h-1.5 w-24 overflow-hidden rounded-full bg-kd-ink/10" aria-hidden="true">
                          <span className="block h-full rounded-full bg-kd-sky" style={{ width: `${(x.reach! / REACH_MAX) * 100}%` }} />
                        </span>
                        Air reaches {Math.round(x.reach!)} m
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-xl font-extrabold tabular-nums text-kd-ink">{inr(mhiPrice(x))}</p>
                      <a href={askFor(x)} target="_blank" rel="noopener noreferrer" aria-label={`Ask about ${x.model} on WhatsApp`} className="mt-1 inline-flex items-center gap-1.5 text-[14px] font-semibold text-kd-blue hover:underline">
                        <WhatsAppIcon className="h-3.5 w-3.5" aria-hidden="true" /> Ask
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[16px] text-kd-body">
                No single {tech === "fixed" ? "fixed-speed " : ""}wall split is listed for this area. Two smaller units, a cassette or a ductable may suit it better.{" "}
                <a href={whatsappLink(`Hi, my room is ${sqft} sq ft. Which Mitsubishi Heavy AC do you suggest?`)} target="_blank" rel="noopener noreferrer" className="font-semibold text-kd-blue underline underline-offset-4">
                  Ask us which
                </a>
                .
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Prices ───────────────────────────────────────────────────────────────── */

const Prices = () => {
  const [kind, setKind] = useState<MhiKind>("wall");
  const groups = MHI_GROUPS.filter((g) => g.kind === kind);
  return (
    <section id="prices" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          title={`${MHI_ON_SALE.length} models, priced`}
          lead="Our price is 12% below Mitsubishi Heavy's MRP. Both include 18% GST. Installation is extra."
        />
        <div className="mb-8 grid grid-cols-2 gap-2 md:grid-cols-4" role="group" aria-label="Type of AC">
          {MHI_KINDS.map((k) => (
            <button
              key={k.id} type="button" aria-pressed={kind === k.id} onClick={() => setKind(k.id)}
              className={cn("rounded-[12px] border px-4 py-3 text-left transition-colors", kind === k.id ? "border-kd-navy bg-kd-navy text-white" : "border-kd-ink/15 bg-white text-kd-ink hover:border-kd-ink/40")}
            >
              <span className="block font-display text-[16px] font-bold leading-tight">{k.label}</span>
              <span className={cn("mt-0.5 block text-[13px]", kind === k.id ? "text-kd-on-navy" : "text-kd-ink/60")}>from {inr(lowestOf(k.id))}</span>
            </button>
          ))}
        </div>
        <div className="space-y-6">
          {groups.map((g) => (
            <div key={g.id} className="grid overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white lg:grid-cols-[280px_1fr]">
              <div className="border-b border-kd-ink/10 p-5 lg:border-b-0 lg:border-r">
                <div className={cn("grid h-28 place-items-center rounded-[10px]", g.kind === "wall" && "bg-kd-soft px-3")}>
                  <img src={g.image} alt={g.name} loading="lazy" className="max-h-28 w-auto max-w-full object-contain" />
                </div>
                <h3 className="mt-4 font-display text-lg font-extrabold leading-tight text-kd-ink">{g.name}</h3>
                <p className="mt-1.5 text-[14px] leading-snug text-kd-body">{g.note}</p>
                <p className="mt-2 text-[12.5px] text-kd-ink/55">Price list of {g.list}</p>
              </div>
              <table className="w-full self-start text-left text-[15px] tabular-nums">
                <thead>
                  <tr className="border-b border-kd-ink/15 text-[13px] text-kd-ink/55">
                    <th scope="col" className="py-3 pl-5 pr-2 font-normal">Model</th>
                    <th scope="col" className="hidden px-2 py-3 font-normal sm:table-cell">Efficiency</th>
                    <th scope="col" className="hidden px-2 py-3 text-right font-normal sm:table-cell">MRP</th>
                    <th scope="col" className="px-2 py-3 text-right font-normal">Our price</th>
                    <th scope="col" className="py-3 pr-4"><span className="sr-only">Enquire</span></th>
                  </tr>
                </thead>
                <tbody>
                  {MHI_MODELS.filter((x) => x.group === g.id).map((x) => (
                    <tr key={x.id} id={x.id} className="scroll-mt-28 border-b border-kd-ink/10 last:border-0">
                      <th scope="row" className="py-3 pl-5 pr-2 font-normal">
                        <span className="font-display font-bold text-kd-ink">{x.model}</span>
                        {x.wifi && <Wifi className="ml-1.5 inline h-3.5 w-3.5 text-kd-blue" aria-label="Wi-Fi built in" />}
                        <span className="block text-[13px] text-kd-ink/60">
                          {x.ton} ton{x.range && ` (${x.range})`}{!x.soon && `, ${x.refrigerant}`}{x.phase === 3 && ", 3 phase"}
                        </span>
                      </th>
                      <td className="hidden px-2 py-3 text-[14px] sm:table-cell">
                        {x.iseer ? <>ISEER {x.iseer}</> : <span className="text-kd-ink/55">{x.star ? "" : "Ask us"}</span>}
                        {x.star && <span className="block text-[12.5px] text-kd-ink/60">{x.star} star ({x.starYear} label)</span>}
                      </td>
                      <td className={cn("hidden px-2 py-3 text-right text-kd-ink/60 sm:table-cell", !x.soon && "line-through")}>{inr(x.mrp)}</td>
                      <td className="px-2 py-3 text-right">
                        {x.soon ? (
                          <span className="text-[14px] text-kd-body">Coming soon</span>
                        ) : (
                          <>
                            <span className="font-display text-[17px] font-extrabold text-kd-ink">{inr(mhiPrice(x))}</span>
                            <span className="block text-[12px] text-kd-ink/60 line-through sm:hidden">{inr(x.mrp)}</span>
                          </>
                        )}
                      </td>
                      <td className="py-3 pl-1 pr-4 text-right">
                        <a href={askFor(x)} target="_blank" rel="noopener noreferrer" aria-label={`Ask about ${x.model} on WhatsApp`} className="inline-grid h-10 w-10 place-items-center rounded-full bg-kd-green/10 text-kd-green transition-colors hover:bg-kd-green hover:text-white">
                          <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
        <p className="mt-5 max-w-3xl text-[13px] leading-relaxed text-kd-ink/60">
          {kind === "wall"
            ? `Standard installation is ${inr(MHI_INSTALL)} on the Mitsubishi Heavy list. Star ratings marked 2025 come from last year's catalogue; check the label on the box for the current rating.`
            : `Every unit comes with a wireless remote. A wired remote is ${inr(MHI_WIRED_REMOTE)} at list price. Installation, piping and ducting are quoted after a site visit.`}{" "}
          Photos show the series and may differ slightly from the exact model.
        </p>
      </div>
    </section>
  );
};

/* ── KXZ VRF ──────────────────────────────────────────────────────────────── */

const Vrf = () => (
  <section id="vrf" className="scroll-mt-20 bg-kd-navy py-12 text-kd-on-navy md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        onDark
        title="KXZ VRF, for the whole building"
        lead="One outdoor system runs many indoor units, each with its own temperature. We design it to your drawings and quote it per project."
      />
      <ul className="grid gap-4 md:grid-cols-3">
        {KXZ.map((k) => (
          <li key={k.name} className="flex gap-4 rounded-[16px] bg-white p-5 text-kd-ink md:flex-col">
            <img src={k.image} alt={`Mitsubishi Heavy ${k.name} outdoor unit`} loading="lazy" className="h-28 w-24 flex-none object-contain md:h-52 md:w-full" />
            <div>
              <h3 className="font-display text-xl font-extrabold">{k.name}</h3>
              <p className="mt-1 font-semibold tabular-nums text-kd-blue">{k.hp}</p>
              <p className="text-[13px] tabular-nums text-kd-ink/60">{k.kw} cooling</p>
              <p className="mt-2 text-[15px] leading-snug text-kd-body">{k.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <dl className="mt-8 grid gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
        {KXZ_PIPE.map((p) => (
          <div key={p.label} className="flex flex-col-reverse">
            <dt className="mt-1 text-[14px] text-kd-on-navy-muted">{p.label}</dt>
            <dd className="font-display text-3xl font-extrabold text-white">{p.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-[13px] text-kd-on-navy-muted">Piping limits are maximums for KXZ2 and KXZ2 Plus. Micro KXZ has shorter limits, and running at 52 °C reduces them.</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <a href={whatsappLink("Hi, I'd like a quote for a Mitsubishi Heavy KXZ VRF system. I can send the floor plans.")} target="_blank" rel="noopener noreferrer" className={kdButton.primary}>
          <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Send your floor plans
        </a>
        <Link to="/products/vrv-system" className={kdButton.ghost}>
          Compare with Daikin VRV <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  </section>
);

/* ── Warranty ─────────────────────────────────────────────────────────────── */

const Warranty = () => (
  <section id="warranty" className="scroll-mt-20 py-12 md:py-24">
    <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
      <div>
        <h2 className="kd-display text-[clamp(1.75rem,3.8vw,3rem)] text-kd-ink">Up to 10 years on the compressor</h2>
        <ul className="mt-8 space-y-6">
          {MHI_WARRANTY.map((w) => (
            <li key={w.type}>
              <p className="font-semibold text-kd-ink">{w.type}</p>
              <div className="mt-2 flex h-8 text-[13px] font-semibold text-white" aria-hidden="true">
                <span className="rounded-l-md bg-kd-navy" style={{ width: "10%" }} />
                <span className="rounded-r-md bg-kd-blue" style={{ width: `${w.compressor * 10}%` }} />
              </div>
              <p className="mt-1.5 text-[14px] text-kd-body">
                {w.unit} year on the whole unit, then {w.compressor} more on the compressor{w.pcb > 0 && ` and ${w.pcb} more on the PCB`}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div className="self-start rounded-[16px] bg-kd-soft p-6 md:p-8">
        <h3 className="font-display text-xl font-extrabold text-kd-ink">To keep the extended years</h3>
        <ol className="mt-4 space-y-4 text-[15px] leading-relaxed text-kd-body">
          <li><strong className="text-kd-ink">Register within 15 days.</strong> Without it the warranty is void.</li>
          <li><strong className="text-kd-ink">Have it fitted and serviced by an authorised dealer.</strong> Work by anyone else ends the cover.</li>
          <li><strong className="text-kd-ink">Take two services a year from year two.</strong> These are paid. The first year includes two free services.</li>
        </ol>
      </div>
    </div>
  </section>
);

const Faq = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
      <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">Before you buy</h2>
      <div className="border-t-2 border-kd-ink">
        {MHI_FAQS.map((f) => (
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

const MitsubishiHeavy = () => {
  const jsonLd = useMemo(() => jsonLdString(buildMhiJsonLd()), []);
  const url = abs(MHI_PATH);
  return (
    <>
      <Helmet>
        <title>{MHI_META.title}</title>
        <meta name="description" content={MHI_META.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={MHI_META.title} />
        <meta property="og:description" content={MHI_META.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(MHI_META.ogImage)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={MHI_META.title} />
        <meta name="twitter:description" content={MHI_META.description} />
        <script type="application/ld+json">{jsonLd}</script>
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Finder />
          <Prices />
          <Vrf />
          <Warranty />
          <Faq />
          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">Tell us the room, we'll tell you the model</h2>
                  <p className="mt-3 max-w-xl text-kd-on-navy-muted">Send the room size, the floor it is on and a photo of the wall. We reply with a model, the price and what installation needs.</p>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={whatsappLink("Hi, I'd like help choosing a Mitsubishi Heavy AC. My room is")} target="_blank" rel="noopener noreferrer" className={kdButton.primary}>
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

export default MitsubishiHeavy;
