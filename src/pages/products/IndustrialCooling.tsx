import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SectionHeading, kdButton } from "@/components/kd";
import { Crumbs, EnquirePanel, FaqSection, PageHead, Pill, Slider, SpecTable } from "@/components/range";
import { COOLER_FAQS, DAYS, DUCT_COOLERS, IC_IMG, MOVICOOL_XXL, STEEL_COOLERS, WORK_DAYS, dropAt, sizeHall } from "@/data/industrial-cooling";
import { COOLER_META, buildCoolersJsonLd } from "@/seo/industrial-cooling";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const inr = (n: number) => n.toLocaleString("en-IN");
const link = "font-semibold text-kd-blue hover:underline";

/* ── Hero: a plant cut open, cooled four ways ────────────────────────────── */

const Cooler = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width="62" height="50" rx="5" fill="white" />
    <rect x="7" y="6" width="48" height="7" rx="1" fill="hsl(var(--kd-sky))" />
    {[20, 27, 34, 41].map((d) => <line key={d} x1="7" x2="55" y1={d} y2={d} stroke="hsl(var(--kd-navy))" strokeOpacity="0.55" strokeWidth="2.5" />)}
  </g>
);
const Pipe = ({ d, w = 18 }: { d: string; w?: number }) => <path d={d} stroke="white" strokeOpacity="0.45" strokeWidth={w} fill="none" strokeLinejoin="round" />;
const Cool = ({ d }: { d: string }) => <path d={d} stroke="hsl(var(--kd-sky))" strokeWidth="3.5" fill="none" strokeLinecap="round" markerEnd="url(#ic-cool)" />;
const Hot = ({ d }: { d: string }) => <path d={d} stroke="hsl(var(--kd-orange))" strokeWidth="3.5" fill="none" strokeLinecap="round" markerEnd="url(#ic-hot)" />;

const METHODS = [
  {
    name: "Whole hall", tech: "Ducted venti-cooling",
    text: "A duct runs the length of the hall with a grille every few metres. Fresh cooled air covers the whole floor and pushes the hot air out.",
    use: "Garment units, assembly lines, packing halls, warehouses",
    art: <><Pipe d="M71 292V196Q71 180 87 180H540" /><Cooler x={40} y={290} />{[200, 290, 380, 470, 530].map((x) => <Cool key={x} d={`M${x} 194V232`} />)}</>,
  },
  {
    name: "Workstations only", tech: "Spot cooling",
    text: "Drops from the duct end in nozzles aimed at the people. The rest of the shed stays as it is, so it takes fewer units.",
    use: "Foundries, furnaces, welding bays, large sheds with few people",
    art: <><Pipe d="M71 292V196Q71 180 87 180H484" />{[232, 352, 472].map((x) => <g key={x}><Pipe d={`M${x} 184V222`} w={12} /><Cool d={`M${x} 230V256`} /></g>)}<Cooler x={40} y={290} /></>,
  },
  {
    name: "Through the wall", tech: "Direct cooling",
    text: "Coolers sit on brackets along the wall and blow straight in. There is no duct inside, so it goes up quickly.",
    use: "Workshops and narrow sheds with one clear outside wall",
    art: <><path d="M58 254H130M76 254L130 296" stroke="white" strokeOpacity="0.6" strokeWidth="3" fill="none" /><Pipe d="M118 226H146" w={30} /><Cooler x={58} y={202} /><Cool d="M160 214Q270 206 380 236" /><Cool d="M160 226Q250 224 330 254" /><Cool d="M160 238Q210 242 254 266" /></>,
  },
  {
    name: "From the roof", tech: "Roof-mounted down-discharge",
    text: "The cooler stands on the roof and drops air straight down through a short duct. It reaches the middle of a wide building.",
    use: "Wide sheds, and plants with no free wall",
    art: <><Pipe d="M250 116V200M450 116V200" w={24} /><Cooler x={219} y={68} /><Cooler x={419} y={68} />{[250, 450].map((x) => <g key={x}><Cool d={`M${x - 14} 208Q${x - 24} 232 ${x - 56} 240`} /><Cool d={`M${x} 208V246`} /><Cool d={`M${x + 14} 208Q${x + 24} 232 ${x + 56} 240`} /></g>)}</>,
  },
];

