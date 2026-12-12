import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowRight, Award, Building2, GraduationCap, Handshake, MapPin, Phone, ShieldCheck, TrendingUp } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/projects/ProjectCard";
import ApplyForm from "@/components/jobs/ApplyForm";
import { FAMILY_TONE, JobCard, RecruiterCard } from "@/components/jobs/shared";
import { Eyebrow, SectionHeading, kdButton, toneClasses } from "@/components/kd";
import { CLIENTS, COMPANY_FACTS, JOBS, JOBS_PATH, PRESTIGE, RECRUITER, type JobFamily } from "@/data/jobs";
import { FEATURED } from "@/data/projects";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { jsonLdString } from "@/lib/product-jsonld";
import { JOBS_META, buildJobsIndexJsonLd } from "@/seo/jobs";

const URL = `https://www.khandelwaldistributors.com${JOBS_PATH}`;
const FAMILIES: ("All" | JobFamily)[] = ["All", "Technical", "Projects", "Sales", "Office"];

const WHY = [
  { icon: Building2, title: "Landmark projects", text: "Hospitals, five-star resorts, factories, colleges and government buildings: work you can point to for the rest of your career." },
  { icon: GraduationCap, title: "Learn on Daikin systems", text: "As an authorised Daikin Solution Plaza we install and service the latest inverter, VRV and chiller technology, and we train you on it." },
  { icon: TrendingUp, title: "Grow from within", text: "A clear path from technician to senior technician, supervisor and project lead, and from sales executive to key accounts." },
  { icon: ShieldCheck, title: "A name people trust", text: "25+ years in Bareilly, rated 4.8★ on Google, listed on GeM and trusted by the Indian Army, IFFCO and Marriott." },
];

const PROCESS = [
  { title: "Apply in 2 minutes", text: "Name and mobile number are enough. Attach a resume if you have one." },
  { title: "Phone screening", text: "Our recruiter calls shortlisted applicants to talk about the role and your experience." },
  { title: "Interview", text: "Meet the team at our Bareilly office. Technical roles include a short practical test." },
  { title: "Offer & joining", text: "A clear offer with salary and incentives in writing, then induction and training." },
];

