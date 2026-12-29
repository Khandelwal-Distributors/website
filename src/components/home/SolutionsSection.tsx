import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { DISCIPLINES, IconTile, SectionHeading, toneClasses, type Discipline } from "@/components/kd";
import { cn } from "@/lib/utils";
import vrv from "@/assets/vrv-image.webp";
import heatPump from "@/assets/heat-pump.jpg";
import ahu from "@/assets/ahu-system.jpg";
import coldRoom from "@/assets/cold-room.jpg";

// Photo and one-line summary per discipline (summaries follow brochure page 11).
const VISUALS: Record<Discipline["id"], { image: string; alt: string; text: string }> = {
  cooling: {
    image: vrv,
    alt: "Daikin VRV outdoor units installed on site",
    text: "VRV / VRF, water- and air-cooled chillers, concealed ductables, cassettes, towers, splits and industrial cooling for factories.",
  },
  heating: {
    image: heatPump,
    alt: "Heat pump water heater installed outside a building",
    text: "Heat pump water heaters up to 7× more efficient than geysers, Daikin hot water generators and solar heaters.",
  },
  air: {
    image: ahu,
    alt: "Air handling and ventilation units with ducting",
    text: "Air handling units, heat recovery ventilation, exhaust fans, air curtains and turnkey modular operation theatres.",
  },
  "cold-water": {
    image: coldRoom,
    alt: "Walk-in cold room with steel panels",
    text: "Walk-in cold rooms, deep freezers, visi coolers, commercial kitchen refrigeration, water coolers, dispensers, RO plants and pumps.",
  },
};

const SolutionsSection = () => (
  <section className="bg-kd-soft py-10 md:py-24" id="solutions">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Our comprehensive offerings"
        title={<>Complete HVAC Solutions,<br className="hidden sm:block" /> Four Disciplines</>}
        aside={
          <p className="hidden text-kd-body md:block">
            Systems selected for performance, energy efficiency and reliability across every kind of project.
          </p>
        }
      />
      <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
        {DISCIPLINES.map((d, i) => {
          const v = VISUALS[d.id];
          return (
            <article
              key={d.id}
              className="group flex flex-col overflow-hidden rounded-[18px] border border-border bg-card shadow-[var(--shadow-card)]"
            >
              <Link to={d.categories[0].path} className="relative block aspect-[16/8] overflow-hidden bg-kd-navy sm:aspect-[16/7]">
                <img
                  src={v.image}
                  alt={v.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-kd-navy via-kd-navy/50 to-transparent" />
                <span className={cn("absolute inset-x-0 top-0 h-1", toneClasses[d.tone].bg)} />
                <span className="kd-mono absolute right-4 top-4 rounded-full bg-kd-navy/70 px-2.5 py-1 text-[10px] text-white backdrop-blur">
                  {String(i + 1).padStart(2, "0")} / 04
                </span>
                <div className="absolute inset-x-0 bottom-0 flex items-end gap-3 p-4 md:p-6">
                  <IconTile icon={d.icon} tone={d.tone} />
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl font-extrabold leading-tight tracking-[-0.02em] text-white md:text-[28px]">
                      {d.name}
                    </h3>
                    <span className="kd-mono block truncate text-[10px] text-kd-on-navy md:text-[11px]">{d.short}</span>
                  </div>
                </div>
              </Link>

              <div className="flex flex-1 flex-col p-4 md:p-6">
                <p className="text-[15px] text-kd-body md:text-base">{v.text}</p>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 md:mt-4 md:gap-x-6">
                  {d.categories.map((c) => (
                    <li key={c.path}>
                      <Link
                        to={c.path}
                        className="group/item flex items-center justify-between gap-2 border-b border-border py-2 text-[13.5px] font-medium text-kd-ink transition-colors hover:text-kd-blue md:py-2.5 md:text-[15px]"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <i className={cn("h-1.5 w-1.5 flex-none rounded-full", toneClasses[d.tone].bg)} aria-hidden="true" />
                          <span className="leading-snug">{c.name}</span>
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 flex-none opacity-30 transition-all group-hover/item:translate-x-0.5 group-hover/item:opacity-100"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default SolutionsSection;
