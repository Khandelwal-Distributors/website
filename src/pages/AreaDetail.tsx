import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { BlueprintPanel, DISCIPLINES, SectionHeading, kdButton } from "@/components/kd";
import NotFound from "./NotFound";
import { AREAS, areaFaqs, areaNearby, areaPath, areaProjects, type AreaProject } from "@/data/areas";
import { formatCapacity } from "@/data/projects";
import { buildAreaJsonLd } from "@/seo/areas";
import { abs, jsonLdString } from "@/lib/product-jsonld";
import { SITE, whatsappLink } from "@/lib/site";

/** Projects as a ledger: the bar length is the installed capacity. */
const ProjectLedger = ({ projects, showCity }: { projects: AreaProject[]; showCity?: boolean }) => {
  const max = Math.max(...projects.map((p) => p.hp));
  return (
    <ul className="border-t-2 border-kd-ink">
      {projects.map((p) => (
        <li key={p.name} className="grid grid-cols-[88px_1fr] items-center gap-x-4 gap-y-3 border-b border-kd-ink/15 py-5 md:grid-cols-[150px_1fr_220px] md:gap-x-8">
          {p.image ? (
            <img src={p.image} alt={p.name} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
          ) : (
            <span className="aspect-[4/3] w-full rounded-lg bg-kd-soft" aria-hidden="true" />
          )}
          <div className="min-w-0">
            <h3 className="font-display text-lg font-extrabold leading-tight text-kd-ink md:text-xl">{p.name}</h3>
            {showCity && p.city && <p className="mt-0.5 text-[14px] font-semibold text-kd-blue">{p.city}</p>}
            {p.blurb && <p className="mt-1 text-[15px] text-kd-body">{p.blurb}</p>}
            {p.tags && <p className="mt-1 text-[14px] text-kd-ink/65">{p.tags.join(", ")}</p>}
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className="font-display text-xl font-extrabold tabular-nums text-kd-ink md:text-2xl">{formatCapacity(p)}</p>
            <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-kd-ink/10" aria-hidden="true">
              <span className="block h-full rounded-full bg-kd-orange" style={{ width: `${(p.hp / max) * 100}%` }} />
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
};

const AreaDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const area = AREAS.find((a) => a.slug === slug);
  if (!area) return <NotFound />;

  const projects = areaProjects(area);
  const nearby = areaNearby(area);
  const photo = [...projects, ...nearby].find((p) => p.image);
  const total = projects.reduce((n, p) => n + p.hp, 0);
  const url = abs(areaPath(area));

  return (
    <>
      <Helmet>
        <title>{area.title}</title>
        <meta name="description" content={area.description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={area.title} />
        <meta property="og:description" content={area.description} />
        <meta property="og:url" content={url} />
        <script type="application/ld+json">{jsonLdString(buildAreaJsonLd(area))}</script>
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <section className="border-b border-kd-ink/10 bg-kd-soft">
            <div className="container mx-auto grid gap-8 px-4 pb-10 pt-8 md:pb-16 md:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-14">
              <div>
                <nav aria-label="Breadcrumb" className="kd-mono mb-6 text-[11px] text-kd-ink/55">
                  <Link to="/" className="hover:text-kd-ink">Home</Link>
                  <span className="mx-2">/</span>
                  <Link to="/areas" className="hover:text-kd-ink">Areas</Link>
                  <span className="mx-2">/</span>
                  <span className="text-kd-blue">{area.name}</span>
                </nav>
                <h1 className="kd-display text-[clamp(2.3rem,5.6vw,4.5rem)] text-kd-ink">
                  ACs and HVAC projects in <span className="text-kd-red">{area.name}.</span>
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-kd-body md:text-lg">{area.lead}</p>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-kd-body">{area.base}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={`tel:${SITE.phone.tel}`} className={kdButton.primary}>
                    <Phone className="h-4 w-4" aria-hidden="true" /> {SITE.phone.display}
                  </a>
                  <a href={whatsappLink(`Hi, I need an AC / HVAC quote for a site in ${area.name}.`)} target="_blank" rel="noopener noreferrer" className={kdButton.outline}>
                    <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> WhatsApp us
                  </a>
                </div>
              </div>
              {photo?.image && (
                <figure>
                  <img src={photo.image} alt={`${photo.name}, ${photo.city}`} className="aspect-[4/3] w-full rounded-[18px] object-cover" />
                  <figcaption className="mt-2 text-[14px] text-kd-body">
                    {photo.name}, {photo.city}: {formatCapacity(photo)}
                  </figcaption>
                </figure>
              )}
            </div>
          </section>

          {projects.length > 0 && (
            <section className="py-12 md:py-24">
              <div className="container mx-auto px-4">
                <SectionHeading
                  title={`Our work in ${area.name}`}
                  lead={projects.length > 1 ? `${projects.length} projects from our portfolio, ${total.toLocaleString("en-IN")} HP in all.` : undefined}
                />
                <ProjectLedger projects={projects} />
              </div>
            </section>
          )}

          {nearby.length > 0 && (
            <section className={projects.length ? "pb-12 md:pb-24" : "py-12 md:py-24"}>
              <div className="container mx-auto px-4">
                <SectionHeading title={`Projects near ${area.name}`} />
                <ProjectLedger projects={nearby} showCity />
              </div>
            </section>
          )}

          <section className="bg-kd-soft py-12 md:py-24">
            <div className="container mx-auto px-4">
              <SectionHeading title={`What we install in ${area.name}`} />
              <ul className="grid gap-x-12 md:grid-cols-2">
                {area.systems.map((s) => (
                  <li key={s.name} className="border-t border-kd-ink/20 py-6">
                    <h3 className="font-display text-xl font-extrabold text-kd-ink">
                      <Link to={s.path} className="group inline-flex items-center gap-2 hover:text-kd-blue">
                        {s.name} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </h3>
                    <p className="mt-2 max-w-lg text-[16px] leading-relaxed text-kd-body">{s.text}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-10 border-t-2 border-kd-ink pt-8">
                <h3 className="font-display text-2xl font-extrabold text-kd-ink">Also supplied to {area.name}</h3>
                <dl className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
                  {DISCIPLINES.map((d) => (
                    <div key={d.id}>
                      <dt className="font-semibold text-kd-ink">{d.name}</dt>
                      {d.categories
                        .filter((c) => !area.systems.some((x) => x.path === c.path))
                        .map((c) => (
                          <dd key={c.path} className="mt-1.5">
                            <Link to={c.path} className="text-[15px] text-kd-body underline-offset-4 hover:text-kd-blue hover:underline">{c.name}</Link>
                          </dd>
                        ))}
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>

          <section className="py-12 md:py-24">
            <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
              <div>
                <h2 className="kd-display text-[clamp(1.875rem,4vw,2.875rem)]">Common questions</h2>
                <dl className="mt-6">
                  {areaFaqs(area).map((f) => (
                    <div key={f.q} className="border-t border-kd-ink/15 py-5">
                      <dt className="font-display text-lg font-bold text-kd-ink">{f.q}</dt>
                      <dd className="mt-1.5 text-[16px] leading-relaxed text-kd-body">{f.a}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <BlueprintPanel className="self-start">
                <h2 className="kd-display text-[clamp(1.6rem,3vw,2.25rem)] text-white">Other cities we serve</h2>
                <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
                  {AREAS.filter((a) => a.slug !== area.slug).map((a) => (
                    <li key={a.slug}>
                      <Link to={areaPath(a)} className="text-kd-on-navy-muted underline-offset-4 hover:text-white hover:underline">{a.name}</Link>
                    </li>
                  ))}
                  <li>
                    <Link to="/projects" className="text-kd-on-navy-muted underline-offset-4 hover:text-white hover:underline">All projects</Link>
                  </li>
                </ul>
              </BlueprintPanel>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AreaDetail;