export default function Jobs() {
  const [family, setFamily] = useState<(typeof FAMILIES)[number]>("All");
  const shown = family === "All" ? JOBS : JOBS.filter((j) => j.family === family);
  const totalOpenings = JOBS.reduce((n, j) => n + j.openings, 0);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{JOBS_META.title}</title>
        <meta name="description" content={JOBS_META.description} />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content={JOBS_META.title} />
        <meta property="og:description" content={JOBS_META.description} />
        <meta property="og:url" content={URL} />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content={JOBS_META.title} />
        <meta name="twitter:description" content={JOBS_META.description} />
        <script type="application/ld+json">{jsonLdString(buildJobsIndexJsonLd())}</script>
      </Helmet>
      <Header />

      <main>
        {/* Hero */}
        <section className="kd-grid-bg text-kd-on-navy">
          <div className="container mx-auto px-4 pb-10 pt-10 md:pb-16 md:pt-20">
            <Eyebrow onDark>Careers · Bareilly &amp; Shahjahanpur</Eyebrow>
            <h1 className="kd-display max-w-4xl text-[clamp(2.25rem,5.6vw,4.25rem)] text-white">Build the Climate of West UP's Landmark Buildings</h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-kd-on-navy-muted md:mt-5 md:text-[19px]">
              Join a 25-year-old HVAC contractor and authorised Daikin Solution Plaza. {totalOpenings} openings across technical, project, sales and
              office roles, with fair pay, real training and room to grow.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
              <a href="#openings" className={kdButton.primary}>
                See {JOBS.length} open positions <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href={`tel:${RECRUITER.phone.tel}`} className={kdButton.ghost}>
                <Phone className="h-4 w-4" aria-hidden="true" /> Call {RECRUITER.name.split(" ")[0]}: {RECRUITER.phone.display}
              </a>
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-white/10 bg-white/10 md:mt-12 lg:grid-cols-4">
              {COMPANY_FACTS.map((f) => (
                <div key={f.label} className="bg-kd-navy/90 px-4 py-4 md:px-5 md:py-5">
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="font-display text-2xl font-extrabold tracking-[-0.03em] text-white md:text-3xl">{f.value}</dd>
                  <dd className="text-[13px] text-kd-on-navy-muted md:text-sm">{f.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Openings */}
        <section className="py-10 md:py-20" id="openings">
          <div className="container mx-auto px-4">
            <SectionHeading eyebrow="We're hiring" title="Open Positions" aside={<p className="hidden text-kd-body md:block">All roles are full time, Monday to Saturday. Salaries are monthly, in rupees.</p>} />
            <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:mb-8 md:px-0" role="group" aria-label="Filter by team">
              {FAMILIES.map((f) => {
                const count = f === "All" ? JOBS.length : JOBS.filter((j) => j.family === f).length;
                const selected = family === f;
                return (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setFamily(f)}
                    className={cn(
                      "flex flex-none items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                      selected ? "border-kd-navy bg-kd-navy text-white" : "border-border bg-card text-kd-ink hover:border-kd-ink/40",
                    )}
                  >
                    {f !== "All" && <i className={cn("h-2 w-2 rounded-full", toneClasses[FAMILY_TONE[f]].bg)} aria-hidden="true" />}
                    {f}
                    <span className={cn("font-mono text-xs", selected ? "text-kd-on-navy-muted" : "text-muted-foreground")}>{count}</span>
                  </button>
                );
              })}
            </div>
            <div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
              {shown.map((j) => (
                <JobCard key={j.slug} job={j} />
              ))}
            </div>
          </div>
        </section>

        {/* Why work with us */}
        <section className="bg-kd-soft py-10 md:py-20">
          <div className="container mx-auto px-4">
            <SectionHeading eyebrow="Why Khandelwal Distributors" title="A Career, Not Just a Job" />
            <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
              {WHY.map((w) => (
                <div key={w.title} className="rounded-[16px] border border-border bg-card p-5 md:p-6">
                  <w.icon className="h-7 w-7 text-kd-blue" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-lg font-bold text-kd-ink">{w.title}</h3>
                  <p className="mt-1.5 text-[15px] text-kd-body">{w.text}</p>
                </div>
              ))}
            </div>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2 md:mt-10 lg:grid-cols-4">
              {PRESTIGE.map((p) => (
                <li key={p} className="flex items-start gap-2 text-[15px] text-kd-ink">
                  <Award className="mt-0.5 h-4 w-4 flex-none text-kd-orange" aria-hidden="true" /> {p}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Work you'll be part of */}
        <section className="py-10 md:py-20">
          <div className="container mx-auto px-4">
            <SectionHeading
              eyebrow="Work you'll be part of"
              title="Projects Our Team Has Delivered"
              aside={<p className="hidden text-kd-body md:block">Over 1,000 projects and 40,000+ HP installed across West UP and Uttarakhand.</p>}
            />
            <div className="grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
              {FEATURED.slice(0, 3).map((p) => (
                <ProjectCard key={p.name} project={p} />
              ))}
            </div>
            <div className="mt-6 md:mt-10">
              <span className="kd-mono text-[11px] text-muted-foreground">Clients include</span>
              <ul className="mt-2 flex flex-wrap gap-2">
                {CLIENTS.map((c) => (
                  <li key={c} className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-kd-ink">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Hiring process + general application */}
        <section className="bg-kd-soft py-10 md:py-20" id="apply">
          <div className="container mx-auto grid gap-8 px-4 lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-16">
            <div>
              <SectionHeading eyebrow="How we hire" title="Four Simple Steps" className="md:mb-8" />
              <ol className="space-y-5">
                {PROCESS.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-kd-navy font-display font-bold text-white">{i + 1}</span>
                    <span>
                      <b className="block font-display text-lg font-bold text-kd-ink">{s.title}</b>
                      <span className="text-[15px] text-kd-body">{s.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <RecruiterCard className="mt-8 max-w-md" />
              <p className="mt-4 flex items-start gap-2 text-sm text-kd-body">
                <MapPin className="mt-0.5 h-4 w-4 flex-none text-kd-blue" aria-hidden="true" />
                {SITE.offices[0].address}, {SITE.offices[0].postal}
              </p>
            </div>
            <div className="rounded-[18px] border border-border bg-card p-5 shadow-[var(--shadow-card)] md:p-7">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-kd-ink">
                <Handshake className="h-6 w-6 text-kd-orange" aria-hidden="true" /> Apply now
              </h2>
              <p className="mb-5 mt-1 text-[15px] text-kd-body">Pick a role, add your name and number, and we'll call you.</p>
              <ApplyForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
