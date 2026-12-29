import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BlueprintPanel, DashList, SectionHeading, kdButton } from "@/components/kd";
import { Crumbs, EnquirePanel, FaqSection, PageHead, Pill, Price, Slider, SpecTable } from "@/components/range";
import { ATLANTIS, ATLANTIS_HOT, BIRLA_COLD, BIRLA_FILTERS, BIRLA_HOT, BIRLA_LINES, BIRLA_PRICED, CLASSES, ELANPRO_ESS, ELANPRO_WC, USHA_COOLERS, USHA_DISPENSERS, WC_FAQS, WC_IMG, lineId, lineModel, mm, pickCooler, type Form } from "@/data/water-coolers";
import { RATES } from "@/data/rates";
import { WC_META, buildWaterCoolersJsonLd } from "@/seo/water-coolers";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const fmt = (n: number) => n.toLocaleString("en-IN");

/* ── Hero: how many glasses in the busiest hour ──────────────────────────── */

const PLACES = [
  { name: "School", people: 300, glasses: 1 },
  { name: "Factory", people: 150, glasses: 2 },
  { name: "Office", people: 60, glasses: 1 },
  { name: "Hospital", people: 200, glasses: 1 },
  { name: "Shop", people: 40, glasses: 1 },
];

const Hero = () => {
  const [people, setPeople] = useState(300);
  const [each, setEach] = useState(1);
  const [hot, setHot] = useState(false);
  const glasses = people * each;
  const { unit, count } = pickCooler(glasses, hot);
  const cold = "store" in unit ? unit : null;
  const name = `Birla Aircon ${unit.label}${hot ? " hot and cold" : ""}`;
  return (
    <section className="border-b border-kd-ink/10 bg-gradient-to-b from-kd-sky/15 to-white">
      <div className="container mx-auto grid gap-10 px-4 pb-12 pt-8 md:pb-16 md:pt-14 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        <div className="self-center">
          <Crumbs name="Water Coolers & Dispensers" />
          <h1 className="kd-display text-[clamp(2.3rem,5.4vw,4.25rem)] text-kd-ink">
            Water coolers and dispensers, <span className="text-kd-blue">sized by the glass.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-kd-body md:text-lg">
            Storage coolers that fill 75 to 1,000 glasses an hour, and bottle dispensers for homes and offices, from Birla Aircon, Usha, Elanpro and Atlantis. Supplied and installed in Bareilly, Rohilkhand and West UP.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#storage" className={kdButton.dark}>Storage coolers</a>
            <a href="#dispensers" className={kdButton.outline}>Water dispensers</a>
          </div>
        </div>

        <BlueprintPanel className="p-5 md:p-7">
          <h2 className="font-display text-xl font-extrabold text-white">Which size do you need?</h2>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Kind of place">
            {PLACES.map((p) => (
              <Pill key={p.name} onDark on={people === p.people && each === p.glasses} onClick={() => { setPeople(p.people); setEach(p.glasses); }}>{p.name}</Pill>
            ))}
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Slider label="People drinking in the busiest hour" value={people} display={fmt(people)} min={10} max={1500} step={10} onChange={setPeople} />
            <Slider label="Glasses each (200 ml)" value={each} display={`${each}`} min={1} max={3} onChange={setEach} />
          </div>
          <label className="mt-4 flex cursor-pointer items-center gap-3 text-[15px]">
            <input type="checkbox" checked={hot} onChange={(e) => setHot(e.target.checked)} className="h-5 w-5 accent-[hsl(var(--kd-sky))]" />
            We need hot water too
          </label>
          <div className="mt-6 grid grid-cols-[110px_1fr] items-center gap-5 rounded-[14px] bg-white p-4 text-kd-ink sm:grid-cols-[150px_1fr] sm:p-5" aria-live="polite">
            <img src={cold ? cold.img : `${WC_IMG}/birla-hotcold.webp`} alt="" width={150} height={220} className="h-44 w-full object-contain sm:h-52" />
            <div>
              <p className="text-[14px] text-kd-body">{fmt(glasses)} glasses an hour, {fmt(glasses * 0.2)} litres</p>
              <p className="mt-1 font-display text-2xl font-extrabold leading-tight sm:text-3xl">{count > 1 ? `${count} × ` : ""}{name}</p>
              <p className="mt-2 text-[15px] text-kd-body">
                {cold
                  ? `Cools ${cold.cool} L/h and stores ${cold.store} L, with ${cold.taps} tap${cold.taps > 1 ? "s" : ""}.`
                  : `Cools ${unit.cool} L/h and heats ${"heat" in unit ? unit.heat : 0} L/h, with separate tanks.`}
              </p>
              {cold ? (
                <>
                  <Price id={lineId(BIRLA_LINES[0], cold)} name={`${name} water cooler (${lineModel(BIRLA_LINES[0], cold)})`} className="mt-3 inline-block text-[17px]" />
                  <p className="mt-0.5 text-[13px] text-kd-body">{count > 1 ? "Each, in" : "In"} full SS 304. <a href="#storage" className="font-semibold text-kd-blue hover:underline">Other versions cost less</a></p>
                </>
              ) : (
                <Price id={unit.id} name={`${name} water cooler`} className="mt-3 inline-block text-[15px]" />
              )}
            </div>
          </div>
          <p className="mt-3 text-[13px] text-kd-on-navy-muted">
            {hot ? "Assumes one glass in four is hot. " : ""}Based on the glasses per hour Birla Aircon prints for each model.
          </p>
        </BlueprintPanel>
      </div>
    </section>
  );
};

