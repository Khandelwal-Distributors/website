import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SectionHeading, kdButton } from "@/components/kd";
import { Crumbs, EnquirePanel, FaqSection, PageHead, Pill, Price, Slider, SpecTable } from "@/components/range";
import { BAKERY, BAR, BEER, BLAST, COUNTER_ADDONS, DRAWERS, DRINKS, HF135, HOLDING, ICE, KITS, KT_FAQS, KT_IMG, MARKET, PREP, REACH_IN, ROOM, UNDER, VENDING, WASTE, mm, spec, type Machine } from "@/data/kitchen";
import { RATES } from "@/data/rates";
import { KT_META, buildKitchenJsonLd } from "@/seo/kitchen";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const inr = (n: number) => n.toLocaleString("en-IN");
const img = (n: string) => `${KT_IMG}/${n}.webp`;
const link = "font-semibold text-kd-blue hover:underline";
const h2 = "kd-display text-[clamp(1.75rem,3.4vw,2.5rem)] text-kd-ink";

/* ── Hero: fit out a kitchen ─────────────────────────────────────────────── */

const Kit = () => {
  const [k, setK] = useState(0);
  const [qty, setQty] = useState<number[]>(() => KITS[0].items.map(() => 1));
  const kit = KITS[k];
  const pick = (n: number) => { setK(n); setQty(KITS[n].items.map(() => 1)); };
  const step = (i: number, by: number) => setQty(qty.map((q, j) => (j === i ? Math.min(9, Math.max(0, q + by)) : q)));
  const chosen = kit.items.map((x, i) => ({ x, q: qty[i] })).filter((c) => c.q > 0);
  const total = chosen.reduce((n, { x, q }) => n + (RATES[x.id] ?? 0) * q, 0);
  const ask = chosen.filter(({ x }) => !RATES[x.id]).length;
  const metres = chosen.reduce((n, { x, q }) => n + x.dims[0] * q, 0) / 1000;
  const message = `Hi, please quote this ${kit.name.toLowerCase()} list:\n${chosen.map(({ x, q }) => `${q} × Elanpro ${x.model} (${x.kind.toLowerCase()})`).join("\n")}`;
  return (
    <div className="mt-10 md:mt-14">
      <h2 className="font-display text-xl font-extrabold text-kd-ink md:text-2xl">What are you opening?</h2>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Kind of business">
        {KITS.map((x, i) => <Pill key={x.name} on={i === k} onClick={() => pick(i)}>{x.name}</Pill>)}
      </div>
      <ul className={cn("mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:gap-x-0", ["", "", "", "md:grid-cols-3", "md:grid-cols-4", "md:grid-cols-5", "md:grid-cols-6"][kit.items.length])}>
        {kit.items.map((x, i) => (
          <li key={x.id} className="flex flex-col">
            <div className="flex h-[150px] items-end justify-center border-b-[3px] border-kd-ink px-1 md:h-[290px]">
              <img src={x.img} alt={`Elanpro ${x.model}, ${x.kind.toLowerCase()}`} style={{ height: `${(x.dims[2] / 2090) * 97}%` }} className={cn("w-auto max-w-full object-contain object-bottom transition-opacity", qty[i] === 0 && "opacity-20")} />
            </div>
            <div className="pt-3 md:pr-4">
              <p className="font-display text-[17px] font-extrabold leading-tight text-kd-ink">{x.model}</p>
              <p className="mt-0.5 text-[14px] leading-snug text-kd-body">{x.kind}: {x.why}</p>
              <Price id={x.id} name={`Elanpro ${x.model}`} className="mt-1 inline-block" />
              <div className="mt-2 flex items-center gap-1">
                <button type="button" onClick={() => step(i, -1)} disabled={qty[i] === 0} aria-label={`One fewer ${x.model}`} className="grid h-9 w-9 place-items-center rounded-full border border-kd-ink/20 text-kd-ink hover:border-kd-ink/50 disabled:opacity-30"><Minus className="h-4 w-4" aria-hidden="true" /></button>
                <span className="w-8 text-center font-display font-extrabold tabular-nums text-kd-ink" aria-live="polite">{qty[i]}</span>
                <button type="button" onClick={() => step(i, 1)} disabled={qty[i] === 9} aria-label={`One more ${x.model}`} className="grid h-9 w-9 place-items-center rounded-full border border-kd-ink/20 text-kd-ink hover:border-kd-ink/50 disabled:opacity-30"><Plus className="h-4 w-4" aria-hidden="true" /></button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-t border-kd-ink/15 pt-6" aria-live="polite">
        <p className="text-[16px] text-kd-body">
          {total > 0 ? (
            <><span className="mr-2 font-display text-3xl font-extrabold tabular-nums text-kd-ink md:text-4xl">₹{inr(total)}</span>incl. GST{ask > 0 && `, plus ${ask} ${ask === 1 ? "item" : "items"} we quote separately`}</>
          ) : (
            <span className="font-display text-2xl font-extrabold text-kd-ink">{ask ? "We quote this list for you" : "Nothing chosen yet"}</span>
          )}
          {metres > 0 && <span className="mt-1 block text-[14px]">Together they are {metres.toFixed(1)} m wide.</span>}
        </p>
        {chosen.length > 0 && (
          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={kdButton.primary}>
            <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Send this list
          </a>
        )}
      </div>
      <p className="mt-4 text-[13px] text-kd-body">A starting point to adjust, drawn roughly to scale. The right list depends on your menu, covers and floor plan.</p>
    </div>
  );
};

const INDEX = [
  { href: "#reach-in", name: "Upright chillers", f: "cgn-1200" },
  { href: "#under-counter", name: "Under counter", f: "cgn-2100" },
  { href: "#prep", name: "Prep and salad", f: "es-900" },
  { href: "#blast", name: "Blast chillers", f: "ed-10" },
  { href: "#bakery", name: "Cake displays", f: "ed-1202-c3" },
  { href: "#ice", name: "Ice machines", f: "eim-101" },
  { href: "#bar", name: "Bar", f: "ebb-2d" },
  { href: "#drinks", name: "Juice and softy", f: "ssd-720t" },
  { href: "#mini-bar", name: "Mini bars", f: "rb-41-g" },
  { href: "#supermarket", name: "Supermarket", f: "rf-deck" },
];

const Hero = () => (
  <section className="border-b border-kd-ink/10 bg-gradient-to-b from-kd-soft to-white">
    <div className="container mx-auto px-4 pb-12 pt-8 md:pb-16 md:pt-14">
      <Crumbs name="Commercial Kitchen Refrigeration" />
      <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-14">
        <h1 className="kd-display text-[clamp(2.3rem,5.4vw,4.25rem)] text-kd-ink">Commercial kitchen refrigeration, from the prep line to the bar</h1>
        <p className="max-w-xl text-base leading-relaxed text-kd-body md:text-lg">
          Elanpro chillers, freezers, ice machines and displays for restaurants, hotels, bakeries and bars. Pick your kind of place to see a first list with our prices. We deliver and install across Bareilly and West UP.
        </p>
      </div>
      <Kit />
    </div>
    <nav aria-label="On this page" className="container mx-auto px-4 pb-10">
      <ul className="grid grid-cols-3 gap-x-3 gap-y-6 border-t border-kd-ink/15 pt-8 sm:grid-cols-5 lg:grid-cols-10">
        {INDEX.map((x) => (
          <li key={x.href}>
            <a href={x.href} className="group block text-center">
              <img src={img(x.f)} alt="" loading="lazy" className="mx-auto h-16 w-full object-contain" />
              <span className="mt-2 block text-[13px] font-semibold leading-tight text-kd-ink group-hover:text-kd-blue">{x.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  </section>
);

/* ── Tables ──────────────────────────────────────────────────────────────── */

const rows = (list: Machine[], cells: (x: Machine) => React.ReactNode[]) => list.map((x) => ({ id: x.id, name: `Elanpro ${x.model} ${x.kind.toLowerCase()}`, head: x.model, cells: cells(x) }));

const ReachIn = () => (
  <section id="reach-in" className="scroll-mt-20 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading title="Upright chillers and freezers" lead="Three grades of the same idea. The steel, the cooling and the room heat they can stand are what you pay for." />
      <div className="grid gap-14">
        {REACH_IN.map((g) => (
          <div key={g.id} className="grid gap-6 border-t border-kd-ink/15 pt-8 lg:grid-cols-[250px_1fr] lg:gap-12">
            <div className="grid grid-cols-[110px_1fr] gap-5 lg:block">
              <img src={img(g.img)} alt={`Elanpro ${g.name} reach-in cabinet`} loading="lazy" className="h-44 w-full object-contain object-left lg:h-64" />
              <div>
                <h3 className="font-display text-2xl font-extrabold text-kd-ink lg:mt-4">{g.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-kd-body">{g.text}</p>
              </div>
            </div>
            <SpecTable className="self-center" caption={`Elanpro ${g.name} reach-in chillers and freezers`} columns={["Model", "Type", "Doors", "Litres", "Temperature", "W × D × H, mm"]} rows={rows(g.list, (x) => [x.kind, spec(x, "Doors"), x.litres ? inr(x.litres) : "–", spec(x, "Temperature"), mm(x.dims)])} />
          </div>
        ))}
      </div>
    </div>
  </section>
);

const UnderCounter = () => (
  <section id="under-counter" className="scroll-mt-20 border-t border-kd-ink/10 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading title="Under-counter: a worktop that chills" lead="At 860 mm high, the top is your prep surface and the stock is at your knees. Two doors give 265 litres and three give 400." />
      <SpecTable caption="Elanpro under-counter chillers and freezers" columns={["Model", "Type", "Front", "Litres", "Steel", "Cooling", "W × D × H, mm"]} rows={rows(UNDER, (x) => [x.kind.replace("Under-counter c", "C").replace("Under-counter f", "F"), spec(x, "Front"), x.litres ?? "Ask us", spec(x, "Steel"), spec(x, "Cooling"), mm(x.dims)])} />
      <p className="mt-4 text-[14px] text-kd-body">
        There is also an SS 304 model HF 135U SS at <Price id={HF135.id} name="Elanpro HF 135U SS" className="text-[14px]" />. Elanpro describes it in two different ways, so ask us to confirm the type before you order.
      </p>
      <div className="mt-14 grid items-center gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <img src={img("uc-options")} alt="Under-counter chiller shown apart, with overhead shelf, back splash, drawers and castors" loading="lazy" className="mx-auto max-h-[420px] w-auto" />
        <div>
          <h3 className="font-display text-2xl font-extrabold text-kd-ink md:text-3xl">Build it your way</h3>
          <p className="mt-2 text-[16px] text-kd-body">For the SS 304 under-counter range.</p>
          <table className="mt-4 w-full text-left text-[15px] tabular-nums">
            <caption className="sr-only">Under-counter accessories and prices</caption>
            <thead><tr className="border-b-2 border-kd-ink text-[13px] text-kd-ink/60"><th scope="col" className="py-2 font-normal">Add-on</th><th scope="col" className="py-2 font-normal">2 doors</th><th scope="col" className="py-2 font-normal">3 doors</th></tr></thead>
            <tbody>
              {COUNTER_ADDONS.map((a) => (
                <tr key={a.name} className="border-b border-kd-ink/10"><th scope="row" className="py-3 pr-4 font-semibold text-kd-ink">{a.name}</th>{a.ids.map((x) => <td key={x} className="py-3 pr-3">₹{inr(RATES[x])}</td>)}</tr>
              ))}
              {DRAWERS.map((a) => (
                <tr key={a.id} className="border-b border-kd-ink/10"><th scope="row" className="py-3 pr-4 font-semibold text-kd-ink">{a.name}</th><td colSpan={2} className="py-3">₹{inr(RATES[a.id])}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-[14px] text-kd-body">Prices include GST.</p>
        </div>
      </div>
    </div>
  </section>
);

const Prep = () => (
  <section id="prep" className="scroll-mt-20 border-t border-kd-ink/10 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading title="Prep, salad, sushi and buffet" lead="Chilled pans on top and, in the floor models, a fridge below. All SS 304. Pans are sold separately." />
      <ul className="mb-10 grid grid-cols-2 items-end gap-x-6 gap-y-8 md:grid-cols-4">
        {[["es-900", "Saladette, ES"], ["eps-300", "Prep table, EPS"], ["esh-3000", "Prep table with raised pans, ESH"], ["evrx", "Countertop display, EVRX"], ["sss", "Sushi case, SSS"], ["egn-3v", "Cooling well, EGN 3V"], ["e3f", "Frost top, E3F"]].map(([f, t]) => (
          <li key={f}>
            <img src={img(f)} alt={`Elanpro ${t}`} loading="lazy" className="h-32 w-full object-contain object-bottom md:h-44" />
            <p className="mt-3 text-center text-[14px] font-semibold text-kd-ink">{t}</p>
          </li>
        ))}
      </ul>
      <SpecTable caption="Elanpro prep tables, saladettes and display counters" columns={["Model", "Type", "GN pans", "Litres", "Temperature", "Room, up to", "W × D × H, mm"]} rows={rows(PREP, (x) => [x.kind, spec(x, "GN pans"), x.litres ?? "–", spec(x, "Temperature"), spec(x, "Rated for a room at"), mm(x.dims)])} />
    </div>
  </section>
);

/* ── Blast chillers ──────────────────────────────────────────────────────── */

const Blast = () => {
  const [kg, setKg] = useState(60);
  const [freeze, setFreeze] = useState(false);
  const hours = freeze ? 4 : 1.5;
  const list = BLAST.map((b) => { const batches = Math.ceil(kg / (freeze ? b.freeze : b.chill)); return { b, batches, time: batches * hours }; });
  const most = Math.max(...list.map((l) => l.time), 12);
  return (
    <section id="blast" className="kd-grid-bg scroll-mt-20 py-12 text-kd-on-navy md:py-24">
      <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[300px_1fr] lg:items-center lg:gap-16">
        <img src={img("ed-10")} alt="Elanpro ED 10 blast chiller" loading="lazy" className="mx-auto max-h-72 w-auto lg:max-h-[480px]" />
        <div className="min-w-0">
          <SectionHeading onDark title="70 °C to 4 °C in 90 minutes" lead="Bacteria grow while cooked food cools slowly. A blast chiller gets it through that stage fast, or freezes it to −18 °C in 240 minutes with smaller ice crystals." className="mb-6 md:mb-8" />
          <div className="grid max-w-2xl gap-5 sm:grid-cols-[auto_1fr] sm:items-end sm:gap-8">
            <div className="flex gap-2"><Pill onDark on={!freeze} onClick={() => setFreeze(false)}>Chill</Pill><Pill onDark on={freeze} onClick={() => setFreeze(true)}>Freeze</Pill></div>
            <Slider label="Cooked food a day" value={kg} display={`${kg} kg`} min={10} max={200} step={5} onChange={setKg} />
          </div>
          <ul className="mt-7 border-t border-white/20" aria-live="polite">
            {list.map(({ b, batches, time }) => (
              <li key={b.id} className="grid grid-cols-[72px_1fr] items-center gap-x-5 gap-y-1 border-b border-white/20 py-4 sm:grid-cols-[80px_1fr_190px]">
                <h3 className="font-display text-xl font-extrabold text-white">{b.model}</h3>
                <div>
                  <p className="text-[15px]">{batches} {batches === 1 ? "batch" : "batches"}, {time} hours{time > 12 && <span className="text-kd-orange">, too long for one day</span>}</p>
                  <div className="mt-1.5 h-2" aria-hidden="true"><div className={cn("h-full rounded-r", time > 12 ? "bg-kd-orange" : "bg-kd-sky")} style={{ width: `${(time / most) * 100}%` }} /></div>
                </div>
                <p className="col-span-2 text-[14px] sm:col-span-1 sm:text-right">
                  <a href={whatsappLink(`Hi, I'd like to order the Elanpro ${b.model} blast chiller.`)} target="_blank" rel="noopener noreferrer" className="font-display text-lg font-extrabold tabular-nums text-white hover:underline">₹{inr(RATES[b.id])}</a> incl. GST
                  <span className="block text-kd-on-navy-muted">{b.trays} trays, {b.litres} L, {spec(b, "Supply")}</span>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[13px] text-kd-on-navy-muted">From the kilos per batch Elanpro gives, without loading time. ED 5, 10 and 14 are 800 × 815 mm on the floor and 1,015, 1,645 and 2,170 mm high.</p>
        </div>
      </div>
    </section>
  );
};

const Holding = () => (
  <section id="holding" className="scroll-mt-20 py-12 md:py-20">
    <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-2 lg:gap-16">
      {[
        { h: "Hold it hot, hold it cold", t: "Cabinets for banquets and catering: plate up early, then keep the pans at serving temperature.", list: HOLDING },
        { h: "Keep wet waste chilled", t: "A fridge around the bins. Cold waste smells less and draws fewer flies until it is collected.", list: WASTE },
      ].map((g) => (
        <div key={g.h} className="min-w-0">
          <h2 className={h2}>{g.h}</h2>
          <p className="mb-5 mt-3 text-[16px] leading-relaxed text-kd-body">{g.t}</p>
          <SpecTable caption={g.h} columns={["Model", "Type", "Holds"]} rows={rows(g.list, (x) => [x.kind.replace(", SS 304", ""), spec(x, "Holds")])} />
        </div>
      ))}
    </div>
  </section>
);

/* ── Bakery, ice, bar ────────────────────────────────────────────────────── */

const Bakery = () => (
  <section id="bakery" className="scroll-mt-20 border-t border-kd-ink/10 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading title="Cake and sweet displays" lead="Heated triple glass that stays clear, a light on each shelf and fan cooling. The same sizes come in hot and room-temperature versions." />
      <div className="mb-10 grid grid-cols-2 items-end gap-6 md:grid-cols-4">
        {[["edc-platinum", "Platinum, 900 to 1,800 mm"], ["edc-classic", "Classic, 700 to 1,200 mm"], ["ed-1202-c3", "Curved glass, made to order"], ["ehtc", "Countertop, hot or cold"]].map(([f, t]) => (
          <figure key={f}>
            <img src={img(f)} alt={`Elanpro cake display, ${t.toLowerCase()}`} loading="lazy" className="h-40 w-full object-contain object-bottom md:h-60" />
            <figcaption className="mt-3 text-center text-[14px] font-semibold text-kd-ink">{t}</figcaption>
          </figure>
        ))}
      </div>
      <SpecTable caption="Elanpro confectionery showcases" columns={["Model", "Type", "Shelves", "Temperature", "Power", "W × D × H, mm"]} rows={rows(BAKERY, (x) => [x.kind, spec(x, "Shelves"), spec(x, "Temperature"), spec(x, "Power"), mm(x.dims)])} />
    </div>
  </section>
);

const Ice = () => {
  const most = ICE.reduce((n, x) => Math.max(n, x.kg), 0);
  return (
    <section id="ice" className="scroll-mt-20 border-t border-kd-ink/10 py-12 md:py-24">
      <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <SectionHeading title="Ice, 25 to 909 kg a day" lead="Cubes of 22 mm, or flakes for fish counters and cocktails. The BW models also run from a bottle, so they work where there is no water line." className="mb-6 md:mb-8" />
          <div className="flex items-end gap-5">
            {["eim-41-bw", "eim-101", "eim-201"].map((f, i) => <img key={f} src={img(f)} alt={`Elanpro ${["EIM 41 BW", "EIM 101", "EIM 201"][i]} ice machine`} loading="lazy" className={cn("w-auto min-w-0 object-contain object-bottom", ["max-h-40", "max-h-32", "max-h-56"][i])} />)}
          </div>
        </div>
        <div className="min-w-0 self-center">
          <SpecTable caption="Elanpro ice machines" columns={["Model", "Ice a day", "Bin holds", "Water a day", "W × D × H, mm"]} rows={rows(ICE, (x) => {
            const i = ICE.find((y) => y.id === x.id)!;
            return [<span key="k" className="flex items-center gap-3"><span className="w-14">{i.kg} kg</span><span className="h-2 rounded-r bg-kd-sky" style={{ width: `${Math.max(3, (i.kg / most) * 110)}px` }} aria-hidden="true" />{i.flakes && "flakes"}</span>, `${i.bin} kg`, `${inr(i.water)} L`, mm(x.dims)];
          })} />
          <p className="mt-4 text-[14px] text-kd-body">Output is rated with 10 °C water and 21 °C air. Expect less in a hot kitchen, so go one size up.</p>
        </div>
      </div>
    </section>
  );
};

const Bar = () => (
  <section id="bar" className="scroll-mt-20 border-t border-kd-ink/10 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading title="Behind the bar" lead="Cold bottles at hand height, wine in two zones, frosted glasses and draught beer." />
      <div className="mb-10 grid grid-cols-2 items-end gap-6 md:grid-cols-5">
        {[["ebb-2d", "Back bar"], ["egn-2100-cg", "Under-counter bar"], ["ewg-130", "Wine chiller"], ["kegerator", "Kegerator"], ["life", "Life beer cooler"]].map(([f, t]) => (
          <figure key={f}>
            <img src={img(f)} alt={`Elanpro ${t.toLowerCase()}`} loading="lazy" className="h-40 w-full object-contain object-bottom md:h-56" />
            <figcaption className="mt-3 text-center text-[14px] font-semibold text-kd-ink">{t}</figcaption>
          </figure>
        ))}
      </div>
      <SpecTable caption="Elanpro bar refrigeration" columns={["Model", "Type", "Holds", "Temperature", "W × D × H, mm"]} rows={rows(BAR, (x) => [x.kind, spec(x, "Holds"), spec(x, "Temperature"), mm(x.dims)])} />
      <p className="mt-4 text-[16px] text-kd-body">{BEER} Ask us for a drawing with the tower you like.</p>
    </div>
  </section>
);

const DrinksAndRooms = () => (
  <section className="border-t border-kd-ink/10 py-12 md:py-24">
    <div className="container mx-auto grid gap-16 px-4 lg:grid-cols-2 lg:gap-16">
      {[
        { id: "drinks", h: "Juice, slush and softy", t: "Machines that sell from the counter.", pics: ["jd-ljh-20", "fbx-224", "ssd-720t"], list: DRINKS, cols: ["Model", "Type", "Holds or makes", "W × D × H, mm"], cells: (x: Machine) => [x.kind, spec(x, x.litres ? "Holds" : "Makes"), mm(x.dims)] },
        { id: "mini-bar", h: "Mini bars for hotel rooms", t: "The RB mini bars run silently but need an air-conditioned room. The RF fridges are rated for 38 °C.", pics: ["rb-41-g", "rb-41", "rf-107"], list: ROOM, cols: ["Model", "Type", "Litres", "Room, up to", "W × D × H, mm"], cells: (x: Machine) => [x.kind, x.litres, spec(x, "Rated for a room at"), mm(x.dims)] },
      ].map((g) => (
        <div key={g.id} id={g.id} className="min-w-0 scroll-mt-24">
          <h2 className={h2}>{g.h}</h2>
          <p className="mt-3 text-[16px] leading-relaxed text-kd-body lg:min-h-[3.25rem]">{g.t}</p>
          <div className="my-6 flex h-32 items-end gap-5 sm:h-44 sm:gap-8">
            {g.pics.map((f) => <img key={f} src={img(f)} alt="" loading="lazy" className="h-full w-auto min-w-0 object-contain object-bottom" />)}
          </div>
          <SpecTable caption={`Elanpro ${g.h.toLowerCase()}`} columns={g.cols} rows={rows(g.list, g.cells)} />
        </div>
      ))}
    </div>
  </section>
);

/* ── Supermarket and vending ─────────────────────────────────────────────── */

const Market = () => (
  <section id="supermarket" className="scroll-mt-20 border-t border-kd-ink/10 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading title="Supermarket displays and vending" lead="Made to a length, so we quote from your aisle plan." />
      <ul className="border-t-2 border-kd-ink">
        {[...MARKET, ...VENDING.map((v) => ({ ...v, name: `${v.name} vending machine`, models: "Touchscreen, UPI payment" }))].map((x) => (
          <li key={x.id} className="grid grid-cols-[100px_1fr] items-center gap-x-6 gap-y-1 border-b border-kd-ink/15 py-5 md:grid-cols-[170px_260px_1fr_auto] md:gap-x-10">
            <img src={img(x.img)} alt={`Elanpro ${x.name.toLowerCase()}`} loading="lazy" className="row-span-3 h-28 w-full object-contain md:row-span-1 md:h-32" />
            <div><h3 className="font-display text-lg font-extrabold leading-tight text-kd-ink md:text-xl">{x.name}</h3><p className="mt-0.5 text-[14px] text-kd-body">{x.models}</p></div>
            <p className="text-[15px] leading-relaxed text-kd-body">{x.text}</p>
            <Price id={x.id} name={`Elanpro ${x.name.toLowerCase()}`} />
          </li>
        ))}
      </ul>
      <p className="mt-10 max-w-3xl text-[16px] leading-relaxed text-kd-body">
        Selling packed drinks or ice cream? See <Link to="/products/deep-freezers" className={link}>visi coolers and deep freezers</Link>. Storing more than a few cabinets can hold? A <Link to="/products/cold-room" className={link}>walk-in cold room</Link> is usually better value. For smoke and heat, see <Link to="/products/exhaust-fans" className={link}>exhaust fans</Link>.
      </p>
    </div>
  </section>
);

const KitchenRefrigeration = () => {
  const jsonLd = useMemo(buildKitchenJsonLd, []);
  return (
    <>
      <PageHead meta={KT_META} jsonLd={jsonLd} />
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <ReachIn />
          <UnderCounter />
          <Prep />
          <Blast />
          <Holding />
          <Bakery />
          <Ice />
          <Bar />
          <DrinksAndRooms />
          <Market />
          <FaqSection title="Kitchen refrigeration questions" faqs={KT_FAQS} />
          <EnquirePanel title="Send us your kitchen plan" text="A sketch with the wall lengths and your menu is enough. We suggest the cabinets, check the power and doorway sizes, and quote with delivery and installation." message="Hi, I need refrigeration for my kitchen / bakery / bar. Location and menu: " />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default KitchenRefrigeration;
