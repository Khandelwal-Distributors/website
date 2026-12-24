import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowDown, Phone, Plus, Wifi } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, SectionHeading, kdButton } from "@/components/kd";
import godrejLogo from "@/assets/brands/godrej-logo.jpg";
import {
  BEE_HOURS, GODREJ_COMPARE, GODREJ_FAQS, GODREJ_FEATURES, GODREJ_FRONTS, GODREJ_GROUPS, GODREJ_KINDS, GODREJ_MODELS,
  godrejImage, lowestPrice, modelsOf, type GodrejKind, type GodrejModel,
} from "@/data/godrej";
import { GODREJ_META, GODREJ_PATH, buildGodrejJsonLd } from "@/seo/godrej";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const askFor = (m: GodrejModel) =>
  whatsappLink(
    m.price
      ? `Hi, I'd like the Godrej ${m.model} (${m.ton} ton) at ${inr(m.price)}. Is it in stock?`
      : `Hi, what is your price for the Godrej ${m.model} (${m.ton} ton${m.finish ? `, ${m.finish}` : ""})? Is it in stock?`,
  );

/* ── Hero: pick a front panel ─────────────────────────────────────────────── */

const WALLS = [
  { id: "white", label: "White wall", bg: "#f4f3ef" },
  { id: "sand", label: "Sand wall", bg: "#dccbb0" },
  { id: "blue", label: "Blue-grey wall", bg: "#a9bcc8" },
  { id: "dark", label: "Dark wall", bg: "#3b4149" },
];

