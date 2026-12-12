import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SectionHeading, kdButton, toneClasses } from "@/components/kd";
import { cn } from "@/lib/utils";
import ProjectCard from "@/components/projects/ProjectCard";
import { FEATURED, SECTORS } from "@/data/projects";

const ProjectsSection = () => (
  <section className="py-10 md:py-24" id="projects">
    <div className="container mx-auto px-4">
      <SectionHeading
        eyebrow="Project portfolio"
        title="Landmark Installations"
        aside={
          <dl className="flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <dt className="sr-only">Projects</dt>
              <dd className="font-display text-3xl font-extrabold tracking-[-0.03em] text-kd-ink sm:text-4xl">
                500<span className="text-kd-red">+</span>
              </dd>
              <dd className="text-sm text-muted-foreground">Projects</dd>
            </div>
            <div>
              <dt className="sr-only">Installed capacity</dt>
              <dd className="font-display text-3xl font-extrabold tracking-[-0.03em] text-kd-ink sm:text-4xl">
                40,000<span className="text-kd-red">+ HP</span>
              </dd>
              <dd className="text-sm text-muted-foreground">Installed capacity</dd>
            </div>
          </dl>
        }
      />

      {/* Phones: compact row cards (photo left). md+: tall photo cards. */}
      <div className="grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {FEATURED.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-border bg-border md:mt-10 lg:grid-cols-4">
        {SECTORS.map((s) => (
          <Link key={s.id} to={`/projects?sector=${s.id}`} className="group bg-card p-3 transition-colors hover:bg-kd-soft md:p-5">
            <span className={cn("kd-mono block truncate text-[10px] md:text-[11px]", toneClasses[s.tone].text)}>{s.name}</span>
            <span className="mt-1.5 flex flex-wrap items-baseline gap-x-3 md:mt-2">
              <b className="font-display text-xl font-extrabold text-kd-ink md:text-2xl">{s.projects}</b>
              <span className="text-xs text-muted-foreground md:text-sm">projects</span>
              <span className="w-full font-mono text-xs font-semibold text-kd-ink md:ml-auto md:w-auto md:text-sm">{s.hp} HP</span>
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-6 text-center md:mt-10">
        <Link to="/projects" className={kdButton.dark}>
          View all 500+ projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  </section>
);

export default ProjectsSection;
