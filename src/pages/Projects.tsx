import { useRef, useState, type KeyboardEvent } from "react";
import { Helmet } from "react-helmet-async";
import { useSearchParams } from "react-router-dom";
import { ArrowRight, Download, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OptimizedImage from "@/components/OptimizedImage";
import ProjectCard from "@/components/projects/ProjectCard";
import { BlueprintPanel, Eyebrow, SectionHeading, kdButton, toneClasses, type Tone } from "@/components/kd";
import { FEATURED, SECTORS, formatCapacity, type PortfolioProject, type Sector } from "@/data/projects";
import { useProjects } from "@/hooks/useVideos";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

import { SITE_URL, buildProjectsJsonLd, type DbProject } from "@/lib/projects-jsonld";
const RECENT_LIMIT = 12;

/* ── Tabs ─────────────────────────────────────────────────────────────────── */
interface TabDef {
  id: string;
  name: string;
  count: string;
  tone: Tone;
}

const TABS: TabDef[] = [
  { id: "featured", name: "Featured", count: "6", tone: "blue" },
  ...SECTORS.map((s) => ({ id: s.id, name: s.name, count: s.projects, tone: s.tone })),
];

const Kpi = ({ value, suffix, label, onDark }: { value: string; suffix: string; label: string; onDark?: boolean }) => (
  <div>
    <dt className="sr-only">{label}</dt>
    <dd className={cn("font-display text-3xl font-extrabold leading-none tracking-[-0.03em] md:text-4xl", onDark ? "text-white" : "text-kd-ink")}>
      {value}
      <span className="text-kd-red">{suffix}</span>
    </dd>
    <dd className={cn("mt-1 text-[13px] md:text-sm", onDark ? "text-kd-on-navy-muted" : "text-muted-foreground")}>{label}</dd>
  </div>
);

const SectorPanel = ({ sector }: { sector: Sector }) => (
  <>
    <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 md:mb-10">
      <div>
        <Eyebrow tone={sector.tone}>{sector.eyebrow}</Eyebrow>
        <h2 className="kd-display text-[clamp(1.75rem,4vw,2.875rem)]">{sector.title}</h2>
      </div>
      <dl className="flex gap-x-10">
        <Kpi value={sector.projects.replace("+", "")} suffix="+" label="Projects" />
        <Kpi value={sector.hp.replace("+", "")} suffix="+ HP" label="Capacity" />
      </dl>
    </div>

    {sector.groups.map((g) => (
      <div key={g.title} className="mb-6 md:mb-10">
        {sector.groups.length > 1 && (
          <div className="mb-3 flex items-baseline justify-between gap-4 border-b border-border pb-2 md:mb-5">
            <h3 className="font-display text-lg font-bold text-kd-ink md:text-xl">{g.title}</h3>
            {g.summary && <span className="font-mono text-xs text-muted-foreground md:text-sm">{g.summary}</span>}
          </div>
        )}
        <div className="grid gap-3 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {g.projects.map((p) => (
            <ProjectCard key={p.name} project={p} tone={sector.tone} />
          ))}
        </div>
      </div>
    ))}

    <div className="grid gap-4 lg:grid-cols-[1fr_minmax(0,380px)] lg:gap-6">
      <div className={cn("rounded-[14px] border border-border border-t-4 bg-card p-4 md:p-6", toneClasses[sector.tone].stripe)}>
        <h3 className="kd-mono mb-2 text-[11px] text-muted-foreground">{sector.moreTitle}</h3>
        <ul className="grid sm:grid-cols-2 sm:gap-x-8">
          {sector.more.map((m) => (
            <li key={m.name} className="flex items-baseline justify-between gap-3 border-b border-dashed border-border py-2 last:border-0">
              <span className="min-w-0 text-[15px] text-kd-ink">
                <b className="font-semibold">{m.name}</b>
                {m.city && <span className="text-muted-foreground"> · {m.city}</span>}
                {m.ongoing && <span className="ml-1.5 text-[11px] uppercase tracking-wider text-kd-orange">ongoing</span>}
              </span>
              <span className={cn("flex-none font-mono text-sm font-semibold", toneClasses[sector.tone].text)}>{formatCapacity(m)}</span>
            </li>
          ))}
        </ul>
      </div>
      {sector.system && (
        <BlueprintPanel className="flex flex-col justify-between gap-4 !p-5 md:!p-6">
          <Eyebrow onDark className="mb-0">
            System focus
          </Eyebrow>
          <p className="font-display text-xl font-bold leading-snug text-white md:text-2xl">{sector.system.title}</p>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-kd-sky">{sector.system.tags}</span>
        </BlueprintPanel>
      )}
    </div>
  </>
);

