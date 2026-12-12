import { Check, ClipboardCheck, HardHat, Siren, Snowflake, Star, Waves, Wrench, type LucideIcon } from "lucide-react";
import { BlueprintPanel, Eyebrow, IconTile, SectionHeading, toneClasses, type Tone } from "@/components/kd";
import { cn } from "@/lib/utils";

const STEPS: { stage: string; title: string; text: string; tags: string[]; tone: Tone; icon: LucideIcon }[] = [
  {
    stage: "Plan",
    icon: ClipboardCheck,
    title: "Free Site Visit & Consultation",
    text: "Complimentary site survey for every residential and commercial project.",
    tags: ["Load calculation", "System design", "Cost estimation"],
    tone: "sky",
  },
  {
    stage: "Build",
    icon: HardHat,
    title: "Expert Installation",
    text: "Certified technicians and proper commissioning of every system.",
    tags: ["Proper sizing", "Quality copper piping", "Gas charging & testing"],
    tone: "blue",
  },
  {
    stage: "Maintain",
    icon: Wrench,
    title: "Maintenance & AMC",
    text: "Regular servicing, repairs and annual maintenance contracts keep systems efficient.",
    tags: ["Deep cleaning", "Gas refilling", "Spare parts"],
    tone: "green",
  },
  {
    stage: "Support",
    icon: Siren,
    title: "24/7 Emergency Service",
    text: "Round-the-clock support for critical commercial installations and urgent repairs.",
    tags: ["Emergency hotline", "Same-day service", "Priority response"],
    tone: "orange",
  },
];

const WHY: { title: string; text: string; icon: LucideIcon; tone: Tone }[] = [
  { title: "Authorised Dealer", text: "Genuine products and valid warranties from leading brands.", icon: Check, tone: "red" },
  { title: "25+ Years Experience", text: "Residential and commercial HVAC installations across West UP.", icon: Snowflake, tone: "sky" },
  { title: "End-to-End Service", text: "Consultation, installation, maintenance and emergency support.", icon: Waves, tone: "green" },
  { title: "Rated 4.8★ on Google", text: "300+ verified reviews across our Bareilly & Shahjahanpur stores.", icon: Star, tone: "orange" },
];

/** Line drawing of a VRV system: outdoor units on the roof, refrigerant riser, indoor units per floor. */
const VrvBlueprint = () => (
  <svg viewBox="0 0 420 300" className="h-auto w-full" aria-hidden="true">
    <g fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="1.2" fill="#9fb0cc">
      <text x="80" y="42">VRV OUTDOOR UNITS</text>
      <text x="346" y="104">INDOOR</text>
      <text x="346" y="117">UNIT</text>
      <text x="304" y="170">REFRIGERANT</text>
      <text x="304" y="183">RISER</text>
    </g>
    <g fill="none" stroke="#c9d8ee" strokeWidth="1.4">
      <rect x="80" y="52" width="40" height="32" />
      <rect x="128" y="52" width="40" height="32" />
      <rect x="176" y="52" width="40" height="32" />
      <circle cx="100" cy="68" r="10" />
      <circle cx="148" cy="68" r="10" />
      <circle cx="196" cy="68" r="10" />
      <path d="M100 58v20M90 68h20M148 58v20M138 68h20M196 58v20M186 68h20" />
      <rect x="40" y="88" width="300" height="190" />
      <path d="M40 152h300M40 216h300" />
      {[0, 64, 128].map((dy) => (
        <g key={dy} transform={`translate(0,${dy})`}>
          <rect x="80" y="98" width="190" height="9" rx="2" />
          <rect x="250" y="96" width="30" height="13" rx="2" />
          <path d="M110 112v18M150 112v18M190 112v18" />
        </g>
      ))}
      <path d="M10 280h400" />
    </g>
    <path d="M222 66h76v214" stroke="#e7843b" strokeWidth="2" fill="none" />
    <path d="M222 72h68v208" stroke="#47a6dc" strokeWidth="2" fill="none" />
  </svg>
);