const Worker = ({ x }: { x: number }) => <path transform={`translate(${x} 276)`} d="M0 0a7 7 0 1 0 .1 0ZM-10 18q10-5 20 0l2 26h-5l-1 20h-5l-1-18-1 18h-5l-1-20h-5Z" fill="white" fillOpacity="0.85" />;

const Hero = () => {
  const [i, setI] = useState(0);
  const m = METHODS[i];
  return (
    <section className="kd-grid-bg text-kd-on-navy">
      <div className="container mx-auto grid gap-10 px-4 pb-12 pt-8 md:pb-20 md:pt-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="self-center">
          <Crumbs name="Industrial Cooling" onDark />
          <h1 className="kd-display text-[clamp(2.3rem,5.4vw,4.25rem)] text-white">Industrial cooling for plants and factories</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-kd-on-navy-muted md:text-lg">
            We design and install evaporative cooling with Symphony Venti-Cool systems: the coolers, the ducting, the air outlets and the exhaust. One unit serves up to 2,500 sq ft on 3 kW. We are an authorised Symphony dealer in Bareilly.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={whatsappLink("Hi, please arrange a site visit for industrial cooling at our plant. Location: ")} target="_blank" rel="noopener noreferrer" className={kdButton.primary}>Ask for a site visit</a>
            <a href="#size" className="text-[16px] font-semibold text-white underline underline-offset-4">Size your hall</a>
          </div>
        </div>
        <div className="min-w-0 self-center">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Cooling method">
            {METHODS.map((x, k) => <Pill key={x.name} onDark on={k === i} onClick={() => setI(k)}>{x.name}</Pill>)}
          </div>
          <svg viewBox="0 0 640 372" className="mt-5 block w-full" role="img" aria-label={`${m.tech}: ${m.text}`}>
            <defs>
              {[["ic-cool", "--kd-sky"], ["ic-hot", "--kd-orange"]].map(([id, c]) => (
                <marker key={id} id={id} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill={`hsl(var(${c}))`} /></marker>
              ))}
            </defs>
            <path d="M130 340V150L350 104L570 150V340" fill="white" fillOpacity="0.05" stroke="white" strokeOpacity="0.8" strokeWidth="4" strokeLinejoin="round" />
            <line x1="10" x2="630" y1="341" y2="341" stroke="white" strokeWidth="3" />
            {[262, 382, 502].map((x) => <path key={x} d={`M${x} 340v-34h38v34M${x + 8} 306v-14h16v14`} fill="white" fillOpacity="0.14" stroke="white" strokeOpacity="0.5" strokeWidth="2" />)}
            {[232, 352, 472].map((x) => <Worker key={x} x={x} />)}
            {m.art}
            <rect x="562" y="196" width="16" height="44" rx="2" fill="hsl(var(--kd-orange))" />
            <Hot d="M586 218H616" />
            <text x="604" y="258" textAnchor="middle" fontSize="13" fill="white">Hot air</text>
            <text x="604" y="274" textAnchor="middle" fontSize="13" fill="white">out</text>
          </svg>
          <div className="mt-4 min-h-[8.5rem]" aria-live="polite">
            <h2 className="font-display text-xl font-extrabold text-white">{m.tech}</h2>
            <p className="mt-1.5 max-w-xl text-[16px] leading-relaxed">{m.text}</p>
            <p className="mt-1.5 text-[14px] text-kd-on-navy-muted">Suits: {m.use}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Installation photos ─────────────────────────────────────────────────── */

const SITES = [
  { id: "factory", name: "Factory", text: "Coolers on the ledge outside, a line of round nozzles inside." },
  { id: "plant", name: "Factory", text: "Ground-level coolers, with nozzle boxes that throw air across an open bay." },
  { id: "process", name: "Process plant", text: "Galvanised duct up the wall, then runs under the roof with grilles facing down." },
  { id: "kitchen", name: "Cloud kitchen", text: "Bottom-discharge coolers on stands, with grilles high on the kitchen wall." },
];

const Sites = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading title="Outside the wall, and inside it" lead="The machine stays in the open air. All you see on the shop floor is a duct and its outlets." />
      <ul className="grid gap-x-10 gap-y-12 lg:grid-cols-2">
        {SITES.map((s) => (
          <li key={s.id}>
            <div className="grid grid-cols-2 gap-1.5">
              <img src={`${IC_IMG}/site-${s.id}-out.webp`} alt={`Symphony coolers outside a ${s.name.toLowerCase()}`} loading="lazy" width={598} height={358} className="aspect-[5/3] w-full rounded-l-[10px] object-cover" />
              <img src={`${IC_IMG}/site-${s.id}-in.webp`} alt={`Cooled air outlets inside the same ${s.name.toLowerCase()}`} loading="lazy" width={598} height={358} className="aspect-[5/3] w-full rounded-r-[10px] object-cover" />
            </div>
            <p className="mt-3 text-[16px] leading-relaxed text-kd-body"><strong className="text-kd-ink">{s.name}.</strong> {s.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-[14px] text-kd-body">Photos of Symphony installations, from Symphony's brochure.</p>
    </div>
  </section>
);

/* ── What we do ──────────────────────────────────────────────────────────── */

const STEPS = [
  { t: "Survey", d: "We measure the hall and note the roof, the openings, the machines that give off heat and where people stand." },
  { t: "Design", d: "We choose whole-hall or spot cooling, then set the number of units, the duct route and the outlets: side grilles, bottom grilles or nozzles." },
  { t: "Exhaust", d: "Cooled air only comes in if hot air can leave. We count the open windows and vents, and add exhaust fans where they fall short." },
  { t: "Installation", d: "Stands or brackets, coolers, ducting, water line, drain and power." },
  { t: "Handover", d: "We run the system, set the airflow at each outlet and show your team how to clean the pads and tank." },
];

const Process = () => (
  <section className="bg-kd-soft py-12 md:py-24">
    <div className="container mx-auto grid gap-8 px-4 lg:grid-cols-[0.8fr_1.5fr] lg:gap-16">
      <SectionHeading title="From survey to running plant" lead="One team handles the whole job, so the coolers, the ducts and the exhaust are planned together." className="mb-0 self-start md:mb-0" />
      <ol className="border-t-2 border-kd-ink">
        {STEPS.map((s, k) => (
          <li key={s.t} className="grid gap-x-6 gap-y-1 border-b border-kd-ink/15 py-5 sm:grid-cols-[170px_1fr]">
            <h3 className="font-display text-xl font-extrabold text-kd-ink"><span className="mr-2 text-kd-blue">{k + 1}</span>{s.t}</h3>
            <p className="text-[16px] leading-relaxed text-kd-body">{s.d}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

/* ── Today's weather in, cooled air out ──────────────────────────────────── */

const verdict = (drop: number | null) => {
  if (drop === null) return "Symphony gives no figure for heat this humid. Use an air conditioner on a day like this.";
  if (drop >= 9) return "Dry heat. This is where evaporative cooling does its best work.";
  if (drop >= 6) return "A clear difference on the shop floor, with fresh air all day.";
  if (drop >= 4) return "Some cooling. Most of the relief comes from moving air.";
  return "Too humid to cool much. If you need cooling in this weather, choose an AC.";
};

const Weather = () => {
  const [t, setT] = useState(DAYS[0].t);
  const [rh, setRh] = useState(DAYS[0].rh);
  const drop = dropAt(t, rh);
  const out = drop === null ? null : Math.round(t - drop);
  const big = "block font-display text-[clamp(2.5rem,7vw,4.5rem)] font-extrabold leading-none tabular-nums";
  return (
    <section className="kd-grid-bg py-12 text-kd-on-navy md:py-20">
      <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <SectionHeading onDark title="How cool on what kind of day?" lead="Water evaporating on a wet pad takes heat out of the air. The drier the day, the bigger the drop." className="mb-6 md:mb-6" />
          <div className="flex flex-wrap gap-2">
            {DAYS.map((d) => <Pill key={d.name} onDark on={d.t === t && d.rh === rh} onClick={() => { setT(d.t); setRh(d.rh); }}>{d.name}</Pill>)}
          </div>
          <div className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            <Slider label="Outside temperature" value={t} display={`${t} °C`} min={30} max={45} onChange={setT} />
            <Slider label="Humidity" value={rh} display={`${rh}%`} min={20} max={80} step={5} onChange={setRh} />
          </div>
        </div>
        <div>
          <div className="grid grid-cols-[1fr_minmax(110px,1.1fr)_1fr] items-center" aria-live="polite">
            <p className="text-center"><span className={cn(big, "text-kd-orange")}>{t}°</span><span className="mt-2 block text-[14px]">air going in</span></p>
            <img src={`${IC_IMG}/vc25u.webp`} alt="Symphony Venti-Cool 25U evaporative cooler" loading="lazy" width={552} height={521} className="w-full" />
            <p className="text-center"><span className={cn(big, "text-kd-sky")}>{out === null ? "–" : `${out}°`}</span><span className="mt-2 block text-[14px]">air coming out</span></p>
          </div>
          <p className="mt-5 text-[16px] font-semibold text-white">{verdict(drop)}</p>
          <p className="mt-2 text-[13px] text-kd-on-navy-muted">Read from Symphony's chart for the Venti-Cool 20U, 22S and 25U. The hall will be warmer than the air at the outlet. The days are examples, not records.</p>
        </div>
      </div>
    </section>
  );
};

/* ── Sizer ───────────────────────────────────────────────────────────────── */

const Sizer = () => {
  const [l, setL] = useState(100);
  const [w, setW] = useState(60);
  const [hours, setHours] = useState(8);
  const [tariff, setTariff] = useState(8);
  const area = l * w;
  const rows = sizeHall(area, hours, tariff);
  const most = Math.max(...rows.map((r) => r.units));
  const low = Math.min(...rows.map((r) => r.cost));
  const few = Math.min(...rows.map((r) => r.units));
  return (
    <section id="size" className="scroll-mt-20 py-12 md:py-24">
      <div className="container mx-auto grid gap-8 px-4 lg:grid-cols-[0.8fr_1.5fr] lg:gap-16">
        <div>
          <SectionHeading title="How many for your hall?" lead="Set the floor size and how long you run. The table shows each model's count and its power bill." className="mb-6 md:mb-8" />
          <div className="grid gap-5 [&_input]:accent-[hsl(var(--kd-blue))]">
            <Slider label="Length" value={l} display={`${l} ft`} min={20} max={300} step={5} onChange={setL} />
            <Slider label="Width" value={w} display={`${w} ft`} min={20} max={200} step={5} onChange={setW} />
            <Slider label="Hours a day" value={hours} display={`${hours}`} min={4} max={24} onChange={setHours} />
            <Slider label="Electricity rate" value={tariff} display={`₹${tariff} a unit`} min={5} max={12} step={0.5} onChange={setTariff} />
          </div>
        </div>
        <div className="min-w-0" aria-live="polite">
          <p className="font-display text-2xl font-extrabold text-kd-ink md:text-3xl">{inr(area)} sq ft</p>
          <ul className="mt-4 border-t-2 border-kd-ink">
            {rows.map(({ c, units, kw, cost }) => (
              <li key={c.id} className="grid grid-cols-[64px_1fr_auto] items-center gap-x-4 gap-y-2 border-b border-kd-ink/10 py-3.5 sm:grid-cols-[72px_1fr_130px]">
                <img src={`${IC_IMG}/${c.img}.webp`} alt="" loading="lazy" className="h-14 w-full object-contain" />
                <div className="min-w-0">
                  <p className="font-display text-lg font-bold text-kd-ink">
                    {units} × {c.model}
                    {units === few && <span className="ml-2 whitespace-nowrap text-[13px] font-semibold text-kd-blue">fewest units</span>}
                    {cost === low && <span className="ml-2 whitespace-nowrap text-[13px] font-semibold text-kd-blue">lowest bill</span>}
                  </p>
                  <div className="mt-1.5 h-2 max-w-md" aria-hidden="true"><div className="h-full rounded-r bg-kd-blue" style={{ width: `${(units / most) * 100}%` }} /></div>
                </div>
                <p className="text-right tabular-nums">
                  <span className="block font-display text-lg font-extrabold text-kd-ink">₹{inr(cost)}</span>
                  <span className="block text-[13px] text-kd-body">a month, {Math.round(kw * 10) / 10} kW</span>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[14px] leading-relaxed text-kd-body">
            This uses the largest area Symphony gives for one unit and {WORK_DAYS} working days a month, fan power only. Furnaces, boilers, a hot tin roof or a crowded floor need more.{" "}
            <a href={whatsappLink(`Hi, I need air cooling for a hall of ${l} × ${w} ft (${inr(area)} sq ft).`)} target="_blank" rel="noopener noreferrer" className={link}>Send us this hall on WhatsApp</a>
          </p>
        </div>
      </div>
    </section>
  );
};

/* ── Ducted range ────────────────────────────────────────────────────────── */

const LINEUP = [
  ...DUCT_COOLERS.map((c) => ({ img: c.img, name: c.short, h: c.dims[2] })),
  { img: MOVICOOL_XXL.img, name: "Movicool XXL", h: MOVICOOL_XXL.dims[2] },
];

const Ducted = () => (
  <section id="ducted" className="scroll-mt-20 border-t border-kd-ink/10 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading title="The systems we install" lead="Venti-Cool is Symphony's range for ducts and walls: a plastic body made for sun and rain, honeycomb pads on three or four sides, and one fan. The cooler sits outside and only the duct comes in." />
      <div className="relative overflow-x-auto">
        <ul className="flex min-w-[860px] items-end justify-between bg-[linear-gradient(to_top,transparent_31px,hsl(var(--kd-ink))_31px,hsl(var(--kd-ink))_33px,transparent_33px)] text-center text-[13px] font-semibold leading-[20px] text-kd-ink">
          <li>
            <svg viewBox="0 0 60 170" className="mx-auto h-[187px] w-auto text-kd-ink/30" role="img" aria-label="A person 1.7 metres tall, for scale">
              <g fill="currentColor"><circle cx="30" cy="13" r="12" /><path d="M12 32q18-9 36 0l4 58h-9l-3-34v114h-8l-2-68-2 68h-8V56l-3 34H8z" /></g>
            </svg>
            <span className="block pt-[13px]">1.7 m</span>
          </li>
          {LINEUP.map((m) => (
            <li key={m.img}>
              <img src={`${IC_IMG}/${m.img}.webp`} alt={`Symphony ${m.name}`} loading="lazy" style={{ height: m.h * 0.11 }} className="mx-auto w-auto max-w-none" />
              <span className="block pt-[13px]">{m.name}</span>
            </li>
          ))}
        </ul>
      </div>
      <SpecTable
        className="mt-10"
        price={false}
        caption="Symphony Venti-Cool industrial air coolers"
        columns={["Model", "Air, m³/h", "Area, up to", "Power", "Supply", "Air leaves from", "Duct, up to", "Outlets", "Tank, L", "Size, mm", "Weight in use, kg"]}
        rows={DUCT_COOLERS.map((c) => ({ id: c.id, name: `Symphony ${c.model}`, head: c.model, cells: [inr(c.cmh), `${inr(c.sqft)} sq ft`, `${c.kw} kW`, c.phase === 1 ? "230 V, 1 phase" : "415 V, 3 phase", c.discharge, c.duct, c.outlets, c.tank, c.dims.join(" × "), c.runKg] }))}
      />
      <p className="mt-4 max-w-3xl text-[14px] text-kd-body">Duct lengths are with one bend. Air volume falls as the duct gets longer. Symphony tests at 38 °C with a 23 °C wet bulb and allows 15% either way.</p>
    </div>
  </section>
);

/* ── Six ways to mount one ───────────────────────────────────────────────── */

const Unit = ({ x, y }: { x: number; y: number }) => (
  <g>
    <rect x={x} y={y} width="50" height="40" rx="5" fill="hsl(var(--kd-body))" />
    <rect x={x + 6} y={y + 5} width="38" height="6" rx="1" fill="hsl(var(--kd-sky))" />
    {[16, 21, 26, 31].map((d) => <line key={d} x1={x + 6} x2={x + 44} y1={y + d} y2={y + d} stroke="white" strokeWidth="2" opacity="0.75" />)}
  </g>
);
const Wall = ({ x = 128, y = 8, h = 152 }: { x?: number; y?: number; h?: number }) => <rect x={x} y={y} width="9" height={h} fill="hsl(var(--kd-ink))" opacity="0.35" />;
const Shelf = ({ x, y }: { x: number; y: number }) => <path d={`M${x} ${y}H128M${x + 12} ${y}L128 ${y - 34}`} stroke="hsl(var(--kd-ink))" strokeWidth="2.5" fill="none" />;
const Duct = ({ d }: { d: string }) => <path d={d} stroke="hsl(var(--kd-ink))" strokeOpacity="0.55" strokeWidth="16" fill="none" />;
const Arrow = ({ x, y, down }: { x: number; y: number; down?: boolean }) => (
  <path transform={`translate(${x} ${y})${down ? " rotate(90)" : ""}`} d="M0 0H22M14 -7L23 0L14 7" stroke="hsl(var(--kd-blue))" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
);
const Ground = () => <line x1="8" x2="192" y1="160" y2="160" stroke="hsl(var(--kd-ink))" strokeWidth="2" />;

const TOP_BOTTOM = "VC 11U, 20U, 25U and 40";
const MOUNTS = [
  { name: "On the ground outside", text: "Easiest to clean and service. The duct climbs the wall and goes in high up.", fits: TOP_BOTTOM, art: <><Ground /><Wall /><Duct d="M80 122V62Q80 44 98 44H142" /><Unit x={55} y={119} /><Arrow x={150} y={44} /></> },
  { name: "On a bracket, duct going up", text: "Keeps the yard clear when the inlet has to be high.", fits: TOP_BOTTOM, art: <><Wall /><Duct d="M88 98V52Q88 34 106 34H142" /><Unit x={63} y={96} /><Shelf x={58} y={138} /><Arrow x={150} y={34} /></> },
  { name: "On a bracket, duct going down", text: "For a high wall with the inlet lower than the cooler.", fits: TOP_BOTTOM, art: <><Wall /><Duct d="M88 66V94Q88 112 106 112H142" /><Unit x={63} y={24} /><Shelf x={58} y={66} /><Arrow x={150} y={112} /></> },
  { name: "Straight through the wall", text: "No duct at all. The fan blows into the hall through an opening.", fits: "VC 11U and 22S", art: <><Wall /><Duct d="M110 72H142" /><Unit x={66} y={52} /><Shelf x={60} y={94} /><Arrow x={150} y={72} /></> },
  { name: "On a shed roof, straight down", text: "The shortest duct. Good for the middle of a wide shed.", fits: TOP_BOTTOM, art: <><Ground /><Wall x={18} y={74} h={86} /><Wall x={173} y={74} h={86} /><Duct d="M100 60V112" /><path d="M10 72q5-7 10 0t10 0 10 0 10 0 10 0 10 0 10 0 10 0 10 0 10 0 10 0 10 0 10 0 10 0 10 0 10 0 10 0 10 0" stroke="hsl(var(--kd-ink))" strokeWidth="3" fill="none" /><Unit x={75} y={20} /><Arrow x={100} y={120} down /></> },
  { name: "On a flat roof, over the edge", text: "No hole in the slab. The duct turns over the parapet and enters through the wall.", fits: TOP_BOTTOM, art: <><Wall x={104} y={82} h={78} /><rect x="96" y="76" width="96" height="8" fill="hsl(var(--kd-ink))" opacity="0.6" /><Duct d="M152 38V32Q152 16 136 16H86Q70 16 70 32V104Q70 120 86 120H118" /><Unit x={127} y={36} /><Arrow x={126} y={120} /><Ground /></> },
];

const Mounting = () => (
  <section className="border-t border-kd-ink/10 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading title="Where the cooler goes" lead="The cooler has to stand in fresh air, never inside the hall. Which way we choose depends on your roof, your walls and which model fits." />
      <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {MOUNTS.map((m) => (
          <li key={m.name}>
            <svg viewBox="0 0 200 170" className="block w-full max-w-[300px]" aria-hidden="true">{m.art}</svg>
            <h3 className="mt-3 font-display text-lg font-bold text-kd-ink">{m.name}</h3>
            <p className="mt-1 text-[15px] leading-relaxed text-kd-body">{m.text}</p>
            <p className="mt-1 text-[14px] text-kd-ink/65">Fits {m.fits}</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 max-w-3xl border-l-4 border-kd-blue pl-5 text-[16px] leading-relaxed text-kd-ink">
        Hot air needs a way out too. If the hall has few openings, we add <Link to="/products/exhaust-fans" className={link}>exhaust fans</Link> on the far side, so the cool air is drawn across the whole floor.
      </p>
    </div>
  </section>
);

/* ── Cooler or AC ────────────────────────────────────────────────────────── */

const TABLE_T = [35, 40, 45];
const TABLE_RH = [20, 30, 40, 50, 60, 70];

const Fit = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-2 lg:gap-16">
      <div>
        <SectionHeading title="Evaporative cooling or air conditioning?" className="mb-6 md:mb-8" />
        <h3 className="font-display text-xl font-bold text-kd-ink">Evaporative cooling suits</h3>
        <p className="mt-2 text-[16px] leading-relaxed text-kd-body">Factories, warehouses, workshops, garment units, commercial kitchens, canteens, banquet halls, places of worship and showrooms with open doors. Big spaces with people, where fresh air matters as much as temperature.</p>
        <h3 className="mt-7 font-display text-xl font-bold text-kd-ink">Air conditioning suits</h3>
        <p className="mt-2 text-[16px] leading-relaxed text-kd-body">
          Sealed rooms, server rooms, medicine stores, and any process that needs a set temperature or dry air. Evaporative cooling adds moisture and follows the weather. For those we design <Link to="/products/ductable-ac" className={link}>ductable ACs</Link>, <Link to="/products/vrv-system" className={link}>VRV systems</Link> or <Link to="/products/chiller-system" className={link}>chillers</Link>.
        </p>
      </div>
      <div className="relative min-w-0 self-center overflow-x-auto">
        <table className="w-full text-center tabular-nums">
          <caption className="mb-4 text-left font-display text-xl font-bold text-kd-ink">How many degrees cooler the air comes out</caption>
          <thead>
            <tr className="text-[13px] text-kd-ink/65">
              <th scope="col" className="py-2 pr-2 text-left font-normal">Humidity</th>
              {TABLE_T.map((x) => <th key={x} scope="col" className="py-2 font-normal">{x} °C outside</th>)}
            </tr>
          </thead>
          <tbody>
            {TABLE_RH.map((h) => (
              <tr key={h}>
                <th scope="row" className="pr-2 text-left text-[15px] font-semibold text-kd-ink">{h}%</th>
                {TABLE_T.map((x) => {
                  const d = dropAt(x, h)!;
                  return (
                    <td key={x} className="p-[2px]">
                      <span className={cn("block rounded py-2.5 font-display text-lg font-bold", d >= 8.5 ? "text-white" : "text-kd-ink")} style={{ background: `hsl(218 64% ${Math.round(98 - d * 4.2)}%)` }}>{Math.round(d)}°</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-[14px] text-kd-body">Venti-Cool 20U, 22S and 25U, read from Symphony's chart.</p>
      </div>
    </div>
  </section>
);

/* ── Steel units ─────────────────────────────────────────────────────────── */

const Steel = () => (
  <section id="steel" className="scroll-mt-20 border-t border-kd-ink/10 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <div className="grid items-center gap-6 md:grid-cols-[1.4fr_1fr] md:gap-14">
        <SectionHeading title={<>SPS and SPU, up to 60,000&nbsp;m³/h</>} lead="Large units with a stainless steel chassis and a blower strong enough for long duct runs. For big plants, as each has a minimum order." className="mb-6 md:mb-8" />
        <img src={`${IC_IMG}/sps.webp`} alt="Symphony SPS industrial air cooler with side outlet" loading="lazy" className="w-full max-w-xs md:justify-self-end" />
      </div>
      <SpecTable
        className="mt-8"
        price={false}
        caption="Symphony SPS and SPU air coolers"
        columns={["Model", "Air, m³/h", "Air leaves from", "Motor", "Cooling", "Water evaporated", "Sound at 1 m", "Size, mm", "Weight in use", "Minimum order"]}
        rows={STEEL_COOLERS.map((c) => ({ id: c.id, name: `Symphony ${c.model}`, head: c.model, cells: [inr(c.cmh), c.discharge, `${c.kw} kW`, `${c.coolKw} kW`, `${c.water} L/h`, `${c.db} dB(A)`, c.dims.join(" × "), `${c.runKg} kg`, `${c.moq} units`] }))}
      />
    </div>
  </section>
);

/* ── Temporary cooling ───────────────────────────────────────────────────── */

const OnWheels = () => (
  <section id="portable" className="scroll-mt-20 border-t border-kd-ink/10 py-12 md:py-20">
    <div className="container mx-auto grid items-center gap-8 px-4 md:grid-cols-[minmax(0,280px)_1fr] md:gap-14">
      <img src={`${IC_IMG}/${MOVICOOL_XXL.img}.webp`} alt="Symphony Movicool XXL air cooler on wheels" loading="lazy" className="mx-auto max-h-72 w-auto md:max-h-[340px]" />
      <div>
        <h2 className="kd-display text-[clamp(1.75rem,3.4vw,2.5rem)] text-kd-ink">When ducting isn't possible</h2>
        <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-kd-body">
          For rented sheds, seasonal lines and events, the Movicool XXL rolls to where it is needed. It moves {inr(MOVICOOL_XXL.cmh)} m³/h for up to {inr(MOVICOOL_XXL.sqft)} sq ft on {MOVICOOL_XXL.kw} kW, from a 230 V socket and a {MOVICOOL_XXL.tank} L tank. Symphony's smaller Movicool, Air Force and Bouncer coolers, with 50 to 200 L tanks, suit canteens, offices and tents.
        </p>
      </div>
    </div>
  </section>
);

const IndustrialCooling = () => {
  const jsonLd = useMemo(buildCoolersJsonLd, []);
  return (
    <>
      <PageHead meta={COOLER_META} jsonLd={jsonLd} />
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Sites />
          <Process />
          <Sizer />
          <Weather />
          <Fit />
          <Mounting />
          <Ducted />
          <Steel />
          <OnWheels />
          <FaqSection title="Industrial cooling questions" faqs={COOLER_FAQS} />
          <EnquirePanel title="Send us the hall size and a few photos" text="Tell us the length, width and height, what makes heat inside, and where the doors and windows are. We come to see the site, then send a design and a quotation." message="Hi, we need cooling for our plant. Length, width and height: " />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default IndustrialCooling;
