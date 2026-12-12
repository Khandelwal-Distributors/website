import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { toneClasses, type Tone } from "./tones";

/* ── Four-colour bars (brochure page header mark) ─────────────────────────── */
export const ColorBars = ({ className }: { className?: string }) => (
  <div className={cn("flex gap-1.5", className)} aria-hidden="true">
    <i className="h-[5px] w-8 rounded-full bg-kd-blue" />
    <i className="h-[5px] w-8 rounded-full bg-kd-orange" />
    <i className="h-[5px] w-8 rounded-full bg-kd-sky" />
    <i className="h-[5px] w-8 rounded-full bg-kd-green" />
  </div>
);

/* ── Eyebrow: "—— SECTION LABEL" ──────────────────────────────────────────── */
interface EyebrowProps {
  children: ReactNode;
  /** Light text for navy panels. */
  onDark?: boolean;
  tone?: Tone;
  className?: string;
}

export const Eyebrow = ({ children, onDark, tone, className }: EyebrowProps) => (
  <p
    className={cn(
      "kd-mono mb-4 flex items-center gap-3 before:h-0.5 before:w-7 before:bg-current before:content-['']",
      tone ? toneClasses[tone].text : onDark ? "text-kd-eyebrow-dark" : "text-kd-blue",
      className,
    )}
  >
    {children}
  </p>
);

/* ── Section heading: eyebrow + display title + optional lead/aside ───────── */
interface SectionHeadingProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  /** Right-aligned content on wide screens (e.g. KPIs or a short paragraph). */
  aside?: ReactNode;
  onDark?: boolean;
  as?: "h1" | "h2";
  className?: string;
}

export const SectionHeading = ({ eyebrow, title, lead, aside, onDark, as: Tag = "h2", className }: SectionHeadingProps) => (
  <div className={cn("mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 md:mb-12", className)}>
    <div className="max-w-3xl">
      {eyebrow && <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>}
      <Tag
        className={cn(
          "kd-display",
          Tag === "h1" ? "text-[clamp(2.5rem,6.4vw,4.75rem)]" : "text-[clamp(1.875rem,4vw,2.875rem)]",
          onDark && "text-white",
        )}
      >
        {title}
      </Tag>
      {lead && (
        <p className={cn("mt-3 max-w-2xl text-base leading-relaxed md:mt-4 md:text-lg", onDark ? "text-kd-on-navy-muted" : "text-kd-body")}>
          {lead}
        </p>
      )}
    </div>
    {aside && <div className="max-w-md">{aside}</div>}
  </div>
);

/* ── Stat strip: thick top rule, big numbers, red "+" ─────────────────────── */
export interface Stat {
  value: string;
  /** Rendered in red after the value, e.g. "+" or " HP". */
  suffix?: string;
  label: string;
}

export const StatStrip = ({ stats, className }: { stats: Stat[]; className?: string }) => (
  <dl
    className={cn(
      "grid grid-cols-2 border-b border-t-2 border-b-border border-t-kd-ink md:grid-cols-4",
      className,
    )}
  >
    {stats.map((s) => (
      <div key={s.label} className="py-4 md:py-7">
        <dt className="sr-only">{s.label}</dt>
        <dd>
          <span className="font-display text-[clamp(2rem,4.6vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em] text-kd-ink">
            {s.value}
            {s.suffix && <span className="text-kd-red">{s.suffix}</span>}
          </span>
          <span className="mt-1 block text-[13px] text-muted-foreground md:mt-2 md:text-[15px]">{s.label}</span>
        </dd>
      </div>
    ))}
  </dl>
);

/* ── Stripe card: white card with a coloured top border ───────────────────── */
interface StripeCardProps {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}

export const StripeCard = ({ tone = "blue", className, children }: StripeCardProps) => (
  <div
    className={cn(
      "rounded-[14px] border border-border border-t-[5px] bg-card p-5 shadow-[var(--shadow-card)] md:p-6",
      toneClasses[tone].stripe,
      className,
    )}
  >
    {children}
  </div>
);

/* ── Dash list (brochure bullet style) ────────────────────────────────────── */
export const DashList = ({ items, className }: { items: ReactNode[]; className?: string }) => (
  <ul className={cn("mt-3 grid gap-2", className)}>
    {items.map((item, i) => (
      <li
        key={i}
        className="relative pl-6 text-kd-ink before:absolute before:left-0 before:top-[0.7em] before:h-0.5 before:w-3 before:bg-kd-sky before:content-['']"
      >
        {item}
      </li>
    ))}
  </ul>
);

/* ── Discipline icon tile ─────────────────────────────────────────────────── */
export const IconTile = ({ icon: Icon, tone, size = "md", className }: { icon: LucideIcon; tone: Tone; size?: "sm" | "md"; className?: string }) => (
  <span
    className={cn(
      "grid flex-none place-items-center rounded-[10px] text-white",
      size === "sm" ? "h-9 w-9" : "h-11 w-11",
      toneClasses[tone].bg,
      className,
    )}
    aria-hidden="true"
  >
    <Icon className={size === "sm" ? "h-[18px] w-[18px]" : "h-[22px] w-[22px]"} strokeWidth={2} />
  </span>
);

/* ── Monospaced spec tag ──────────────────────────────────────────────────── */
export const Chip = ({ children, onDark, className }: { children: ReactNode; onDark?: boolean; className?: string }) => (
  <span
    className={cn(
      "whitespace-nowrap rounded-[5px] px-2.5 py-1 font-mono text-xs",
      onDark ? "bg-white/10 text-kd-on-navy" : "bg-kd-chip text-kd-body",
      className,
    )}
  >
    {children}
  </span>
);

export const ChipList = ({ items, onDark, className }: { items: string[]; onDark?: boolean; className?: string }) => (
  <div className={cn("flex flex-wrap gap-1.5", className)}>
    {items.map((t) => (
      <Chip key={t} onDark={onDark}>
        {t}
      </Chip>
    ))}
  </div>
);

/* ── Blueprint panel: rounded navy block with grid ────────────────────────── */
export const BlueprintPanel = ({ className, children }: { className?: string; children: ReactNode }) => (
  <div className={cn("kd-grid-bg overflow-hidden rounded-[18px] p-5 text-kd-on-navy sm:p-7 md:p-12", className)}>{children}</div>
);

/* ── Numbered step row: 01 · title + text · tags ──────────────────────────── */
interface StepRowProps {
  number: string;
  tone: Tone;
  title: ReactNode;
  children?: ReactNode;
  tags?: string[];
}

export const StepRow = ({ number, tone, title, children, tags }: StepRowProps) => (
  <div className="grid grid-cols-[44px_1fr] items-start gap-x-3 gap-y-2 border-b border-border py-5 sm:grid-cols-[80px_1fr] md:grid-cols-[110px_1fr_minmax(0,360px)] md:gap-6 md:py-7">
    <span className={cn("font-mono text-2xl font-semibold leading-none sm:text-[40px]", toneClasses[tone].text)}>{number}</span>
    <div>
      <h3 className="mb-1 font-display text-lg font-bold text-kd-ink md:text-xl">{title}</h3>
      {children && <p className="text-[15px] text-kd-body md:text-base">{children}</p>}
    </div>
    {tags && <ChipList items={tags} className="col-start-2 md:col-start-auto" />}
  </div>
);

