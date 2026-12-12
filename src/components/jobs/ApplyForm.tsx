import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, FileText, Loader2, Phone, Upload, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { JOBS, RECRUITER, type Job } from "@/data/jobs";
import { kdButton } from "@/components/kd";
import { cn } from "@/lib/utils";
import type { ParsedResume } from "@/lib/resume-parser";
import type { Json } from "@/integrations/supabase/types";

const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPT = ".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp";
const OK_TYPES = /^(application\/pdf|application\/msword|application\/vnd\.openxmlformats-officedocument\.wordprocessingml\.document|image\/(jpeg|png|webp))$/;

const field =
  "w-full rounded-[10px] border border-border bg-white px-3.5 py-2.5 text-[15px] text-kd-ink placeholder:text-muted-foreground focus:border-kd-blue focus:outline-none focus:ring-2 focus:ring-kd-blue/20";
const label = "mb-1.5 block text-sm font-semibold text-kd-ink";

const normalise = (raw: string) => {
  const digits = raw.replace(/\D/g, "").replace(/^0+/, "");
  const ten = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(ten) ? `+91${ten}` : null;
};

const METHOD_LABEL: Record<ParsedResume["method"], string> = {
  "pdf-text": "Read from PDF",
  "pdf-ocr": "Scanned PDF, read with OCR",
  docx: "Read from Word file",
  "image-ocr": "Photo, read with OCR",
  unsupported: "Attached (old .doc files can't be read automatically)",
};