/* ── The same size in three brands ───────────────────────────────────────── */

const Compare = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading title="Pick the size, then the brand" lead="Three makers build storage coolers to nearly the same sizes. The first number is litres cooled an hour, the second is litres stored." />
      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-[15px]">
          <caption className="sr-only">Storage water cooler sizes by brand</caption>
          <thead>
            <tr className="border-b-2 border-kd-ink align-bottom">
              <th scope="col" className="py-3 pr-4 font-display font-bold text-kd-ink">Cools</th>
              <th scope="col" className="py-3 pr-4 font-display font-bold text-kd-ink">Glasses an hour</th>
              {["Birla Aircon", "Usha", "Elanpro"].map((b) => (
                <th key={b} scope="col" className="py-3 pr-4 font-display font-bold text-kd-ink">{b}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CLASSES.map((c) => (
              <tr key={c.cool} className="border-b border-kd-ink/10">
                <th scope="row" className="whitespace-nowrap py-3 pr-4 font-semibold tabular-nums text-kd-ink">{c.cool} L/h</th>
                <td className="py-3 pr-4">
                  <span className="flex items-center gap-3">
                    <span className="w-12 tabular-nums">{fmt(c.glasses)}</span>
                    <span className="h-2 rounded-r-full bg-kd-sky" style={{ width: `${c.glasses / 9}px` }} aria-hidden="true" />
                  </span>
                </td>
                {[c.birla, c.usha, c.elanpro].map((list, i) => (
                  <td key={i} className="py-3 pr-4 tabular-nums">{list.length ? list.join(", ") : <span className="text-kd-ink/35">none</span>}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 max-w-3xl text-[14px] text-kd-body">
        One litre is five 200 ml glasses.
      </p>
    </div>
  </section>
);

/* ── Birla storage coolers ───────────────────────────────────────────────── */

const Storage = () => (
  <section id="storage" className="scroll-mt-20 border-t border-kd-ink/10 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading title="Birla Aircon storage coolers" lead="ISI marked, with copper refrigeration, brass taps and a mesh that keeps rats off the wiring. Choose the size, then the steel." />
      <div className="mb-10 grid grid-cols-3 items-end gap-4 md:max-w-4xl md:gap-10">
        {[
          { img: "single", text: "One tap: up to 200 glasses an hour" },
          { img: "double", text: "Two taps: up to 750 glasses an hour" },
          { img: "four", text: "Four taps: up to 1,000 glasses an hour" },
        ].map((x) => (
          <figure key={x.img}>
            <img src={`${WC_IMG}/birla-${x.img}.webp`} alt={`Birla Aircon stainless steel water cooler, ${x.text.split(":")[0].toLowerCase()}`} loading="lazy" className="mx-auto h-40 w-full object-contain md:h-72" />
            <figcaption className="mt-3 text-[13px] text-kd-body md:text-center md:text-[15px]">{x.text}</figcaption>
          </figure>
        ))}
      </div>
      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-[15px] tabular-nums">
          <caption className="sr-only">Birla Aircon and Beeco water cooler prices including GST</caption>
          <thead>
            <tr className="align-bottom text-kd-ink">
              <td />
              {[["Birla Aircon, SS 304", "2-year warranty"], ["Beeco, SS 202", "1-year warranty"]].map(([a, b]) => (
                <th key={a} scope="colgroup" colSpan={2} className="pb-2 pr-4"><span className="block font-display text-lg font-extrabold">{a}</span><span className="block text-[13px] font-normal text-kd-body">{b}</span></th>
              ))}
            </tr>
            <tr className="border-b-2 border-kd-ink text-[13px] text-kd-ink/60">
              <th scope="col" className="sticky left-0 bg-white py-2 pr-4 font-normal">Cools / stores</th>
              {BIRLA_LINES.map((l) => <th key={l.code} scope="col" className="py-2 pr-4 font-normal">{l.body} body</th>)}
            </tr>
          </thead>
          <tbody>
            {BIRLA_PRICED.map((b) => (
              <tr key={b.id} className="border-b border-kd-ink/10">
                <th scope="row" className="sticky left-0 whitespace-nowrap bg-white py-3 pr-4 font-display text-lg font-bold text-kd-ink">{b.label}</th>
                {BIRLA_LINES.map((l) => (
                  <td key={l.code} className="py-3 pr-4">
                    <a href={whatsappLink(`Hi, I'd like to order the ${l.brand} ${b.label} water cooler (${lineModel(l, b)}).`)} target="_blank" rel="noopener noreferrer" className="font-semibold text-kd-blue hover:underline">₹{fmt(RATES[lineId(l, b)])}</a>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mb-12 mt-4 max-w-3xl text-[14px] text-kd-body">Prices include GST. A part steel body has coated sheet sides. Tap a price to order it on WhatsApp. For the 15/30, ask us.</p>
      <h3 className="mb-3 font-display text-2xl font-extrabold text-kd-ink">Sizes and power</h3>
      <SpecTable
        price={false}
        caption="Birla Aircon cold water coolers"
        columns={["Model", "Cools", "Stores", "Glasses an hour", "Taps", "Power", "W × D × H, mm", "Weight"]}
        rows={BIRLA_COLD.map((b) => ({ id: b.id, name: `Birla Aircon ${b.label} water cooler`, head: b.label, cells: [`${b.cool} L/h`, `${b.store} L`, fmt(b.glasses), b.taps, `${fmt(b.watts)} W`, mm(b.dims), `${b.kg} kg`] }))}
      />
      <div id="hot-cold" className="mt-16 grid scroll-mt-24 gap-8 lg:grid-cols-[0.8fr_1.6fr] lg:gap-14">
        <div>
          <h3 className="font-display text-2xl font-extrabold text-kd-ink md:text-3xl">Hot and cold from one cooler</h3>
          <p className="mt-3 text-[16px] leading-relaxed text-kd-body">Separate hot and cold tanks. Choose two taps, or three with normal water as well. Useful in hospitals, hostels and staff canteens through a Bareilly winter.</p>
          <div className="mt-6 grid max-w-sm grid-cols-2 gap-4">
            <img src={`${WC_IMG}/birla-hotcold.webp`} alt="Birla Aircon hot and cold water cooler with two taps" loading="lazy" className="h-52 w-full object-contain" />
            <img src={`${WC_IMG}/birla-tri.webp`} alt="Birla Aircon hot, cold and normal water cooler with three taps" loading="lazy" className="h-52 w-full object-contain" />
          </div>
        </div>
        <SpecTable
          className="self-center"
          caption="Birla Aircon hot and cold water coolers"
          columns={["Model", "Hot / cold tank", "Heats", "Cools", "Glasses, hot / cold", "Power", "W × D × H, mm"]}
          rows={BIRLA_HOT.map((b) => ({ id: b.id, name: `Birla Aircon ${b.label} hot and cold water cooler`, head: b.label, cells: [`${b.hotTank} / ${b.coldTank} L`, `${b.heat} L/h`, `${b.cool} L/h`, `${b.hotGlasses} / ${b.coldGlasses}`, `${fmt(b.watts)} W`, mm(b.dims)] }))}
        />
      </div>
    </div>
  </section>
);

/* ── Usha and Elanpro ────────────────────────────────────────────────────── */

const UshaElanpro = () => (
  <section className="border-t border-kd-ink/10 py-12 md:py-24">
    <div className="container mx-auto grid gap-14 px-4 lg:grid-cols-2 lg:gap-16">
      <div id="usha" className="min-w-0 scroll-mt-24">
        <h2 className="kd-display text-[clamp(1.75rem,3.4vw,2.5rem)] text-kd-ink">Usha storage coolers</h2>
        <p className="mt-3 text-[16px] leading-relaxed text-kd-body">Read the code as cooling then storage: a 4080 cools 40 L/h and stores 80 L. SS is a stainless steel body, SP is part steel. NC adds a normal water tap.</p>
        <SpecTable
          className="mt-6"
          caption="Usha storage water coolers"
          columns={["Model", "Cools", "Stores", "Body", "Normal tap"]}
          rows={USHA_COOLERS.map((u) => ({ id: `usha-${u.code.toLowerCase()}`, name: `Usha ${u.code} water cooler`, head: u.code, cells: [`${u.cool} L/h`, `${u.store} L`, u.bodies, u.nc ? "NC version" : "No"] }))}
        />
      </div>
      <div id="elanpro-ess" className="min-w-0 scroll-mt-24">
        <h2 id="elanpro-wc" className="kd-display scroll-mt-24 text-[clamp(1.75rem,3.4vw,2.5rem)] text-kd-ink">Elanpro storage coolers</h2>
        <p className="mt-3 text-[16px] leading-relaxed text-kd-body">The WC series is BIS marked. A WC 4080 cools 40 L/h and stores 80 L.</p>
        <SpecTable className="mt-6" caption="Elanpro WC storage water coolers" columns={["Model", "Cools", "Stores"]} rows={ELANPRO_WC.map((e) => ({ id: e.id, name: `Elanpro ${e.model} water cooler`, head: e.model, cells: [`${e.cool} L/h`, `${e.store} L`] }))} />
        <h3 className="mt-10 font-display text-2xl font-extrabold text-kd-ink">ESS series</h3>
        <p className="mt-2 text-[16px] leading-relaxed text-kd-body">SS 304 inside and out, ISI marked, and slimmer than Birla's: the 40/80 is 555 mm wide against 640.</p>
        <SpecTable
          className="mt-6"
          caption="Elanpro ESS storage water coolers"
          columns={["Model", "Taps", "Power", "W × D × H, mm", "Weight"]}
          rows={ELANPRO_ESS.map((e) => ({ id: `elanpro-ess-${e.label.replace("/", "-")}`, name: `Elanpro ESS ${e.label} water cooler`, head: e.label, cells: [e.taps, `${fmt(e.watts)} W`, mm(e.dims), `${e.kg} kg`] }))}
        />
        <img src={`${WC_IMG}/elanpro-ess.webp`} alt="Elanpro ESS stainless steel water coolers with one and two taps" loading="lazy" className="mt-8 h-52 w-auto object-contain" />
      </div>
    </div>
  </section>
);

/* ── Dispensers ──────────────────────────────────────────────────────────── */

const FORMS: Form[] = ["Floor standing", "Cooling cabinet", "Table top"];

const Dispensers = () => {
  const [form, setForm] = useState<Form | null>(null);
  const [ro, setRo] = useState(false);
  const list = ATLANTIS.filter((a) => (!form || a.forms.some((f) => f.form === form)) && (!ro || a.ro));
  return (
    <section id="dispensers" className="scroll-mt-20 bg-kd-soft py-12 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Water dispensers for homes and offices"
          lead={`Put a 20 litre bottle on top and pour hot, normal or cold. Every Atlantis hot model has a ${ATLANTIS_HOT.tank} L hot tank that makes ${ATLANTIS_HOT.lph} L of hot water an hour.`}
        />
        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter dispensers">
          <Pill on={!form && !ro} onClick={() => { setForm(null); setRo(false); }}>All</Pill>
          {FORMS.map((f) => (
            <Pill key={f} on={form === f} onClick={() => setForm(form === f ? null : f)}>{f}</Pill>
          ))}
          <Pill on={ro} onClick={() => setRo(!ro)}>Takes an RO inside</Pill>
        </div>
        {list.length === 0 && <p className="text-[16px] text-kd-body">No Atlantis model does both. Clear one filter, or ask us about Usha.</p>}
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => (
            <li key={a.id} className="grid grid-cols-[96px_1fr] gap-4 rounded-[14px] bg-white p-4 md:grid-cols-[116px_1fr] md:p-5">
              <img src={`${WC_IMG}/atlantis-${a.img}.webp`} alt={`${a.name} water dispenser`} loading="lazy" className="h-48 w-full object-contain md:h-56" />
              <div className="flex flex-col">
                <h3 className="font-display text-lg font-extrabold text-kd-ink">{a.name}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-kd-body">{a.text}</p>
                <p className="mt-2 text-[13px] text-kd-body">{a.tank} L cold tank{a.childLock ? ", child lock on hot" : ""}</p>
                <ul className="mt-auto pt-3">
                  {a.forms.map((f) => (
                    <li key={f.form} className="flex flex-wrap items-baseline justify-between gap-x-3 border-t border-kd-ink/10 py-1.5 text-[13px]">
                      <span className="text-kd-ink">{f.form}, {f.cool} L/h</span>
                      <Price id={`atlantis-${a.id}-${f.form.toLowerCase().replace(" ", "-")}`} name={`${a.name} dispenser (${f.form.toLowerCase()})`} />
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[14px] text-kd-body">Cooling-cabinet models have an {ATLANTIS_HOT.cabinet} litre fridge below the taps. The photos of Sky, One and Prime show all three forms.</p>

        <div className="mt-14 grid gap-6 border-t-2 border-kd-ink pt-8 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
          <div>
            <h3 className="font-display text-2xl font-extrabold text-kd-ink">Usha dispensers</h3>
            <p className="mt-2 text-[15px] text-kd-body">Three families for bottled water. Ask us for today's price and colours.</p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-3">
            {USHA_DISPENSERS.map((u) => (
              <li key={u.name}>
                <h4 className="font-display text-lg font-bold text-kd-ink">{u.name}</h4>
                <DashList items={u.forms} className="text-[14px]" />
                {u.note && <p className="mt-2 text-[13px] text-kd-body">{u.note[0].toUpperCase() + u.note.slice(1)}</p>}
                <Price id={`usha-${u.name.toLowerCase().replace(" ", "-")}`} name={`Usha ${u.name} dispenser`} className="mt-3 inline-block" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

/* ── Filter, stabilizer, offer ───────────────────────────────────────────── */

const AddOns = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[1fr_1fr] lg:gap-16">
      <div>
        <h2 className="kd-display text-[clamp(1.75rem,3.4vw,2.5rem)] text-kd-ink">Buy the filter and stabilizer with it</h2>
        <p className="mt-4 text-[16px] leading-relaxed text-kd-body">
          Birla Aircon gives a 2-year on-site warranty when its stainless steel 40/80 is bought as a set: cooler, ISI-marked 100 L filter, ISI-marked stabilizer and installation kit.
        </p>
        <a href={whatsappLink("Hi, I'd like a price for the Birla Aircon 40/80 combo with filter and stabilizer.")} target="_blank" rel="noopener noreferrer" className={cn(kdButton.dark, "mt-6")}>
          Ask for the combo price
        </a>
      </div>
      <div className="grid gap-6 sm:grid-cols-[1fr_1.1fr]">
        <img src={`${WC_IMG}/birla-stabilizer.webp`} alt="Birla Aircon water cooler stabilizer" loading="lazy" className="h-52 w-full object-contain" />
        <dl className="grid content-center gap-4 text-[15px]">
          {BIRLA_FILTERS.map((f) => (
            <div key={f.id} className="border-b border-kd-ink/10 pb-3">
              <dt className="font-display font-bold text-kd-ink">{f.model} filter, {f.lph} L/h</dt>
              <dd className="text-kd-body">Five stages with UF and UV, {f.kg} kg, {f.dims} mm</dd>
            </div>
          ))}
          <div>
            <dt className="font-display font-bold text-kd-ink">Stabilizers, 0.5 to 5 kVA</dt>
            <dd className="text-kd-body">Work from 140 to 280 V</dd>
          </div>
        </dl>
      </div>
      <p className="text-[16px] text-kd-body lg:col-span-2">
        Planning for several floors?{" "}
        <Link to="/products/central-cold-water-ro" className="inline-flex items-center gap-1 font-semibold text-kd-blue hover:underline">
          Compare with one central RO and chiller plant <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </p>
    </div>
  </section>
);

const WaterCooler = () => {
  const jsonLd = useMemo(buildWaterCoolersJsonLd, []);
  return (
    <>
      <PageHead meta={WC_META} jsonLd={jsonLd} />
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Compare />
          <Storage />
          <UshaElanpro />
          <Dispensers />
          <AddOns />
          <FaqSection title="Water cooler questions" faqs={WC_FAQS} />
          <EnquirePanel title="Tell us how many people drink" text="We suggest the size, check your water and power, and quote with installation. Bulk orders for schools and offices are welcome." message="Hi, I need a water cooler / dispenser. Number of people: " />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default WaterCooler;
