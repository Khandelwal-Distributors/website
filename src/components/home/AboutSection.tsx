import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Building2, ShieldCheck, type LucideIcon } from "lucide-react";
import { BRANDS, Eyebrow, StatStrip } from "@/components/kd";
import daikin from "@/assets/brands/daikin-logo.jpg";
import daikinWordmark from "@/assets/brands/daikin-wordmark.png";
import mitsubishi from "@/assets/brands/mitsubishi-logo.jpg";
import carrier from "@/assets/brands/carrier-logo.jpg";
import voltas from "@/assets/brands/voltas-logo.jpg";
import midea from "@/assets/brands/midea-logo.jpg";
import godrej from "@/assets/brands/godrej-logo.jpg";
import cruise from "@/assets/brands/cruise-logo.jpg";

const LOGOS: Record<string, string> = {
  Daikin: daikin,
  "Mitsubishi Heavy": mitsubishi,
  Carrier: carrier,
  Voltas: voltas,
  Midea: midea,
  Godrej: godrej,
  Cruise: cruise,
};

const PLAZA: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Certified expertise", text: "Certified technicians for professional installation and commissioning.", icon: BadgeCheck },
  { title: "100% genuine", text: "Authentic Daikin products with full manufacturer warranty.", icon: ShieldCheck },
  { title: "Home to VRV", text: "Splits, cassettes, ductables, VRV and chillers under one roof.", icon: Building2 },
];

const AboutSection = () => (
  <section className="py-10 md:py-24">
    <div className="container mx-auto px-4">
      <div className="grid gap-4 lg:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="kd-display text-[clamp(1.875rem,4vw,2.875rem)]">Your HVAC Project Partner in West Uttar Pradesh</h2>
        </div>
        <div className="space-y-3 lg:pt-9">
          <p className="text-[17px] text-kd-ink md:text-lg">
            An HVAC contractor and authorised dealer delivering climate control for commercial buildings, hospitals, hotels,
            institutions and homes.
          </p>
          <p className="text-kd-body">
            For more than 25 years we have taken projects end to end, from free site survey and heat-load calculation through
            system design, installation, commissioning and long-term maintenance.
          </p>
        </div>
      </div>

      <StatStrip
        className="mt-8 md:mt-12"
        stats={[
          { value: "25", suffix: "+", label: "Years of HVAC experience" },
          { value: "1000", suffix: "+", label: "Projects completed" },
          { value: "50K", suffix: "+", label: "Installations" },
          { value: "24/7", label: "Emergency support" },
        ]}
      />

      {/* Daikin Solution Plaza */}
      <div className="mt-6 grid overflow-hidden rounded-[18px] border border-border bg-card shadow-[var(--shadow-card)] md:mt-10 lg:grid-cols-[minmax(0,360px)_1fr]">
        <div className="relative flex flex-col justify-between gap-6 overflow-hidden bg-kd-blue p-5 text-white md:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:28px_28px]"
          />
          <div className="relative flex items-center gap-4 lg:flex-col lg:items-start">
            <span className="flex h-16 w-36 flex-none items-center justify-center rounded-xl bg-white px-4 shadow-lg md:h-20 md:w-48 md:px-5">
              <img src={daikinWordmark} alt="Daikin" loading="lazy" className="h-auto w-full object-contain" />
            </span>
            <span>
              <span className="kd-mono block text-[10px] text-white/75 md:text-[11px]">Official partner</span>
              <b className="mt-1 block font-display text-xl font-extrabold leading-tight md:text-2xl">Daikin Solution Plaza</b>
            </span>
          </div>
          <Link
            to="/brands/daikin"
            className="relative inline-flex w-fit items-center gap-1.5 rounded-[10px] bg-white px-4 py-2.5 text-sm font-semibold text-kd-blue transition-colors hover:bg-white/90"
          >
            Explore the Daikin range <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="p-5 md:p-8">
          <h3 className="font-display text-xl font-bold leading-tight text-kd-ink md:text-2xl">
            Daikin&apos;s full range, backed by certified expertise
          </h3>
          <p className="mt-2 max-w-2xl text-[15px] text-kd-body md:text-base">
            As an official Daikin Solution Plaza we supply, install and service everything from home splits to VRV and chiller
            systems, with certified technicians on every job.
          </p>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-3 sm:gap-3 md:mt-6 md:gap-4">
            {PLAZA.map((f) => (
              <li key={f.title} className="flex gap-3 sm:flex-col sm:rounded-xl sm:bg-kd-soft sm:p-4">
                <f.icon className="h-5 w-5 flex-none text-kd-blue md:h-6 md:w-6" aria-hidden="true" />
                <span>
                  <b className="block text-[15px] font-semibold leading-snug text-kd-ink">{f.title}</b>
                  <span className="text-[13.5px] leading-snug text-kd-body sm:text-sm">{f.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Brands: moving logo row (list rendered twice for a seamless loop; pauses on hover) */}
      <div className="mt-8 md:mt-14">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-1">
          <Eyebrow className="mb-0">Authorised dealer for leading brands</Eyebrow>
          <p className="text-sm text-kd-body md:text-[15px]">
            Genuine products and valid warranties on every project.
          </p>
        </div>
        <div className="relative -mx-4 mt-4 overflow-hidden md:mx-0 md:mt-6">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-background to-transparent md:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-background to-transparent md:w-24" />
          <ul className="flex w-max animate-scroll py-1 motion-reduce:animate-none">
            {[...BRANDS, ...BRANDS].map((b, i) => {
              const copy = i >= BRANDS.length;
              return (
                <li key={i} className="pr-3 md:pr-4" aria-hidden={copy || undefined}>
                  <Link
                    to={b.path}
                    tabIndex={copy ? -1 : undefined}
                    className="grid h-20 w-40 place-items-center rounded-xl border border-border bg-white p-3 shadow-[var(--shadow-card)] transition-transform hover:-translate-y-0.5 md:h-24 md:w-52 md:p-4"
                  >
                    <img src={LOGOS[b.name]} alt={copy ? "" : b.name} loading="lazy" className="max-h-12 w-auto rounded-lg object-contain md:max-h-14" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