/**
 * Admin-panel project. Phones: tall photo card for a swipe row, with the details laid over the
 * photo. md+: wide photo on top with the full text below. The whole card opens the project link.
 */
const RecentCard = ({ project, className }: { project: DbProject; className?: string }) => {
  const meta = [project.project_type, project.location, project.completion_year].filter(Boolean).join(" · ");
  const Root = project.project_url ? "a" : "article";
  const linkProps = project.project_url
    ? { href: project.project_url, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Root
      {...linkProps}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl bg-kd-navy shadow-[var(--shadow-card)] md:rounded-[14px] md:border md:border-border md:bg-card",
        className,
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-kd-chip md:aspect-[16/10]">
        <OptimizedImage
          src={project.image_url || "/lovable-uploads/253ff299-0035-4525-90a9-5b15b36d4e69.png"}
          alt={project.title}
          className="h-full w-full object-cover"
        />
        {/* Phones: details over the photo */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-kd-navy via-kd-navy/30 to-transparent md:hidden" />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3 md:hidden">
          {project.capacity ? (
            <span className="rounded-full bg-white px-2.5 py-1 font-mono text-xs font-bold text-kd-blue shadow">{project.capacity}</span>
          ) : (
            <span />
          )}
          {project.completion_year && (
            <span className="rounded-full bg-kd-navy/60 px-2 py-1 font-mono text-[11px] text-white backdrop-blur">
              {project.completion_year}
            </span>
          )}
        </div>
        <div className="absolute inset-x-0 bottom-0 p-4 md:hidden">
          {project.project_type && (
            <span className="kd-mono block truncate text-[10px] text-kd-eyebrow-dark">{project.project_type}</span>
          )}
          <h3 className="mt-1 line-clamp-2 font-display text-lg font-bold leading-tight text-white">{project.title}</h3>
          <span className="mt-1.5 flex items-center justify-between gap-2 text-[13px] text-kd-on-navy">
            <span className="truncate">{project.location}</span>
            {project.project_url && <ArrowRight className="h-4 w-4 flex-none" aria-hidden="true" />}
          </span>
        </div>
      </div>

      {/* md+: details below the photo */}
      <div className="hidden min-w-0 flex-1 flex-col p-6 md:flex">
        <div className="flex items-baseline gap-x-2.5">
          {project.capacity && (
            <span className="flex-none whitespace-nowrap font-mono text-xl font-semibold text-kd-blue">{project.capacity}</span>
          )}
          {meta && <span className="kd-mono min-w-0 text-[11px] leading-snug tracking-[0.1em] text-muted-foreground">{meta}</span>}
        </div>
        <h3 className="mt-2 line-clamp-2 font-display text-xl font-bold leading-tight text-kd-ink">{project.title}</h3>
        {project.description && <p className="mt-3 line-clamp-3 text-[15px] text-kd-body">{project.description}</p>}
        {project.client && <p className="mt-2 text-sm text-muted-foreground">Client: {project.client}</p>}
        {project.project_url && (
          <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-kd-blue group-hover:underline">
            View details <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        )}
      </div>
    </Root>
  );
};

const Projects = () => {
  const { data: dbProjects } = useProjects();
  const [params, setParams] = useSearchParams();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [showAllRecent, setShowAllRecent] = useState(false);

  const active = TABS.find((t) => t.id === params.get("sector"))?.id ?? "featured";

  const select = (id: string) =>
    setParams(id === "featured" ? {} : { sector: id }, { replace: true, preventScrollReset: true });

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + TABS.length) % TABS.length;
    select(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  const recent = (dbProjects ?? []) as DbProject[];

  return (
    <>
      <Helmet>
        <title>HVAC Projects Portfolio: 500+ Installations in West UP | Khandelwal Distributors</title>
        <meta
          name="description"
          content="500+ HVAC projects and 40,000+ HP installed: hospitals, hotels, universities, industry and retail across Bareilly, Shahjahanpur, Moradabad and West UP. VRV, chillers, AHU and TFA."
        />
        <link rel="canonical" href={`${SITE_URL}/projects`} />
        <script type="application/ld+json">{JSON.stringify(buildProjectsJsonLd(recent))}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          {/* Hero */}
          <section className="kd-grid-bg text-kd-on-navy">
            <div className="container mx-auto px-4 pb-8 pt-8 md:pb-14 md:pt-16">
              <SectionHeading
                as="h1"
                onDark
                eyebrow="Project portfolio"
                title="Landmark Installations Across West UP"
                lead="VRV, chiller, AHU and fresh-air systems for hospitals, hotels, campuses, factories and showrooms, designed, installed and maintained by one team."
                className="!mb-6 md:!mb-10"
              />
              <dl className="grid grid-cols-2 gap-y-5 border-t border-white/15 pt-5 md:grid-cols-4 md:pt-7">
                <Kpi onDark value="500" suffix="+" label="Projects delivered" />
                <Kpi onDark value="40,000" suffix="+ HP" label="Installed capacity" />
                <Kpi onDark value="25" suffix="+" label="Years in HVAC" />
                <Kpi onDark value="4" suffix="" label="Sectors served" />
              </dl>
              <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
                <a href={`tel:${SITE.phone.tel}`} className={kdButton.primary}>
                  <Phone className="h-4 w-4" aria-hidden="true" /> Discuss your project
                </a>
                <a
                  href={whatsappLink("Hi, I'd like to discuss an HVAC project.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={kdButton.ghost}
                >
                  <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> WhatsApp
                </a>
              </div>
            </div>
          </section>

          {/* Sector tabs */}
          <section className="py-8 md:py-16">
            <div className="container mx-auto px-4">
              <div
                role="tablist"
                aria-label="Project sectors"
                className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:mb-10 md:flex-wrap md:px-0"
              >
                {TABS.map((t, i) => {
                  const selected = t.id === active;
                  return (
                    <button
                      key={t.id}
                      ref={(el) => (tabRefs.current[i] = el)}
                      type="button"
                      role="tab"
                      id={`tab-${t.id}`}
                      aria-selected={selected}
                      aria-controls={`panel-${t.id}`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => select(t.id)}
                      onKeyDown={(e) => onTabKey(e, i)}
                      className={cn(
                        "flex flex-none items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        selected
                          ? "border-kd-navy bg-kd-navy text-white"
                          : "border-border bg-card text-kd-ink hover:border-kd-ink/40",
                      )}
                    >
                      <i className={cn("h-2 w-2 rounded-full", toneClasses[t.tone].bg)} aria-hidden="true" />
                      {t.name}
                      <span className={cn("font-mono text-xs", selected ? "text-kd-on-navy-muted" : "text-muted-foreground")}>
                        {t.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Every panel is rendered so all projects are in the page for crawlers;
                  inactive panels are hidden with the `hidden` attribute. */}
              {SECTORS.map((sec) => (
                <div key={sec.id} id={`panel-${sec.id}`} role="tabpanel" aria-labelledby={`tab-${sec.id}`} hidden={active !== sec.id}>
                  <SectorPanel sector={sec} />
                </div>
              ))}
              <div id="panel-featured" role="tabpanel" aria-labelledby="tab-featured" hidden={active !== "featured"}>
                  <>
                    <div className="mb-6 md:mb-10">
                      <Eyebrow>Featured projects</Eyebrow>
                      <h2 className="kd-display text-[clamp(1.75rem,4vw,2.875rem)]">Our Largest Installations</h2>
                    </div>
                    <div className="grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
                      {FEATURED.map((p, i) => (
                        <ProjectCard key={p.name} project={p} eager={i < 3} />
                      ))}
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-border bg-border md:mt-10 lg:grid-cols-4">
                      {SECTORS.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => select(s.id)}
                          className="group bg-card p-3 text-left transition-colors hover:bg-kd-soft md:p-5"
                        >
                          <span className={cn("kd-mono block truncate text-[10px] md:text-[11px]", toneClasses[s.tone].text)}>{s.name}</span>
                          <span className="mt-1.5 flex flex-wrap items-baseline gap-x-3 md:mt-2">
                            <b className="font-display text-xl font-extrabold text-kd-ink md:text-2xl">{s.projects}</b>
                            <span className="text-xs text-muted-foreground md:text-sm">projects</span>
                            <span className="w-full font-mono text-xs font-semibold text-kd-ink md:ml-auto md:w-auto md:text-sm">{s.hp} HP</span>
                          </span>
                          <span className="mt-2 hidden items-center gap-1 text-sm font-semibold text-kd-blue md:flex">
                            See projects <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                          </span>
                        </button>
                      ))}
                    </div>
                  </>
              </div>
            </div>
          </section>

          {/* Projects added through the admin panel */}
          {recent.length > 0 && (
            <section className="bg-kd-soft py-10 md:py-20">
              <div className="container mx-auto px-4">
                <SectionHeading
                  eyebrow="From the project team"
                  title="Recent Installations"
                  aside={<span className="kd-mono text-[11px] text-muted-foreground md:hidden">Swipe · {recent.length} projects →</span>}
                />
                {/* Phones: one swipe row with every project. md+: grid, first RECENT_LIMIT until "Show all". */}
                <ul className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
                  {recent.map((p, i) => (
                    <li
                      key={p.id}
                      className={cn("w-[74%] flex-none snap-start sm:w-[45%] md:w-auto", !showAllRecent && i >= RECENT_LIMIT && "md:hidden")}
                    >
                      <RecentCard project={p} className="h-full" />
                    </li>
                  ))}
                </ul>
                {!showAllRecent && recent.length > RECENT_LIMIT && (
                  <div className="mt-10 hidden text-center md:block">
                    <button type="button" onClick={() => setShowAllRecent(true)} className={kdButton.dark}>
                      Show all {recent.length} installations
                    </button>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Call to action */}
          <section className="py-10 md:py-20">
            <div className="container mx-auto px-4">
              <BlueprintPanel className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
                <div>
                  <Eyebrow onDark>Planning a project?</Eyebrow>
                  <h2 className="kd-display text-[clamp(1.625rem,3.4vw,2.5rem)] text-white">
                    Free site survey and heat-load calculation
                  </h2>
                  <p className="mt-3 max-w-xl text-kd-on-navy-muted">
                    Our engineers visit, measure and propose the right system, with a clear cost estimate before any work starts.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
                  <a href={`tel:${SITE.phoneAlt.tel}`} className={kdButton.primary}>
                    <Phone className="h-4 w-4" aria-hidden="true" /> Book a free site visit
                  </a>
                  <a href={SITE.brochureUrl} target="_blank" rel="noopener noreferrer" className={kdButton.ghost}>
                    <Download className="h-4 w-4" aria-hidden="true" /> Download brochure
                  </a>
                </div>
              </BlueprintPanel>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Projects;