const Hero = () => {
  const [front, setFront] = useState(GODREJ_FRONTS[0]);
  const [wall, setWall] = useState(WALLS[1]);
  const dark = wall.id === "dark";
  return (
    <section className="border-b border-kd-ink/10 bg-kd-soft">
      <div className="container mx-auto px-4 py-8 md:py-14">
        <nav aria-label="Breadcrumb" className="kd-mono mb-6 text-[11px] text-kd-ink/55">
          <Link to="/" className="hover:text-kd-ink">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-kd-ink">Products</Link>
          <span className="mx-2">/</span>
          <span className="text-kd-blue">Godrej</span>
        </nav>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-14">
          <h1 className="kd-display text-[clamp(2.4rem,6.4vw,5rem)] text-kd-ink">
            Godrej ACs, <span className="text-kd-red">in teak, marble or white.</span>
          </h1>
          <div>
            <img src={godrejLogo} alt="Godrej" className="mb-4 h-12 w-auto rounded-md bg-white mix-blend-multiply" />
            <p className="text-base leading-relaxed text-kd-body md:text-lg">
              We supply and install the range in Bareilly: {GODREJ_MODELS.length} split, window, cassette and tower models, from {inr(lowestPrice())} with GST.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="#range" className={kdButton.primary}>
                See the range <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href={`tel:${SITE.phone.tel}`} className={kdButton.outline}>
                <Phone className="h-4 w-4" aria-hidden="true" /> {SITE.phone.display}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-[18px] border border-kd-ink/10 bg-white md:mt-12">
          <div className="relative grid h-56 place-items-center px-6 transition-colors duration-300 sm:h-72 md:h-[380px]" style={{ background: wall.bg }}>
            <img
              src={godrejImage(front.id)}
              alt={`Godrej ${front.series} split AC in ${front.label.toLowerCase()}`}
              width={900}
              height={296}
              className="h-auto w-full max-w-[680px] drop-shadow-[0_22px_18px_rgb(0_0_0/0.28)]"
            />
            <div className="absolute right-4 top-4 flex gap-2" role="group" aria-label="Wall colour">
              {WALLS.map((w) => (
                <button
                  key={w.id} type="button" title={w.label} aria-label={w.label} aria-pressed={wall.id === w.id} onClick={() => setWall(w)}
                  className={cn("h-8 w-8 rounded-full border-2 transition-transform", wall.id === w.id ? "scale-110 border-kd-orange" : dark ? "border-white/50" : "border-kd-ink/25")}
                  style={{ background: w.bg }}
                />
              ))}
            </div>
          </div>
          <div className="grid gap-5 p-5 md:p-6 lg:grid-cols-[260px_1fr_auto] lg:items-center">
            <div aria-live="polite">
              <p className="font-display text-xl font-extrabold leading-tight text-kd-ink">{front.label}</p>
              <p className="mt-0.5 text-[14px] text-kd-body">{front.series}, {front.sizes}</p>
            </div>
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="Front panel">
              {GODREJ_FRONTS.map((f) => (
                <button
                  key={f.id} type="button" title={f.label} aria-label={`${f.label}, ${f.series}`} aria-pressed={front.id === f.id} onClick={() => setFront(f)}
                  className={cn("h-11 w-11 rounded-[10px] border border-kd-ink/20 outline outline-2 outline-offset-2 transition-[outline-color]", front.id === f.id ? "outline-kd-blue" : "outline-transparent hover:outline-kd-ink/30")}
                  style={{ background: f.swatch }}
                />
              ))}
            </div>
            <a href={whatsappLink(`Hi, what is your price for the Godrej ${front.series} split AC in ${front.label}?`)} target="_blank" rel="noopener noreferrer" className={kdButton.outline}>
              <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Ask the price
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Range ────────────────────────────────────────────────────────────────── */

const Range = () => {
  const [kind, setKind] = useState<GodrejKind>("split");
  const [ton, setTon] = useState<number | null>(null);
  const [priced, setPriced] = useState(false);
  const sizes = [...new Set(modelsOf(kind).map((m) => m.ton))].sort((a, b) => a - b);
  const shown = modelsOf(kind).filter((m) => (ton === null || m.ton === ton) && (!priced || m.price));
  const groups = GODREJ_GROUPS.filter((g) => g.kind === kind && shown.some((m) => m.group === g.id));
  const chip = (on: boolean) =>
    cn("rounded-full border px-3.5 py-1.5 text-[14px] font-semibold tabular-nums transition-colors", on ? "border-kd-navy bg-kd-navy text-white" : "border-kd-ink/20 bg-white text-kd-ink hover:border-kd-ink/50");
  return (
    <section id="range" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading title="The whole range" lead="Our prices include GST. Installation is extra." />
        <div className="mb-4 grid grid-cols-2 gap-2 md:grid-cols-4" role="group" aria-label="Type of AC">
          {GODREJ_KINDS.map((k) => (
            <button
              key={k.id} type="button" aria-pressed={kind === k.id} onClick={() => { setKind(k.id); setTon(null); }}
              className={cn("rounded-[12px] border px-4 py-3 text-left transition-colors", kind === k.id ? "border-kd-navy bg-kd-navy text-white" : "border-kd-ink/15 bg-white text-kd-ink hover:border-kd-ink/40")}
            >
              <span className="block font-display text-[16px] font-bold leading-tight">{k.label}</span>
              <span className={cn("mt-0.5 block text-[13px]", kind === k.id ? "text-kd-on-navy" : "text-kd-ink/60")}>{modelsOf(k.id).length} models, from {inr(lowestPrice(k.id))}</span>
            </button>
          ))}
        </div>
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Size">
            <button type="button" aria-pressed={ton === null} onClick={() => setTon(null)} className={chip(ton === null)}>All sizes</button>
            {sizes.map((s) => (
              <button key={s} type="button" aria-pressed={ton === s} onClick={() => setTon(s)} className={chip(ton === s)}>{s} ton</button>
            ))}
          </div>
          <label className="flex cursor-pointer items-center gap-2 py-1.5 text-[14px] text-kd-ink md:ml-auto">
            <input type="checkbox" checked={priced} onChange={(e) => setPriced(e.target.checked)} className="h-4 w-4 accent-[hsl(var(--kd-blue))]" />
            Only models with a price
          </label>
        </div>
        <div className="space-y-6">
          {groups.map((g) => (
            <div key={g.id} id={g.id} className="grid scroll-mt-28 overflow-hidden rounded-[16px] border border-kd-ink/10 bg-white lg:grid-cols-[280px_1fr]">
              <div className="border-b border-kd-ink/10 p-5 lg:border-b-0 lg:border-r">
                {g.image && (
                  <div className="grid h-32 place-items-center rounded-[10px] bg-kd-soft p-3">
                    <img src={godrejImage(g.image)} alt={`Godrej ${g.name}`} loading="lazy" className="max-h-[104px] w-auto max-w-full object-contain" />
                  </div>
                )}
                <h3 className={cn("font-display text-lg font-extrabold leading-tight text-kd-ink", g.image && "mt-4")}>{g.name}</h3>
                <p className="mt-1.5 text-[14px] leading-snug text-kd-body">{g.note}</p>
              </div>
              <table className="w-full self-start text-left text-[15px] tabular-nums">
                <thead>
                  <tr className="border-b border-kd-ink/15 text-[13px] text-kd-ink/55">
                    <th scope="col" className="py-3 pl-5 pr-2 font-normal">Model</th>
                    <th scope="col" className="hidden px-2 py-3 font-normal sm:table-cell">Efficiency</th>
                    <th scope="col" className="hidden px-2 py-3 text-right font-normal md:table-cell">Units a year</th>
                    <th scope="col" className="hidden px-2 py-3 text-right font-normal sm:table-cell">MRP</th>
                    <th scope="col" className="px-2 py-3 text-right font-normal">Our price</th>
                    <th scope="col" className="py-3 pr-4"><span className="sr-only">Enquire</span></th>
                  </tr>
                </thead>
                <tbody>
                  {shown.filter((m) => m.group === g.id).map((m) => (
                    <tr key={m.id} className="border-b border-kd-ink/10 last:border-0">
                      <th scope="row" className="py-3 pl-5 pr-2 font-normal">
                        <span className="font-display font-bold text-kd-ink">{m.model}</span>
                        {m.smart && <Wifi className="ml-1.5 inline h-3.5 w-3.5 text-kd-blue" aria-label="App control" />}
                        <span className="block text-[13px] text-kd-ink/60">
                          {[`${m.ton} ton`, m.finish, m.note].filter(Boolean).join(", ")}
                          <span className="sm:hidden">, {m.star} star</span>
                        </span>
                      </th>
                      <td className="hidden px-2 py-3 text-[14px] sm:table-cell">
                        {m.star} star
                        {m.iseer && <span className="block text-[12.5px] text-kd-ink/60">ISEER {m.iseer}</span>}
                      </td>
                      <td className="hidden px-2 py-3 text-right text-[14px] md:table-cell">{m.units?.toLocaleString("en-IN") ?? ""}</td>
                      <td className="hidden whitespace-nowrap px-2 py-3 text-right text-kd-ink/60 line-through sm:table-cell">{m.mrp && inr(m.mrp)}</td>
                      <td className="whitespace-nowrap px-2 py-3 text-right">
                        {m.price ? (
                          <>
                            <span className="font-display text-[17px] font-extrabold text-kd-ink">{inr(m.price)}</span>
                            {m.mrp && <span className="block text-[12px] text-kd-ink/60 line-through sm:hidden">{inr(m.mrp)}</span>}
                          </>
                        ) : <span className="text-[14px] text-kd-ink/60">Ask us</span>}
                      </td>
                      <td className="py-3 pl-1 pr-4 text-right">
                        <a href={askFor(m)} target="_blank" rel="noopener noreferrer" aria-label={`Ask about ${m.model} on WhatsApp`} className="inline-grid h-10 w-10 place-items-center rounded-full bg-kd-green/10 text-kd-green transition-colors hover:bg-kd-green hover:text-white">
                          <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
          {!groups.length && <p className="text-[16px] text-kd-body">We have no listed price in this size. Untick the box to see them all.</p>}
        </div>
        <p className="mt-5 max-w-3xl text-[13px] leading-relaxed text-kd-ink/60">
          Units a year are Godrej's figures at {BEE_HOURS.toLocaleString("en-IN")} hours of use. Stars are as shown on Godrej's website; check the label on the box. Photos show the series and may differ slightly from the exact model.
        </p>
      </div>
    </section>
  );
};

/* ── Running cost ─────────────────────────────────────────────────────────── */

const Running = () => {
  const [hours, setHours] = useState(8);
  const [tariff, setTariff] = useState(7);
  const DAYS = 200;
  const rows = GODREJ_COMPARE.map((m) => {
    const units = (m.units! * hours * DAYS) / BEE_HOURS;
    return { m, units, cost: units * tariff };
  });
  const max = Math.max(...rows.map((r) => r.cost));
  const five = rows[3];
  const three = rows[1];
  const saving = three.cost - five.cost;
  const extra = five.m.price! - three.m.price!;
  return (
    <section id="running-cost" className="scroll-mt-20 bg-kd-navy py-12 text-kd-on-navy md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading onDark title="Is 5 star worth it?" lead="Four 1.5 ton Godrej splits. Set your hours and your rate to see a year's electricity for each." />
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <div className="space-y-7">
            <div>
              <label htmlFor="g-hours" className="flex items-baseline justify-between text-[15px]">Hours a day <strong className="font-display text-2xl text-white">{hours}</strong></label>
              <input id="g-hours" type="range" min={2} max={20} step={1} value={hours} onChange={(e) => setHours(Number(e.target.value))} className="mt-2 w-full accent-[hsl(var(--kd-orange))]" />
            </div>
            <div>
              <label htmlFor="g-rate" className="flex items-baseline justify-between text-[15px]">Rate per unit <strong className="font-display text-2xl text-white">₹{tariff}</strong></label>
              <input id="g-rate" type="range" min={4} max={12} step={0.5} value={tariff} onChange={(e) => setTariff(Number(e.target.value))} className="mt-2 w-full accent-[hsl(var(--kd-orange))]" />
            </div>
            <p className="rounded-[14px] bg-white/10 p-5 text-[16px] leading-relaxed text-white" aria-live="polite">
              The 5 star {five.m.model} saves about <strong>{inr(saving)} a year</strong> over the 3 star {three.m.model}. It costs {inr(extra)} more, so it pays that back in about <strong>{(extra / saving).toFixed(1)} years</strong>.
            </p>
          </div>
          <ul className="space-y-6">
            {rows.map(({ m, units, cost }) => (
              <li key={m.id}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[15px]"><strong className="font-display text-white">{m.star} star {m.model.startsWith("HFC") ? "fixed speed" : "inverter"}</strong>, {m.model}</span>
                  <span className="font-display text-xl font-extrabold tabular-nums text-white">{inr(cost)}</span>
                </div>
                <div className="mt-2 h-4 rounded-r-[4px] bg-white/10" aria-hidden="true">
                  <div className="h-full rounded-r-[4px] bg-kd-sky transition-[width] duration-300" style={{ width: `${(cost / max) * 100}%` }} />
                </div>
                <p className="mt-1 text-[13px] tabular-nums text-kd-on-navy-muted">{Math.round(units).toLocaleString("en-IN")} units a year, our price {inr(m.price!)}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 max-w-3xl text-[13px] leading-relaxed text-kd-on-navy-muted">
          An estimate for {DAYS} days a year, scaled from Godrej's {BEE_HOURS.toLocaleString("en-IN")}-hour figures. Rated cooling runs from {Math.min(...GODREJ_COMPARE.map((m) => m.watts!)).toLocaleString("en-IN")} to {Math.max(...GODREJ_COMPARE.map((m) => m.watts!)).toLocaleString("en-IN")} W across the four.
        </p>
      </div>
    </section>
  );
};

/* ── Features and warranty ────────────────────────────────────────────────── */

const Features = () => (
  <section id="features" className="scroll-mt-20 py-12 md:py-24">
    <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
      <div>
        <h2 className="kd-display text-[clamp(1.75rem,3.8vw,3rem)] text-kd-ink">What the features do</h2>
        <dl className="mt-6 divide-y divide-kd-ink/10 border-t border-kd-ink/10">
          {GODREJ_FEATURES.map((f) => (
            <div key={f.name} className="grid gap-1 py-4 sm:grid-cols-[190px_1fr] sm:gap-6">
              <dt className="font-display font-bold leading-snug text-kd-ink">
                {f.name}
                <span className="block font-sans text-[13px] font-normal text-kd-ink/60">{f.where}</span>
              </dt>
              <dd className="text-[15px] leading-relaxed text-kd-body">{f.text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div id="warranty" className="scroll-mt-24 self-start rounded-[16px] bg-kd-soft p-6 md:p-8">
        <h2 className="font-display text-2xl font-extrabold leading-tight text-kd-ink">5 years on everything, for home buyers</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-kd-body">Godrej gives a free 5-year comprehensive warranty on home split ACs. To get it:</p>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-[15px] leading-relaxed text-kd-body marker:font-bold marker:text-kd-ink">
          <li>Buy as an individual or retail customer.</li>
          <li>Have it installed by a Godrej-authorised service provider.</li>
          <li>Register on Godrej's website within 30 days.</li>
        </ol>
        <p className="mt-5 border-t border-kd-ink/10 pt-5 text-[15px] leading-relaxed text-kd-body">
          The compressor is covered for 10 years on inverter splits and window ACs, and 5 years on tower ACs and the 1.5 ton fixed-speed split. Cassette cover varies by model, so ask us.
        </p>
      </div>
    </div>
  </section>
);

const Faq = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
      <h2 className="kd-display text-[clamp(1.75rem,3.6vw,2.5rem)]">Before you buy</h2>
      <div className="border-t-2 border-kd-ink">
        {GODREJ_FAQS.map((f) => (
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

const Godrej = () => {
  const jsonLd = useMemo(() => jsonLdString(buildGodrejJsonLd()), []);
  const url = abs(GODREJ_PATH);
  return (
    <>
      <Helmet>
        <title>{GODREJ_META.title}</title>
        <meta name="description" content={GODREJ_META.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={GODREJ_META.title} />
        <meta property="og:description" content={GODREJ_META.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(GODREJ_META.ogImage)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={GODREJ_META.title} />
        <meta name="twitter:description" content={GODREJ_META.description} />
        <script type="application/ld+json">{jsonLd}</script>
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Range />
          <Running />
          <Features />
          <Faq />
          <section className="py-12 md:py-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">Tell us the room, we'll tell you the model</h2>
                  <p className="mt-3 max-w-xl text-kd-on-navy-muted">Send the room size, the floor it is on and a photo of the wall. We reply with a model, the price and what installation needs.</p>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={whatsappLink("Hi, I'd like help choosing a Godrej AC. My room is")} target="_blank" rel="noopener noreferrer" className={kdButton.primary}>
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

export default Godrej;
