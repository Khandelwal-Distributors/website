import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Briefcase, CalendarDays, Check, GraduationCap, Sparkles, Star } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NotFound from "@/pages/NotFound";
import ApplyForm from "@/components/jobs/ApplyForm";
import { FAMILY_TONE, JobCard, JobFacts, RecruiterCard } from "@/components/jobs/shared";
import { Eyebrow, kdButton, toneClasses } from "@/components/kd";
import { COMPANY_FACTS, JOBS, JOBS_PATH, PRESTIGE, jobBySlug, jobPath } from "@/data/jobs";
import { cn } from "@/lib/utils";
import { jsonLdString } from "@/lib/product-jsonld";
import { ABOUT_COMPANY, buildJobJsonLd, jobMeta } from "@/seo/jobs";

const Section = ({ title, items, icon: Icon = Check, tone = "text-kd-green" }: { title: string; items: string[]; icon?: typeof Check; tone?: string }) => (
  <section className="mt-8 md:mt-10">
    <h2 className="font-display text-xl font-bold text-kd-ink md:text-2xl">{title}</h2>
    <ul className="mt-3 space-y-2.5">
      {items.map((i) => (
        <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-kd-body md:text-base">
          <Icon className={cn("mt-1 h-4 w-4 flex-none", tone)} aria-hidden="true" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  </section>
);

const posted = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export default function JobDetail() {
  const { slug = "" } = useParams();
  const job = jobBySlug(slug);
  if (!job) return <NotFound />;

  const meta = jobMeta(job);
  const url = `https://www.khandelwaldistributors.com${jobPath(job.slug)}`;
  const tone = FAMILY_TONE[job.family];
  const others = JOBS.filter((j) => j.slug !== job.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <script type="application/ld+json">{jsonLdString(buildJobJsonLd(job))}</script>
      </Helmet>
      <Header />

      <main>
        <section className="kd-grid-bg text-kd-on-navy">
          <div className="container mx-auto px-4 pb-8 pt-6 md:pb-12 md:pt-10">
            <nav aria-label="Breadcrumb" className="text-sm text-kd-on-navy-muted">
              <Link to="/" className="hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <Link to={JOBS_PATH} className="hover:text-white">Jobs</Link>
              <span className="mx-2">/</span>
              <span className="text-white">{job.title}</span>
            </nav>
            <Eyebrow onDark tone={tone} className="mt-6">
              {job.family} · Full time
            </Eyebrow>
            <h1 className="kd-display text-[clamp(2rem,5vw,3.75rem)] text-white">{job.title}</h1>
            <p className="mt-2 text-[15px] text-kd-on-navy-muted md:text-base">Khandelwal Distributors · {job.workArea}</p>
            <div className="mt-5 inline-block rounded-[12px] bg-white px-4 py-3">
              <JobFacts job={job} />
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="#apply" className={kdButton.primary}>
                Apply now <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link to={JOBS_PATH} className={kdButton.ghost}>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All openings
              </Link>
            </div>
          </div>
        </section>

        <div className="container mx-auto grid gap-8 px-4 py-8 md:py-14 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-14">
          <article>
            <p className="text-lg leading-relaxed text-kd-ink md:text-xl">{job.summary}</p>
            <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <CalendarDays className="h-4 w-4" aria-hidden="true" /> Posted {posted(job.datePosted)} · Apply by {posted(job.validThrough)}
            </p>

            <Section title="What you will do" items={job.responsibilities} icon={Briefcase} tone={toneClasses[tone].text} />
            <Section title="What we are looking for" items={job.requirements} />
            {job.niceToHave?.length ? <Section title="Good to have" items={job.niceToHave} icon={Star} tone="text-kd-orange" /> : null}

            <section className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-10">
              <div className="rounded-[14px] border border-border bg-kd-soft/60 p-4">
                <h2 className="flex items-center gap-2 font-display text-base font-bold text-kd-ink">
                  <Briefcase className="h-4 w-4 text-kd-blue" aria-hidden="true" /> Experience
                </h2>
                <p className="mt-1.5 text-[15px] text-kd-body">{job.experience.text}</p>
              </div>
              <div className="rounded-[14px] border border-border bg-kd-soft/60 p-4">
                <h2 className="flex items-center gap-2 font-display text-base font-bold text-kd-ink">
                  <GraduationCap className="h-4 w-4 text-kd-blue" aria-hidden="true" /> Education
                </h2>
                <p className="mt-1.5 text-[15px] text-kd-body">{job.education.text}</p>
              </div>
            </section>

            <section className="mt-8 md:mt-10">
              <h2 className="font-display text-xl font-bold text-kd-ink md:text-2xl">Key skills</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {job.skills.map((s) => (
                  <li key={s} className="rounded-[6px] bg-kd-chip px-2.5 py-1 font-mono text-[12.5px] text-kd-body">
                    {s}
                  </li>
                ))}
              </ul>
            </section>

            <Section title="What you get" items={job.whatYouGet} icon={Sparkles} tone="text-kd-orange" />

            {/* About the company */}
            <section className="mt-10 overflow-hidden rounded-[18px] bg-kd-navy text-kd-on-navy md:mt-12">
              <div className="p-5 md:p-8">
                <Eyebrow onDark>About Khandelwal Distributors</Eyebrow>
                <p className="text-[15px] leading-relaxed text-kd-on-navy md:text-base">{ABOUT_COMPANY}</p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {PRESTIGE.map((p) => (
                    <li key={p} className="flex gap-2 text-sm text-kd-on-navy-muted">
                      <Check className="mt-0.5 h-4 w-4 flex-none text-kd-sky" aria-hidden="true" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
              <dl className="grid grid-cols-2 gap-px border-t border-white/10 bg-white/10 lg:grid-cols-4">
                {COMPANY_FACTS.map((f) => (
                  <div key={f.label} className="bg-kd-navy px-4 py-3 md:px-6 md:py-4">
                    <dt className="sr-only">{f.label}</dt>
                    <dd className="font-display text-xl font-extrabold text-white md:text-2xl">{f.value}</dd>
                    <dd className="text-xs text-kd-on-navy-muted md:text-sm">{f.label}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </article>

          {/* Apply */}
          <aside id="apply" className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[18px] border border-border bg-card p-5 shadow-[var(--shadow-card)] md:p-6">
              <h2 className="font-display text-2xl font-bold text-kd-ink">Apply for this job</h2>
              <p className="mb-5 mt-1 text-sm text-kd-body">Takes about 2 minutes. Only your name and mobile number are required.</p>
              <ApplyForm job={job} />
            </div>
            <RecruiterCard className="mt-4" />
          </aside>
        </div>

        <section className="bg-kd-soft py-10 md:py-16">
          <div className="container mx-auto px-4">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <h2 className="kd-display text-[clamp(1.5rem,3.4vw,2.25rem)]">Other Openings</h2>
              <Link to={JOBS_PATH} className="inline-flex items-center gap-1.5 text-sm font-semibold text-kd-blue hover:underline">
                See all {JOBS.length} jobs <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-3 md:gap-6">
              {others.map((j) => (
                <JobCard key={j.slug} job={j} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
