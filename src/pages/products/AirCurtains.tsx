import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SectionHeading } from "@/components/kd";
import { Crumbs, EnquirePanel, FaqSection, PageHead, Slider, SpecTable } from "@/components/range";
import { AC_IMG, BIRLA_CURTAINS, CURTAIN_FAQS, MITZVAH, MITZVAH_FAMILIES, pickCurtain } from "@/data/air-curtains";
import { CURTAIN_META, buildCurtainsJsonLd } from "@/seo/air-curtains";
import { whatsappLink } from "@/lib/site";

/* ── Hero: a door you can resize ─────────────────────────────────────────── */

const FT = 34; // px per foot in the drawing
const VW = 640;
const FLOOR = 430;

const Door = ({ w, h, units, size }: { w: number; h: number; units: number; size: number }) => {
  const doorW = w * FT;
  const doorH = h * FT;
  const x = (VW - doorW) / 2;
  const top = FLOOR - doorH;
  const unitW = size * FT;
  const ux = (VW - unitW * units) / 2;
  const jets = Math.round((unitW * units) / 17);
  return (
    <svg viewBox={`0 0 ${VW} 460`} className="block w-full" role="img" aria-label={`A ${w} by ${h} foot door with ${units} air curtain${units > 1 ? "s" : ""} of ${size} feet above it`}>
      <rect width={VW} height={FLOOR} fill="hsl(var(--kd-navy-2))" />
      <rect x={x} y={top} width={doorW} height={doorH} fill="hsl(var(--kd-orange))" opacity="0.28" />
      <rect x={x} y={top} width={doorW} height={doorH} fill="none" stroke="white" strokeOpacity="0.5" strokeWidth="2" />
      <g stroke="hsl(var(--kd-sky))" strokeWidth="3" strokeLinecap="round" className="motion-safe:[&_line]:animate-[kd-jet_1.1s_linear_infinite]">
        {Array.from({ length: jets }, (_, i) => {
          const jx = ux + ((i + 0.5) * unitW * units) / jets;
          return <line key={i} x1={jx} x2={jx} y1={top + 4} y2={FLOOR - 6} strokeDasharray="16 14" opacity={i % 2 ? 0.55 : 0.95} />;
        })}
      </g>
      {Array.from({ length: units }, (_, i) => (
        <g key={i}>
          <rect x={ux + i * unitW + 1} y={top - 27} width={unitW - 2} height={27} rx="6" fill="white" />
          <text x={ux + (i + 0.5) * unitW} y={top - 9} textAnchor="middle" fontSize="14" fontWeight="700" fill="hsl(var(--kd-navy))">{size} ft</text>
        </g>
      ))}
      {/* A 5 ft 7 in person, for scale. */}
      <g fill="white" opacity="0.92" transform={`translate(${VW / 2} ${FLOOR})`}>
        <circle cx="0" cy={-5.58 * FT + 13} r="13" />
        <path d={`M-17 ${-4.6 * FT} q17 -12 34 0 l3 ${1.9 * FT} h-9 l-2 ${2.7 * FT} h-7 l-2 ${-2.4 * FT} l-2 ${2.4 * FT} h-7 l-2 ${-2.7 * FT} h-9 z`} />
      </g>
      <line x1="0" x2={VW} y1={FLOOR} y2={FLOOR} stroke="white" strokeOpacity="0.5" strokeWidth="2" />
      <text x={VW / 2} y="451" textAnchor="middle" fontSize="15" fill="white">{w} ft wide, {h} ft high</text>
    </svg>
  );
};

