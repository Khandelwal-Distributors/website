import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, Clock, IndianRupee, MapPin, Phone, Users } from "lucide-react";
import { toneClasses, type Tone } from "@/components/kd";
import { RECRUITER, experienceShort, jobPath, salaryText, type Job, type JobFamily } from "@/data/jobs";
import { cn } from "@/lib/utils";

export const FAMILY_TONE: Record<JobFamily, Tone> = { Technical: "sky", Projects: "blue", Office: "green", Sales: "orange" };

export const JobFacts = ({ job, className }: { job: Job; className?: string }) => (
  <ul className={cn("flex flex-wrap gap-x-5 gap-y-2 text-sm text-kd-body", className)}>
    <li className="flex items-center gap-1.5">
      <IndianRupee className="h-4 w-4 text-kd-green" aria-hidden="true" />
      <span className="font-semibold text-kd-ink">{salaryText(job)}</span>
    </li>
    <li className="flex items-center gap-1.5">
      <MapPin className="h-4 w-4 text-kd-blue" aria-hidden="true" />
      {job.cities.join(" & ")}
    </li>
    <li className="flex items-center gap-1.5">
      <Clock className="h-4 w-4 text-kd-orange" aria-hidden="true" />
      {job.experience.minYears === 0 ? `Freshers welcome · ${experienceShort(job)}` : experienceShort(job)}
    </li>
    <li className="flex items-center gap-1.5">
      <Users className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
      {job.openings} {job.openings === 1 ? "opening" : "openings"}
    </li>
  </ul>
);

export const JobCard = ({ job }: { job: Job }) => {
  const tone = FAMILY_TONE[job.family];
  return (
    <article className={cn("group relative flex flex-col rounded-[18px] border border-border border-t-4 bg-card p-5 shadow-[var(--shadow-card)] transition-shadow hover:shadow-lg md:p-6", toneClasses[tone].stripe)}>
      <span className={cn("kd-mono flex items-center gap-1.5 text-[10px] md:text-[11px]", toneClasses[tone].text)}>
        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" /> {job.family} · Full time
      </span>
      <h3 className="mt-2 font-display text-xl font-bold leading-tight text-kd-ink md:text-[22px]">
        <Link to={jobPath(job.slug)} className="after:absolute after:inset-0 focus-visible:outline-none">
          {job.title}
        </Link>
      </h3>
      <JobFacts job={job} className="mt-3" />
      <p className="mt-3 line-clamp-3 flex-1 text-[15px] text-kd-body">{job.summary}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-kd-blue">
        View details &amp; apply <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </article>
  );
};

export const RecruiterCard = ({ className }: { className?: string }) => (
  <div className={cn("flex items-center gap-4 rounded-[14px] border border-border bg-card p-4", className)}>
    <span className="grid h-12 w-12 flex-none place-items-center rounded-full bg-kd-navy font-display text-base font-bold text-white" aria-hidden="true">
      IK
    </span>
    <span className="min-w-0 flex-1">
      <span className="kd-mono block text-[10px] text-muted-foreground">Recruiter</span>
      <b className="block font-display text-base font-bold text-kd-ink">{RECRUITER.name}</b>
      <a href={`tel:${RECRUITER.phone.tel}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-kd-blue hover:underline">
        <Phone className="h-3.5 w-3.5" aria-hidden="true" /> {RECRUITER.phone.display}
      </a>
    </span>
  </div>
);