// Line colour runs through the four step colours in order.
const LINE = "linear-gradient(var(--kd-dir), hsl(var(--kd-sky)), hsl(var(--kd-blue)), hsl(var(--kd-green)), hsl(var(--kd-orange)))";

/** Phones: vertical timeline down the left. lg+: horizontal timeline with the markers on one line. */
const Timeline = () => (
  <ol className="relative grid gap-5 lg:grid-cols-4 lg:gap-6">
    {/* lg+: one horizontal line from the first marker to the last */}
    <span
      aria-hidden="true"
      className="absolute left-[12.5%] right-[12.5%] top-[86px] hidden h-[3px] rounded-full [--kd-dir:to_right] lg:block"
      style={{ backgroundImage: LINE }}
    />
    {STEPS.map((s, i) => (
      <li key={s.title} className="relative grid grid-cols-[46px_1fr] gap-x-4 lg:flex lg:flex-col lg:items-center lg:text-center">
        {/* Phones: segment from this marker down to the next one; none after the last step */}
        {i < STEPS.length - 1 && (
          <span
            aria-hidden="true"
            className="absolute left-[21.5px] top-[23px] h-[calc(100%+1.25rem)] w-[3px] lg:hidden"
            style={{ backgroundImage: `linear-gradient(to bottom, hsl(var(--kd-${s.tone})), hsl(var(--kd-${STEPS[i + 1].tone})))` }}
          />
        )}
        {/* lg: stage label above the line */}
        <span className={cn("kd-mono mb-4 hidden text-[11px] lg:block", toneClasses[s.tone].text)}>
          Step {String(i + 1).padStart(2, "0")} · {s.stage}
        </span>
        {/* Marker */}
        <span className="relative z-10 flex flex-col items-center">
          <span
            className={cn(
              "grid h-[46px] w-[46px] place-items-center rounded-full text-white ring-[6px] ring-kd-soft lg:h-[54px] lg:w-[54px]",
              toneClasses[s.tone].bg,
            )}
          >
            <s.icon className="h-5 w-5 lg:h-6 lg:w-6" aria-hidden="true" />
          </span>
        </span>
        {/* Card */}
        <div className="rounded-[14px] border border-border bg-card p-4 shadow-[var(--shadow-card)] lg:mt-6 lg:flex lg:w-full lg:flex-1 lg:flex-col lg:p-6">
          <span className={cn("kd-mono text-[10px] lg:hidden", toneClasses[s.tone].text)}>
            Step {String(i + 1).padStart(2, "0")} · {s.stage}
          </span>
          <h3 className="mt-1 font-display text-lg font-bold leading-tight text-kd-ink lg:mt-0 lg:text-xl">{s.title}</h3>
          <p className="mt-1.5 text-[15px] text-kd-body lg:mt-2">{s.text}</p>
          <ul className="mt-3 flex flex-wrap gap-1.5 lg:mt-auto lg:justify-center lg:pt-5">
            {s.tags.map((t) => (
              <li key={t} className="rounded-[5px] bg-kd-chip px-2 py-1 font-mono text-[11px] text-kd-body">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </li>
    ))}
  </ol>
);

const ProcessSection = () => (
  <section className="bg-kd-soft py-10 md:py-24">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="End-to-end delivery"
        title={<>From Site Survey to<br className="hidden sm:block" /> 24/7 Support</>}
        aside={
          <p className="hidden text-kd-body md:block">
            One accountable team for the whole life of your HVAC system: consultation, installation, maintenance and emergency
            support.
          </p>
        }
      />

      <Timeline />

      <BlueprintPanel className="mt-8 grid items-center gap-10 md:mt-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Eyebrow onDark>Why choose us</Eyebrow>
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            {WHY.map((w) => (
              <li key={w.title} className="flex gap-4">
                <IconTile icon={w.icon} tone={w.tone} size="sm" />
                <div>
                  <b className="block font-display text-base font-bold text-white md:text-lg">{w.title}</b>
                  <span className="text-sm text-kd-on-navy-muted md:text-[15px]">{w.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="hidden md:block">
          <VrvBlueprint />
        </div>
      </BlueprintPanel>
    </div>
  </section>
);

export default ProcessSection;