export default function ApplyForm({ job }: { job?: Job }) {
  const [slug, setSlug] = useState(job?.slug ?? "");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [experience, setExperience] = useState("");
  const [message, setMessage] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [parsed, setParsed] = useState<ParsedResume | null>(null);
  const [parsing, setParsing] = useState<{ stage: string; fraction?: number } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);

  const onFile = async (f: File | undefined) => {
    setParsed(null);
    setErrors((e) => ({ ...e, resume: "" }));
    if (!f) return setFile(null);
    if (f.size > MAX_BYTES) return setErrors((e) => ({ ...e, resume: "Please attach a file under 5 MB." }));
    if (!OK_TYPES.test(f.type) && !/\.(pdf|docx?|jpe?g|png|webp)$/i.test(f.name))
      return setErrors((e) => ({ ...e, resume: "Please attach a PDF, Word file or photo (JPG/PNG)." }));
    setFile(f);
    setParsing({ stage: "Reading resume" });
    try {
      const { parseResume } = await import("@/lib/resume-parser");
      const result = await parseResume(f, (stage, fraction) => setParsing({ stage, fraction }));
      setParsed(result);
      // Fill only what the applicant has not typed yet.
      if (!name && result.name) setName(result.name);
      if (!phone && result.phones[0]) setPhone(result.phones[0].slice(3));
      if (!email && result.email) setEmail(result.email);
      if (!city && result.city) setCity(result.city);
      if (!experience && result.experienceYears !== undefined) setExperience(String(result.experienceYears));
    } catch (err) {
      console.error("Resume parsing failed", err);
      setParsed({ method: "unsupported", phones: [], education: [], skills: [], excerpt: "", chars: 0 });
    } finally {
      setParsing(null);
    }
  };

  const clearFile = () => {
    setFile(null);
    setParsed(null);
    if (fileInput.current) fileInput.current.value = "";
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return setDone(true); // bots fill hidden fields
    const errs: Record<string, string> = {};
    const target = JOBS.find((j) => j.slug === slug);
    if (!target) errs.job = "Choose the job you are applying for.";
    if (name.trim().length < 2) errs.name = "Please enter your full name.";
    const tel = normalise(phone);
    if (!tel) errs.phone = "Please enter a valid 10-digit mobile number.";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "This email doesn't look right.";
    const exp = experience === "" ? null : Number(experience);
    if (exp !== null && (Number.isNaN(exp) || exp < 0 || exp > 60)) errs.experience = "Enter years of experience, e.g. 2.";
    setErrors(errs);
    if (Object.keys(errs).length || !target || !tel) return;

    setSubmitting(true);
    try {
      let resume_path: string | null = null;
      if (file) {
        const safe = file.name.replace(/[^A-Za-z0-9._-]+/g, "-").slice(-120) || "resume";
        resume_path = `${crypto.randomUUID()}/${safe}`;
        const { error } = await supabase.storage.from("resumes").upload(resume_path, file, { contentType: file.type || undefined, upsert: false });
        if (error) throw error;
      }
      const { error } = await supabase.from("job_applications").insert({
        job_slug: target.slug,
        job_title: target.title,
        name: name.trim().slice(0, 100),
        phone: tel,
        email: email.trim() || null,
        city: city.trim() || null,
        experience_years: exp,
        message: message.trim().slice(0, 2000) || null,
        resume_path,
        resume_name: file?.name.slice(0, 200) ?? null,
        resume_parsed: (parsed as unknown as Json) ?? null,
        source: (new URLSearchParams(window.location.search).get("utm_source") || document.referrer || "direct").slice(0, 200),
      });
      if (error) throw error;
      setDone(true);
    } catch (err) {
      console.error("Application failed", err);
      setErrors({ form: `Sorry, we couldn't send your application. Please try again, or call ${RECRUITER.name} on ${RECRUITER.phone.display}.` });
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    const title = JOBS.find((j) => j.slug === slug)?.title;
    return (
      <div className="rounded-[18px] border border-kd-green/30 bg-kd-green/5 p-6 text-center md:p-8" role="status">
        <CheckCircle2 className="mx-auto h-10 w-10 text-kd-green" aria-hidden="true" />
        <h3 className="mt-3 font-display text-xl font-bold text-kd-ink">Application received</h3>
        <p className="mt-2 text-kd-body">
          Thank you{name ? `, ${name.split(" ")[0]}` : ""}. We have your application{title ? ` for ${title}` : ""} and will call you on the number you gave.
        </p>
        <a href={`tel:${RECRUITER.phone.tel}`} className={cn(kdButton.outline, "mt-5")}>
          <Phone className="h-4 w-4" aria-hidden="true" /> Questions? Call {RECRUITER.name}
        </a>
      </div>
    );
  }

  const err = (k: string) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1 text-sm text-kd-red">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={submit} noValidate className="space-y-4" aria-label="Job application">
      {!job && (
        <div>
          <label htmlFor="apply-job" className={label}>
            Job <span className="text-kd-red">*</span>
          </label>
          <select id="apply-job" value={slug} onChange={(e) => setSlug(e.target.value)} className={field} aria-invalid={!!errors.job}>
            <option value="">Choose a position</option>
            {JOBS.map((j) => (
              <option key={j.slug} value={j.slug}>
                {j.title}
              </option>
            ))}
          </select>
          {err("job")}
        </div>
      )}

      {/* Resume first: attaching it fills in the rest */}
      <div>
        <span className={label}>
          Resume <span className="font-normal text-muted-foreground">(optional: PDF, Word or photo, up to 5 MB)</span>
        </span>
        {!file ? (
          <label
            htmlFor="apply-resume"
            className="flex cursor-pointer items-center gap-3 rounded-[12px] border-2 border-dashed border-border bg-kd-soft/60 px-4 py-4 transition-colors hover:border-kd-blue/50"
          >
            <Upload className="h-5 w-5 flex-none text-kd-blue" aria-hidden="true" />
            <span className="text-sm text-kd-body">
              <b className="text-kd-ink">Attach your resume</b>: we'll read it and fill in the form for you.
            </span>
          </label>
        ) : (
          <div className="rounded-[12px] border border-border bg-kd-soft/60 p-4">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 flex-none text-kd-blue" aria-hidden="true" />
              <span className="min-w-0 flex-1 truncate text-sm font-semibold text-kd-ink">{file.name}</span>
              <button type="button" onClick={clearFile} className="rounded p-1 text-muted-foreground hover:text-kd-ink" aria-label="Remove resume">
                <X className="h-4 w-4" />
              </button>
            </div>
            {parsing && (
              <p className="mt-2 flex items-center gap-2 text-sm text-kd-body" role="status">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                {parsing.stage}
                {parsing.fraction !== undefined ? ` ${Math.round(parsing.fraction * 100)}%` : "…"}
              </p>
            )}
            {parsed && (
              <div className="mt-2 text-sm text-kd-body">
                <p className="text-xs text-muted-foreground">{METHOD_LABEL[parsed.method]}</p>
                {parsed.method !== "unsupported" && (
                  <ul className="mt-1.5 flex flex-wrap gap-1.5">
                    {parsed.experienceYears !== undefined && <li className="rounded-md bg-white px-2 py-0.5 text-xs">{parsed.experienceYears} yrs experience</li>}
                    {parsed.education.slice(0, 3).map((e) => (
                      <li key={e} className="rounded-md bg-white px-2 py-0.5 text-xs">{e}</li>
                    ))}
                    {parsed.skills.slice(0, 8).map((s) => (
                      <li key={s} className="rounded-md bg-white px-2 py-0.5 text-xs">{s}</li>
                    ))}
                  </ul>
                )}
                {parsed.method !== "unsupported" && <p className="mt-1.5 text-xs text-muted-foreground">Please check the details below.</p>}
              </div>
            )}
          </div>
        )}
        <input ref={fileInput} id="apply-resume" type="file" accept={ACCEPT} className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
        {err("resume")}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="apply-name" className={label}>
            Full name <span className="text-kd-red">*</span>
          </label>
          <input id="apply-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} required aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="apply-phone" className={label}>
            Mobile number <span className="text-kd-red">*</span>
          </label>
          <div className="flex">
            <span className="flex items-center rounded-l-[10px] border border-r-0 border-border bg-kd-soft px-3 text-[15px] text-kd-body">+91</span>
            <input
              id="apply-phone"
              type="tel"
              inputMode="numeric"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              autoComplete="tel-national"
              placeholder="98765 43210"
              className={cn(field, "rounded-l-none")}
              required
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
          </div>
          {err("phone")}
        </div>
        <div>
          <label htmlFor="apply-email" className={label}>
            Email <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input id="apply-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className={field} aria-invalid={!!errors.email} />
          {err("email")}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="apply-city" className={label}>
              City
            </label>
            <input id="apply-city" value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" className={field} />
          </div>
          <div>
            <label htmlFor="apply-exp" className={label}>
              Experience
            </label>
            <input id="apply-exp" type="number" min={0} max={60} step={0.5} value={experience} onChange={(e) => setExperience(e.target.value)} placeholder="Years" className={field} aria-invalid={!!errors.experience} />
          </div>
          {err("experience")}
        </div>
      </div>

      <div>
        <label htmlFor="apply-message" className={label}>
          Anything else? <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <textarea id="apply-message" value={message} onChange={(e) => setMessage(e.target.value)} rows={3} maxLength={2000} className={field} placeholder="Current job, notice period, expected salary…" />
      </div>

      {/* Honeypot: hidden from people, filled by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="apply-company">Company</label>
        <input id="apply-company" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      {errors.form && (
        <p className="rounded-[10px] bg-kd-red/10 px-4 py-3 text-sm text-kd-red" role="alert">
          {errors.form}
        </p>
      )}

      <button type="submit" disabled={submitting || !!parsing} className={cn(kdButton.primary, "w-full disabled:opacity-60")}>
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
          </>
        ) : (
          "Submit application"
        )}
      </button>
      <p className="text-xs text-muted-foreground">
        We use your details only to contact you about this job. Your resume is stored privately and seen only by our hiring team.
      </p>
    </form>
  );
}
