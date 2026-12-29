import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BlueprintPanel, DashList, SectionHeading } from "@/components/kd";
import { Crumbs, EnquirePanel, FaqSection, PageHead, Pill, Price, Slider, SpecTable } from "@/components/range";
import { ACCESSORIES, DUCT_MARGIN, FAN_FAQS, FAN_IMG, FAN_SECTIONS, MODEL_COUNT, ROOMS, fanId, findFans, type Family, type Mount } from "@/data/fans";
import { FANS_META, buildFansJsonLd } from "@/seo/fans";
import { cn } from "@/lib/utils";

const fmt = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
const cfm = (n: number) => fmt(n / 1.699);

const MOUNTS: { id: Mount; label: string }[] = [
  { id: "wall", label: "In a wall" },
  { id: "ceiling", label: "In the ceiling" },
  { id: "duct", label: "In a duct" },
];

/* ── Hero: size a fan from the room ──────────────────────────────────────── */

const Finder = () => {
  const [room, setRoom] = useState(ROOMS[0]);
  const [size, setSize] = useState(ROOMS[0].size);
  const [mount, setMount] = useState<Mount>(ROOMS[0].mount);
  const volume = size[0] * size[1] * size[2];
  const need = volume * room.ach * DUCT_MARGIN;
  const found = findFans(need, mount);
  const set = (i: number, n: number) => setSize(size.map((v, j) => (j === i ? n : v)) as [number, number, number]);
  return (
    <BlueprintPanel className="p-5 md:p-7">
      <h2 className="font-display text-xl font-extrabold text-white">Find a fan for your room</h2>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Kind of room">
        {ROOMS.map((r) => (
          <Pill key={r.name} onDark on={room.name === r.name} onClick={() => { setRoom(r); setSize(r.size); setMount(r.mount); }}>{r.name}</Pill>
        ))}
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        {["Length", "Width", "Height"].map((l, i) => (
          <Slider key={l} label={l} value={size[i]} display={`${size[i]} m`} min={i === 2 ? 2 : 1} max={i === 2 ? 8 : 20} step={0.1} onChange={(n) => set(i, n)} />
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Where the fan goes">
        {MOUNTS.map((m) => (
          <Pill key={m.id} onDark on={mount === m.id} onClick={() => setMount(m.id)}>{m.label}</Pill>
        ))}
      </div>
      <div className="mt-6 rounded-[14px] bg-white p-4 text-kd-ink sm:p-5" aria-live="polite">
        <p className="font-display text-2xl font-extrabold">{fmt(need)} m³/h <span className="text-base font-semibold text-kd-body">({cfm(need)} CFM)</span></p>
        <p className="mt-1 text-[14px] text-kd-body">{fmt(volume)} m³ of air changed {room.ach} times an hour, plus a quarter for the duct.</p>
        {found.length ? (
          <ul className="mt-3">
            {found.map(({ family, fan }) => (
              <li key={fan.model} className="grid grid-cols-[48px_1fr_auto] items-center gap-3 border-t border-kd-ink/10 py-2">
                <img src={`${FAN_IMG}/${family.img}.webp`} alt="" width={48} height={44} className="h-11 w-12 object-contain" />
                <span className="text-[14px]"><strong className="font-display">{fan.model}</strong><span className="block text-[13px] text-kd-body">{fmt(fan.flow)} m³/h{fan.db ? `, ${fan.db} dB` : ""}</span></span>
                <Price id={fanId(fan.model)} name={`Astberg ${fan.model} fan`} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 border-t border-kd-ink/10 pt-3 text-[15px] text-kd-body">No single fan of this kind is big enough. Try another position, or use two fans.</p>
        )}
      </div>
      <p className="mt-3 text-[13px] text-kd-on-navy-muted">Air changes are typical design values. We confirm the fan against your duct length and bends.</p>
    </BlueprintPanel>
  );
};

const Hero = () => (
  <section className="border-b border-kd-ink/10 bg-[radial-gradient(90%_90%_at_0%_0%,hsl(var(--kd-green)/0.14),transparent_65%)]">
    <div className="container mx-auto grid gap-10 px-4 pb-12 pt-8 md:pb-16 md:pt-14 lg:grid-cols-[0.95fr_1.1fr] lg:gap-14">
      <div className="self-center">
        <Crumbs name="Exhaust & Inline Fans" />
        <h1 className="kd-display text-[clamp(2.3rem,5.4vw,4.25rem)] text-kd-ink">Exhaust and inline fans, from a bathroom to a car park.</h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-kd-body md:text-lg">
          {MODEL_COUNT} Astberg fans that move 85 to 72,000 m³ of air an hour, with the ducts and grilles to go with them. Supplied and fitted in Bareilly and West UP.
        </p>
        <nav aria-label="Fan types" className="mt-7 max-w-xl border-t border-kd-ink/15">
          {FAN_SECTIONS.map((s) => {
            const flows = s.families.flatMap((x) => x.fans.map((n) => n.flow));
            return (
              <a key={s.id} href={`#${s.id}`} className="group flex items-baseline justify-between gap-4 border-b border-kd-ink/15 py-3">
                <span className="font-display text-lg font-bold text-kd-ink group-hover:text-kd-blue">{s.title}</span>
                <span className="whitespace-nowrap text-[13px] tabular-nums text-kd-body">up to {fmt(Math.max(...flows))} m³/h</span>
              </a>
            );
          })}
        </nav>
      </div>
      <Finder />
    </div>
  </section>
);

/* ── Catalogue ───────────────────────────────────────────────────────────── */

/** Small wall fans have one or two sizes each: a photo card says it all. */
const WallCard = ({ x }: { x: Family }) => (
  <li className="flex flex-col">
    <img src={`${FAN_IMG}/${x.img}.webp`} alt={`Astberg ${x.name} bathroom exhaust fan`} loading="lazy" className="h-36 w-full object-contain md:h-48" />
    <h3 className="mt-4 font-display text-lg font-extrabold text-kd-ink">{x.name}</h3>
    <p className="mt-1 text-[14px] text-kd-body">{x.text}</p>
    <ul className="mt-auto pt-3">
      {x.fans.map((n) => (
        <li key={n.model} className="flex flex-wrap items-baseline justify-between gap-x-3 border-t border-kd-ink/10 py-2 text-[13px] text-kd-body">
          <span><strong className="text-kd-ink">{n.model}</strong> {n.flow} m³/h, {n.watts} W, {n.db} dB, Ø{n.duct}</span>
          <Price id={fanId(n.model)} name={`Astberg ${n.model} fan`} />
        </li>
      ))}
    </ul>
  </li>
);

const COLS = [
  { h: "Airflow, m³/h", get: (n: Family["fans"][number]) => (n.low ? `${fmt(n.low)}–${fmt(n.flow)}` : fmt(n.flow)), has: () => true },
  { h: "Pressure", get: (n: Family["fans"][number]) => (n.pa ? `${n.pa} Pa` : "–"), has: (n: Family["fans"][number]) => !!n.pa },
  { h: "Power", get: (n: Family["fans"][number]) => (n.watts ? `${fmt(n.watts)} W` : "–"), has: (n: Family["fans"][number]) => !!n.watts },
  { h: "Sound", get: (n: Family["fans"][number]) => (n.db ? `${n.db} dB` : "–"), has: (n: Family["fans"][number]) => !!n.db },
  { h: "Duct", get: (n: Family["fans"][number]) => (n.duct ? `${n.duct} mm` : "–"), has: (n: Family["fans"][number]) => !!n.duct },
  { h: "Motor or thrust", get: (n: Family["fans"][number]) => n.extra ?? "–", has: (n: Family["fans"][number]) => !!n.extra },
];

const FamilyRow = ({ x }: { x: Family }) => {
  const cols = COLS.filter((c) => x.fans.some(c.has));
  return (
    <div className="grid gap-5 border-t border-kd-ink/15 py-8 md:grid-cols-[190px_1fr] md:gap-8 lg:grid-cols-[210px_0.55fr_1.45fr] lg:gap-10">
      <img src={`${FAN_IMG}/${x.img}.webp`} alt={`Astberg ${x.name}`} loading="lazy" className="h-36 w-full object-contain object-left md:h-40 md:object-center" />
      <div>
        <h3 className="font-display text-xl font-extrabold text-kd-ink">{x.name}</h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-kd-body">{x.text}</p>
      </div>
      <SpecTable
        className="min-w-0 md:col-span-2 lg:col-span-1"
        caption={`Astberg ${x.name} sizes`}
        columns={["Model", ...cols.map((c) => c.h)]}
        rows={x.fans.map((n) => ({ id: fanId(n.model), name: `Astberg ${n.model}`, head: n.model, cells: cols.map((c) => c.get(n)) }))}
      />
    </div>
  );
};

const Range = () => (
  <>
    {FAN_SECTIONS.map((s, i) => (
      <section key={s.id} id={s.id} className={cn("scroll-mt-20 py-12 md:py-20", i > 0 && "border-t-2 border-kd-ink")}>
        <div className="container mx-auto px-4">
          <SectionHeading title={s.title} lead={s.lead} />
          {s.id === "bathroom" ? (
            <ul className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {s.families.map((x) => <WallCard key={x.id} x={x} />)}
            </ul>
          ) : (
            s.families.map((x) => <FamilyRow key={x.id} x={x} />)
          )}
        </div>
      </section>
    ))}
  </>
);

const Ducts = () => (
  <section className="border-t-2 border-kd-ink py-12 md:py-20">
    <div className="container mx-auto grid gap-8 px-4 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="kd-display text-[clamp(1.75rem,3.4vw,2.5rem)] text-kd-ink">Ducts and fittings</h2>
        <p className="mt-3 text-[16px] leading-relaxed text-kd-body">A good fan on a crushed duct moves little air. We supply the whole run and can install it. For galvanised ducting to larger systems, see our <Link to="/products/ductable-ac" className="font-semibold text-kd-blue hover:underline">ductable AC page</Link>.</p>
        <p className="mt-4 text-[16px] leading-relaxed text-kd-body">Need fresh air in an air-conditioned room? An <Link to="/products/ventilation-hrv#astberg" className="font-semibold text-kd-blue hover:underline">energy recovery ventilator</Link> wastes less cooling than an exhaust fan. Want the hall cooler as well? See <Link to="/products/industrial-cooling" className="font-semibold text-kd-blue hover:underline">industrial cooling</Link>.</p>
      </div>
      <DashList items={ACCESSORIES} className="mt-0 content-start sm:grid-cols-2 sm:gap-x-8" />
    </div>
  </section>
);

const ExhaustFans = () => {
  const jsonLd = useMemo(buildFansJsonLd, []);
  return (
    <>
      <PageHead meta={FANS_META} jsonLd={jsonLd} />
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Range />
          <Ducts />
          <FaqSection title="Exhaust fan questions" faqs={FAN_FAQS} />
          <EnquirePanel title="Send us the room size" text="Tell us the length, width and height, and where the air can leave. We reply with the fan, the duct and a price." message="Hi, I need an exhaust fan. Room size and use: " />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default ExhaustFans;
