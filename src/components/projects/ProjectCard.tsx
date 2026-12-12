import { cn } from "@/lib/utils";
import { toneClasses, type Tone } from "@/components/kd";
import { formatCapacity, type PortfolioProject } from "@/data/projects";

interface ProjectCardProps {
  project: PortfolioProject;
  tone?: Tone;
  /** Load the photo eagerly (first cards above the fold). */
  eager?: boolean;
}

/**
 * Brochure project card. With a photo: photo-left row on phones, tall card on md+.
 * Without one: a stripe card coloured by sector.
 */
const ProjectCard = ({ project: p, tone = "red", eager }: ProjectCardProps) => {
  const capacity = (
    <span className={cn("font-mono text-sm font-semibold md:text-2xl", toneClasses[tone].text)}>
      {formatCapacity(p)}
      {p.ongoing && <span className="ml-2 align-middle text-[10px] uppercase tracking-wider text-muted-foreground">ongoing</span>}
    </span>
  );
  const body = (
    <>
      {capacity}
      <h3 className="mt-0.5 font-display text-[15px] font-bold leading-tight text-kd-ink md:mt-2 md:text-xl">{p.name}</h3>
      <span className="kd-mono mt-1 text-[9.5px] tracking-[0.1em] text-muted-foreground md:mt-2 md:text-[11px] md:tracking-[0.14em]">
        {p.meta}
      </span>
      <p className={cn("mt-2 text-[13.5px] leading-snug text-kd-body md:mb-5 md:mt-3 md:text-[15px]", p.image && "hidden md:block")}>
        {p.blurb}
      </p>
      <div className="mt-2 flex flex-wrap gap-1 md:mt-auto md:gap-1.5">
        {p.tags.map((t) => (
          <span
            key={t}
            className="rounded bg-kd-chip px-1.5 py-0.5 font-mono text-[10.5px] text-kd-body md:rounded-[5px] md:px-2.5 md:py-1 md:text-xs"
          >
            {t}
          </span>
        ))}
      </div>
    </>
  );

  if (!p.image) {
    return (
      <article
        className={cn(
          "flex flex-col rounded-xl border border-border border-t-4 bg-card p-4 shadow-[var(--shadow-card)] md:rounded-[14px] md:p-6",
          toneClasses[tone].stripe,
        )}
      >
        {body}
      </article>
    );
  }

  return (
    <article className="flex overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)] md:flex-col md:rounded-[14px]">
      <div className="w-28 flex-none overflow-hidden bg-kd-chip sm:w-40 md:aspect-[16/10] md:w-auto">
        <img
          src={p.image}
          alt={p.name}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4 md:p-6">{body}</div>
    </article>
  );
};

export default ProjectCard;