const Hero = () => {
  const [w, setW] = useState(6);
  const [h, setH] = useState(8);
  const p = pickCurtain(w, h);
  const what = `${p.units > 1 ? `${p.units} × ` : ""}${p.size} ft air curtain${p.units > 1 ? "s" : ""}`;
  return (
    <section className="kd-grid-bg text-kd-on-navy">
      <style>{"@keyframes kd-jet{to{stroke-dashoffset:-30}}"}</style>
      <div className="container mx-auto grid gap-8 px-4 pb-12 pt-8 md:pb-20 md:pt-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <div>
          <Crumbs name="Air Curtains" onDark />
          <h1 className="kd-display text-[clamp(2.4rem,5.8vw,4.5rem)] text-white">Air curtains: leave the door open, keep the cool in.</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-kd-on-navy-muted md:text-lg">
            A sheet of fast air across the doorway slows heat, dust and flies while customers walk straight through. From Birla Aircon and Mitzvah, fitted in Bareilly and West UP.
          </p>
          <div className="mt-8 grid max-w-xl gap-5">
            <Slider label="Door width" value={w} display={`${w} ft`} min={2} max={16} step={0.5} onChange={setW} />
            <Slider label="Door height" value={h} display={`${h} ft`} min={6.5} max={11} step={0.5} onChange={setH} />
          </div>
          <div className="mt-6 max-w-xl border-t border-white/20 pt-5" aria-live="polite">
            {p.brands.length ? (
              <>
                <p className="font-display text-2xl font-extrabold text-white md:text-3xl">{what}</p>
                <p className="mt-1 text-[16px] text-kd-on-navy-muted">
                  {p.brands.join(" or ")}. {p.brands.length > 1 ? `The Birla size uses ${p.watts} W.` : "At this height Birla's 8 ft reach is too short."}
                </p>
                <a href={whatsappLink(`Hi, I'd like a price for ${what} for a door ${w} ft wide and ${h} ft high.`)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-semibold text-white underline underline-offset-4">Get a price for this door</a>
              </>
            ) : (
              <>
                <p className="font-display text-2xl font-extrabold text-white">Too high for a standard unit</p>
                <p className="mt-1 text-[16px] text-kd-on-navy-muted">Above 10 ft you need an industrial air curtain. Send us the door size and we will find one.</p>
              </>
            )}
          </div>
        </div>
        <div className="self-center overflow-hidden rounded-[18px] border border-white/15">
          <Door w={w} h={h} units={p.units} size={p.size} />
        </div>
      </div>
    </section>
  );
};

/* ── Where they go ───────────────────────────────────────────────────────── */

const PLACES = [
  { name: "Shops and showrooms", text: "The door can stay open in June without the AC cooling the street." },
  { name: "Restaurants and sweet shops", text: "Keeps flies and road dust away from the counter." },
  { name: "Hospitals and clinics", text: "Holds back outside dust at the entrance and the OPD door." },
  { name: "Cold rooms", text: "Less warm, wet air gets in each time the door opens, so less ice forms.", link: { to: "/products/cold-room", label: "See cold rooms" } },
  { name: "Factories and food plants", text: "Separates a dusty bay from a clean one without a door that forklifts must stop for." },
  { name: "Offices and banks", text: "Steady comfort at the reception desk nearest the entrance." },
];

const Uses = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading title="Doors that need one" />
      <dl className="grid gap-x-10 gap-y-0 md:grid-cols-2">
        {PLACES.map((p) => (
          <div key={p.name} className="grid gap-1 border-t border-kd-ink/15 py-5 sm:grid-cols-[200px_1fr] sm:gap-5">
            <dt className="font-display text-lg font-bold text-kd-ink">{p.name}</dt>
            <dd className="text-[16px] leading-relaxed text-kd-body">
              {p.text} {p.link && <Link to={p.link.to} className="font-semibold text-kd-blue hover:underline">{p.link.label}</Link>}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

/* ── Ranges ──────────────────────────────────────────────────────────────── */

const Birla = () => (
  <section id="birla" className="scroll-mt-20 border-t border-kd-ink/10 py-12 md:py-24">
    <div className="container mx-auto grid gap-8 px-4 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <div>
        <SectionHeading title={<>Birla Aircon, for doors up to 8&nbsp;ft</>} lead="Seven widths from 2 to 7 ft. Heavy body in aluminium and painted steel, with a vane to steer the air. Every size is 210 mm deep and 230 mm high." className="mb-6 md:mb-8" />
        <img src={`${AC_IMG}/birla.webp`} alt="Birla Aircon white air curtain" loading="lazy" className="w-full max-w-xl" />
      </div>
      <SpecTable
        caption="Birla Aircon air curtains"
        columns={["Model", "Width", "Width, mm", "Power"]}
        rows={BIRLA_CURTAINS.map((c) => ({ id: c.id, name: `Birla Aircon ${c.model} air curtain`, head: c.model, cells: [`${c.ft} ft`, c.mm.toLocaleString("en-IN"), `${c.watts} W`] }))}
      />
    </div>
  </section>
);

const Mitzvah = () => (
  <section id="mitzvah" className="scroll-mt-20 border-t border-kd-ink/10 py-12 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        title={<>Mitzvah, for doors up to 10&nbsp;ft</>}
        lead={`Ten series that move air at up to ${MITZVAH.high} m/s, or ${MITZVAH.low} m/s on low, at ${MITZVAH.db} dB(A). They differ in finish, air intake and controls. Made near Delhi, with a 1-year warranty on parts.`}
      />
      <div className="grid gap-14">
        {MITZVAH_FAMILIES.map((f) => (
          <div key={f.id} className="grid gap-6 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
            <div>
              <img src={`${AC_IMG}/${f.img}.webp`} alt={f.alt} loading="lazy" className="h-36 w-full object-contain object-left md:h-44" />
              <h3 className="mt-3 font-display text-2xl font-extrabold text-kd-ink">{f.name}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-kd-body">{f.text}</p>
            </div>
            <SpecTable
              className="self-center"
              caption={`Mitzvah ${f.name} air curtains`}
              columns={["Series", "Front", "Body", "Air intake", "Widths", "Control"]}
              rows={f.series.map((s) => ({ id: `mitzvah-${s.code.toLowerCase()}`, name: `Mitzvah ${s.code} air curtain`, head: s.code, cells: [s.front, s.chassis, s.suction, s.sizes, s.control] }))}
            />
          </div>
        ))}
      </div>
      <p className="mt-8 max-w-3xl text-[14px] text-kd-body">All run on 220 V single phase. ASP, ASS and the R and S series can also be ordered for 440 V three phase.</p>
    </div>
  </section>
);

const AirCurtains = () => {
  const jsonLd = useMemo(buildCurtainsJsonLd, []);
  return (
    <>
      <PageHead meta={CURTAIN_META} jsonLd={jsonLd} />
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Uses />
          <Birla />
          <Mitzvah />
          <FaqSection title="Air curtain questions" faqs={CURTAIN_FAQS} />
          <EnquirePanel title="Send us a photo of the door" text="Add the width and height. We reply with the size, the finish that suits the place and a price with fitting." message="Hi, I need an air curtain. Door width and height: " />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AirCurtains;
