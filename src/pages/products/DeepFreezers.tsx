import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SectionHeading, kdButton } from "@/components/kd";
import { Crumbs, EnquirePanel, FaqSection, PageHead, Pill, Price, Slider, SpecTable } from "@/components/range";
import { COMBI, COUNTER, CURVED, FLAT, FZ_FAQS, FZ_IMG, GLYCOL, GOODS, HARD, KINDS, MILK, MORE_COMBI, MORE_CURVED, MORE_HARD, MORE_VISI, SCOOP, UNIT_COUNT, UPRIGHT, VISI, VISI_BIRLA, WHEELS, mm, type Good, type More, type Unit } from "@/data/freezers";
import { FZ_META, buildFreezersJsonLd } from "@/seo/freezers";
import { cn } from "@/lib/utils";

const fmt = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
const img = (n: string) => `${FZ_IMG}/${n}.webp`;
const temp = (n: number) => `${n < 0 ? "−" : ""}${Math.abs(n)}`;

/* ── Hero: every cabinet on one temperature scale ────────────────────────── */

const MIN = -40;
const MAX = 12;
const pos = (t: number) => ((t - MIN) / (MAX - MIN)) * 100;
const TICKS = [-40, -30, -20, -10, 0, 10];

const Thermometer = () => {
  const [good, setGood] = useState<Good | null>(null);
  return (
    <div>
      <p className="mb-3 font-display text-lg font-bold text-kd-ink">What will you keep in it?</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="What you store">
        {GOODS.map((g) => (
          <Pill key={g} on={good === g} onClick={() => setGood(good === g ? null : g)}>{g}</Pill>
        ))}
      </div>
      <div className="mt-6">
        <div className="relative ml-[128px] h-5 text-[12px] tabular-nums text-kd-body sm:ml-[210px]" aria-hidden="true">
          {TICKS.map((t) => (
            <span key={t} className="absolute -translate-x-1/2" style={{ left: `${pos(t)}%` }}>{temp(t)}°</span>
          ))}
        </div>
        <ul>
          {KINDS.map((k) => {
            const on = !good || k.goods.includes(good);
            const chill = k.range[0] >= 0;
            return (
              <li key={k.name}>
                <a href={k.href} className={cn("group grid grid-cols-[128px_1fr] items-center transition-opacity sm:grid-cols-[210px_1fr]", !on && "opacity-25")}>
                  <span className="flex items-center gap-3 pr-2">
                    <img src={img(k.img)} alt="" width={56} height={48} className="hidden h-12 w-14 object-contain sm:block" />
                    <span className="text-[13px] font-semibold leading-tight text-kd-ink group-hover:text-kd-blue sm:text-[15px]">{k.name}</span>
                  </span>
                  <span className="relative block h-14 border-l border-kd-ink/10">
                    {TICKS.map((t) => (
                      <i key={t} className={cn("absolute inset-y-0 w-px", t === 0 ? "bg-kd-ink/50" : "bg-kd-ink/10")} style={{ left: `${pos(t)}%` }} aria-hidden="true" />
                    ))}
                    <i className={cn("absolute top-1/2 h-4 -translate-y-1/2 rounded-full", chill ? "bg-kd-sky" : "bg-kd-blue")} style={{ left: `${pos(k.range[0])}%`, width: `${pos(k.range[1]) - pos(k.range[0])}%` }} aria-hidden="true" />
                    <span
                      className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap bg-white px-0.5 text-[12px] tabular-nums text-kd-body"
                      style={chill ? { right: `calc(${100 - pos(k.range[0])}% + 8px)` } : { left: `calc(${pos(k.range[1])}% + 8px)` }}
                    >
                      {temp(k.range[0])} to {temp(k.range[1])} °C
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

const Hero = () => (
  <section className="border-b border-kd-ink/10 bg-gradient-to-b from-kd-soft to-white">
    <div className="container mx-auto grid gap-10 px-4 pb-12 pt-8 md:pb-16 md:pt-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
      <div className="self-center">
        <Crumbs name="Deep Freezers & Visi Coolers" />
        <h1 className="kd-display text-[clamp(2.3rem,5.4vw,4.25rem)] text-kd-ink">Deep freezers and visi coolers for shops that sell cold.</h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-kd-body md:text-lg">
          {UNIT_COUNT} models from Elanpro and Birla Aircon, from a 9 litre barista fridge to a 1,500 litre three-door cooler. We supply grocers, dairies, ice cream parlours and hotels in Bareilly, Rohilkhand and West UP.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#visi" className={kdButton.dark}>Visi coolers</a>
          <a href="#glass-top" className={kdButton.outline}>Deep freezers</a>
          <a href="#glycol" className={kdButton.outline}>Glycol freezers</a>
        </div>
      </div>
      <Thermometer />
    </div>
  </section>
);

/* ── Visi coolers ────────────────────────────────────────────────────────── */

const row = (u: Unit, kind: string, cells: React.ReactNode[]) => ({ id: u.id, name: `${u.brand} ${u.model} ${kind}`, head: u.model, cells });

/** Models with a price but no published measurements. */
const MoreSizes = ({ title, list }: { title: string; list: More[] }) => (
  <div className="mt-6">
    <h4 className="font-display text-lg font-bold text-kd-ink">{title}</h4>
    <ul className="mt-2 grid gap-x-10 sm:grid-cols-2">
      {list.map((u) => (
        <li key={u.id} className="flex items-baseline justify-between gap-4 border-b border-kd-ink/10 py-2 text-[14px]">
          <span><strong className="font-display text-kd-ink">{u.model}</strong> <span className="text-kd-body">{u.type.replace(" glass door", " door").split(" ").slice(0, 2).join(" ").toLowerCase()}</span></span>
          <Price id={u.id} name={`Elanpro ${u.model}`} />
        </li>
      ))}
    </ul>
    <p className="mt-2 text-[13px] text-kd-body">Elanpro's catalogue doesn't give measurements for these yet. Ask us for the size before you order.</p>
  </div>
);

/** The real cabinets side by side at the same scale. */
const Lineup = () => {
  const shown = VISI.filter((u) => u.img && u.model !== "ECG 405");
  return (
    <ul className="-mx-4 flex items-end gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:gap-6 md:px-0" aria-label="Elanpro visi coolers, to scale">
      {shown.map((u) => (
        <li key={u.id} className="flex-none text-center lg:flex-1">
          <img src={u.img} alt={`${u.brand} ${u.model} ${u.litres} litre visi cooler`} loading="lazy" style={{ height: `${u.dims![2] / 7.4}px` }} className="mx-auto w-auto max-w-none object-contain" />
          <p className="mt-2 font-display font-bold tabular-nums text-kd-ink">{fmt(u.litres)} L</p>
        </li>
      ))}
    </ul>
  );
};

const Visi = () => (
  <section id="visi" className="scroll-mt-20 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading title="Visi coolers, 200 to 1,500 litres" lead="Glass doors, shelves you can move and light inside. Elanpro's hold 2 to 10 °C in a shop as hot as 40 °C." />
      <Lineup />
      <div className="mt-12 grid gap-14 xl:grid-cols-2 xl:gap-12">
        <div className="min-w-0">
          <h3 className="mb-3 font-display text-2xl font-extrabold text-kd-ink">Elanpro ECG</h3>
          <SpecTable caption="Elanpro ECG visi coolers" columns={["Model", "Litres", "Doors", "Shelves", "Power", "W × D × H, mm"]} rows={VISI.map((u) => row(u, "visi cooler", [fmt(u.litres), u.doors, u.shelves, `${u.watts} W`, mm(u.dims)]))} />
          <MoreSizes title="More ECG models" list={MORE_VISI} />
        </div>
        <div id="visi-birla" className="min-w-0 scroll-mt-24">
          <h3 className="mb-3 font-display text-2xl font-extrabold text-kd-ink">Birla Aircon</h3>
          <SpecTable caption="Birla Aircon visi coolers" columns={["Model", "Litres", "Canopy", "Doors", "Shelves", "W × D × H, mm"]} rows={VISI_BIRLA.map((u) => row(u, "visi cooler", [fmt(u.litres), u.note ? "Yes" : "No", u.doors, u.shelves, mm(u.dims)]))} />
          <p className="mt-3 text-[14px] text-kd-body">A canopy is the lit panel above the door for your shop or brand name. Doors close by themselves and the cabinet is on wheels.</p>
        </div>
      </div>
      <div className="mt-10 grid grid-cols-3 gap-4 md:max-w-3xl md:gap-10">
        {[
          { f: "birla-visi-500", t: "Birla without canopy" },
          { f: "birla-visic-525", t: "Birla with canopy" },
          { f: "birla-visic-1000", t: "Birla two-door with canopy" },
        ].map((x) => (
          <figure key={x.f}>
            <img src={img(x.f)} alt={`${x.t} visi cooler`} loading="lazy" className="h-48 w-full object-contain md:h-72" />
            <figcaption className="mt-2 text-center text-[13px] text-kd-body">{x.t}</figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-16 grid gap-12 border-t border-kd-ink/15 pt-12 lg:grid-cols-2 lg:gap-16">
        <div id="countertop" className="min-w-0 scroll-mt-24">
          <div className="flex items-end gap-5">
            <img src={img("elanpro-ecg-105")} alt="Elanpro ECG 105 countertop cooler" loading="lazy" className="h-36 w-auto object-contain" />
            <div>
              <h3 className="font-display text-2xl font-extrabold text-kd-ink">For the counter</h3>
              <p className="mt-1 text-[15px] text-kd-body">24 to 105 cans beside the till.</p>
            </div>
          </div>
          <SpecTable className="mt-4" caption="Elanpro countertop coolers" columns={["Model", "Litres", "Cans", "Power", "W × D × H, mm"]} rows={COUNTER.map((u) => row(u, "countertop cooler", [u.litres, u.cans, `${u.watts} W`, u.note ? "Ø451 × 925" : mm(u.dims)]))} />
        </div>
        <div id="milk" className="min-w-0 scroll-mt-24">
          <div className="flex items-end gap-5">
            <img src={img("elanpro-mc-205g")} alt="Elanpro MC 205G milk cooler" loading="lazy" className="h-36 w-auto object-contain" />
            <div>
              <h3 className="font-display text-2xl font-extrabold text-kd-ink">For milk</h3>
              <p className="mt-1 text-[15px] text-kd-body">Chest coolers at 2 to 8 °C, and a 9 litre fridge that sits beside a coffee machine.</p>
            </div>
          </div>
          <SpecTable className="mt-4" caption="Elanpro milk coolers" columns={["Model", "Litres", "Electricity", "W × D × H, mm"]} rows={MILK.map((u) => row(u, "milk cooler", [u.litres, u.kwh ? `${u.kwh} kWh a year` : u.watts ? `${u.watts} W` : "–", mm(u.dims)]))} />
        </div>
      </div>
    </div>
  </section>
);

/* ── Chest freezers with running cost ────────────────────────────────────── */

const Stars = ({ n }: { n: number }) => <span className="whitespace-nowrap">{n} star</span>;

const Chest = () => {
  const [tariff, setTariff] = useState(8);
  const cells = (u: Unit) => [u.litres, <Stars key="s" n={u.stars!} />, fmt(u.kwh!), <strong key="c" className="text-kd-ink">₹{fmt((u.kwh! * tariff) / 12)}</strong>, mm(u.dims)];
  const cols = ["Model", "Litres", "Rating", "kWh a year", "Power bill a month", "W × D × H, mm"];
  return (
    <section id="glass-top" className="scroll-mt-20 border-t border-kd-ink/10 py-12 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
          <SectionHeading className="mb-0 md:mb-0" title="Deep freezers, with the monthly bill" lead="Glass tops sell and hard tops store. The energy label shows how much that glass costs you: set your tariff and compare." />
          <div className="rounded-[14px] bg-kd-soft p-5 text-kd-ink">
            <Slider label="Your electricity rate" value={tariff} display={`₹${tariff.toFixed(1)} a unit`} min={5} max={14} step={0.5} onChange={setTariff} />
            <p className="mt-2 text-[13px] text-kd-body">Bill = labelled kWh a year × your rate ÷ 12. A hot shop or frequent opening uses more.</p>
          </div>
        </div>

        {[
          { h: "Flat glass top", t: "Sliding glass lids and castors, −16 to −24 °C. All five are 5 star.", f: "elanpro-ekg-505-ag", list: FLAT, k: "glass top freezer" },
          { h: "Curved glass top", t: "The sloped glass faces the customer, so packs are seen from the aisle. −16 to −24 °C.", f: "elanpro-ekg-626-dlg", list: CURVED, k: "curved glass freezer", more: MORE_CURVED },
          { h: "Hard top, freezer or cooler", t: "Switches between 2 to 8 °C and −18 to −25 °C. Rated for a 43 °C room.", f: "elanpro-ef-555-g", list: HARD, k: "hard top freezer", id: "hard-top", more: MORE_HARD },
        ].map((g) => (
          <div key={g.h} id={g.id} className="mt-12 grid scroll-mt-24 gap-6 border-t border-kd-ink/15 pt-8 lg:grid-cols-[0.7fr_1.6fr] lg:gap-12">
            <div>
              <h3 className="font-display text-2xl font-extrabold text-kd-ink">{g.h}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-kd-body">{g.t}</p>
              <img src={img(g.f)} alt={`Elanpro ${g.h.toLowerCase()} deep freezer`} loading="lazy" className="mt-4 h-40 w-full object-contain object-left" />
            </div>
            <div className="min-w-0">
              <SpecTable caption={`Elanpro ${g.h} freezers`} columns={cols} rows={g.list.map((u) => row(u, g.k, cells(u)))} />
              {g.more && <MoreSizes title="More models" list={g.more} />}
            </div>
          </div>
        ))}
        <p id="combi" className="mt-8 max-w-3xl scroll-mt-24 text-[16px] leading-relaxed text-kd-body">
          <strong className="text-kd-ink">Need both at once?</strong> Elanpro's combi chests keep a freezer side and a cooler side:{" "}
          {COMBI.map((u, i) => (
            <span key={u.id}>{i > 0 && ", and "}{u.model} with {u.note?.replace(",", " and")} (<Price id={u.id} name={`Elanpro ${u.model} combi freezer`} className="text-[15px]" />)</span>
          ))}. Also in the range:{" "}
          {MORE_COMBI.map((u, i) => (
            <span key={u.id}>{i > 0 && (i === MORE_COMBI.length - 1 ? " and " : ", ")}{u.model.replace(" combi", "")} (<Price id={u.id} name={`Elanpro ${u.model} freezer`} className="text-[15px]" />)</span>
          ))}.
        </p>
      </div>
    </section>
  );
};

/* ── Glycol ──────────────────────────────────────────────────────────────── */

const GlycolSection = () => (
  <section id="glycol" className="kd-grid-bg scroll-mt-20 py-12 text-kd-on-navy md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading onDark title="Glycol freezers for places with power cuts" lead="Glycol in the walls freezes while the power is on, then keeps the stock cold when it goes. For ice cream, meat and frozen food in towns with long cuts. From Birla Aircon, with stainless steel lids." />
      <div className="grid gap-5 lg:grid-cols-2">
        {GLYCOL.map((g) => (
          <article key={g.id} className="rounded-[18px] bg-white p-5 text-kd-ink md:p-7">
            <img src={g.img} alt={`Birla Aircon ${g.litres} litre glycol deep freezer`} loading="lazy" className="h-48 w-full object-contain md:h-60" />
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-display text-3xl font-extrabold">{g.litres} litres</h3>
              <Price id={g.id} name={`Birla Aircon ${g.litres} L glycol freezer`} className="text-[15px]" />
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-x-6 text-[14px] sm:grid-cols-3">
              {[["Temperature", g.temp], ["Volume", `${g.cft} cu ft`], ["Power", `${g.watts} W, ${g.amps} A`], ["W × D × H, mm", mm(g.dims)], ["Refrigerant", "R404A"], ["Stabilizer", g.stabilizer]].map(([k, v]) => (
                <div key={k} className="border-t border-kd-ink/10 py-2.5">
                  <dt className="text-[13px] text-kd-body">{k}</dt>
                  <dd className="font-semibold tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* ── Ice cream: upright, scooping, wheels ────────────────────────────────── */

const IceCream = () => (
  <section id="ice-cream" className="scroll-mt-20 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading title="For ice cream parlours and carts" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SCOOP.map((u) => (
          <figure key={u.id}>
            <img src={u.img} alt={`Elanpro ${u.model} ice cream display`} loading="lazy" className="h-52 w-full object-contain md:h-64" />
            <figcaption className="mt-3 border-t border-kd-ink/15 pt-3">
              <span className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-display text-lg font-extrabold text-kd-ink">{u.model}</span>
                <Price id={u.id} name={`Elanpro ${u.model}`} />
              </span>
              <span className="mt-1 block text-[14px] text-kd-body">{u.litres} L. {u.note}. {mm(u.dims)} mm.</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div id="visi-freezers" className="mt-16 grid scroll-mt-24 gap-6 border-t border-kd-ink/15 pt-10 lg:grid-cols-[0.7fr_1.6fr] lg:gap-12">
        <div>
          <h3 className="font-display text-2xl font-extrabold text-kd-ink">Upright visi freezers</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-kd-body">A frozen aisle on a small floor. Heated triple glass stays clear and the cabinet defrosts itself. Rated for a 32 °C room, so keep it in air conditioning.</p>
          <img src={img("elanpro-efgv-1000")} alt="Elanpro EFGV 1000 two-door upright visi freezer" loading="lazy" className="mt-4 h-60 w-full object-contain object-left" />
        </div>
        <SpecTable className="min-w-0 self-center" caption="Elanpro EFGV visi freezers" columns={["Model", "Litres", "Doors", "Shelves", "Power", "W × D × H, mm"]} rows={UPRIGHT.map((u) => row(u, "visi freezer", [fmt(u.litres), u.doors, u.shelves, `${fmt(u.watts!)} W`, mm(u.dims)]))} />
      </div>

      <div id="wheels" className="mt-16 grid scroll-mt-24 gap-6 border-t border-kd-ink/15 pt-10 lg:grid-cols-[0.7fr_1.6fr] lg:gap-12">
        <div>
          <h3 className="font-display text-2xl font-extrabold text-kd-ink">Freezers on wheels</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-kd-body">Freeze it overnight, then sell from a cart through the day. Birla's cabinet has its own wheels. Elanpro's box fits a cart or e-rickshaw.</p>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <img src={img("birla-fow-205")} alt="Birla Aircon freezer on wheels" loading="lazy" className="h-36 w-full object-contain" />
            <img src={img("elanpro-pcf-200")} alt="Elanpro PCF 200 freezer fitted on an ice cream e-rickshaw" loading="lazy" className="h-36 w-full object-contain" />
          </div>
        </div>
        <SpecTable className="min-w-0 self-center" caption="Freezers on wheels" columns={["Model", "Brand", "Litres", "Temperature", "Lids", "W × D × H, mm"]} rows={WHEELS.map((u) => ({ id: u.id, name: `${u.brand} ${u.model}`, head: u.brand === "Birla Aircon" ? `Birla ${u.litres} L` : u.model, cells: [u.brand, u.litres, u.temp, u.doors, mm(u.dims)] }))} />
      </div>
      <p className="mt-10 max-w-3xl text-[16px] leading-relaxed text-kd-body">
        Fitting out a kitchen, bakery or bar? See <Link to="/products/commercial-kitchen-refrigeration" className="font-semibold text-kd-blue hover:underline">commercial kitchen refrigeration</Link> for upright chillers, prep tables, ice machines and cake displays. For anything larger than a 1,500 litre cabinet, see <Link to="/products/cold-room" className="font-semibold text-kd-blue hover:underline">walk-in cold rooms</Link>.
      </p>
    </div>
  </section>
);

const DeepFreezers = () => {
  const jsonLd = useMemo(buildFreezersJsonLd, []);
  return (
    <>
      <PageHead meta={FZ_META} jsonLd={jsonLd} />
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Visi />
          <Chest />
          <GlycolSection />
          <IceCream />
          <FaqSection title="Freezer and visi cooler questions" faqs={FZ_FAQS} />
          <EnquirePanel title="Opening a shop or adding a cabinet?" text="Tell us what you sell and the space you have. We suggest the cabinet, the stabilizer and a delivery date, with a price for each." message="Hi, I need a deep freezer / visi cooler for my shop. I will store: " />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default DeepFreezers;
