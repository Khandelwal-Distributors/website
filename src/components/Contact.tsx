import type { ReactNode } from "react";
import { ArrowRight, ClipboardCheck, Download, HardHat, Phone, Wrench } from "lucide-react";
import { SITE, whatsappLink } from "@/lib/site";
import { Eyebrow, kdButton, toneClasses, type Tone } from "@/components/kd";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { cn } from "@/lib/utils";

// Homepage closing section: actions only. The full directory (offices, email, social)
// lives in the footer directly below, so it is not repeated here.

interface Action {
  title: string;
  text: string;
  cta: string;
  href: string;
  external?: boolean;
  tone: Tone;
  icon: ReactNode;
  primary?: boolean;
}

const ACTIONS: Action[] = [
  {
    title: "Book a free site visit",
    text: "An engineer visits, measures the heat load and sends a quote within 24 hours.",
    cta: SITE.phoneAlt.display,
    href: `tel:${SITE.phoneAlt.tel}`,
    tone: "blue",
    icon: <ClipboardCheck className="h-5 w-5" />,
    primary: true,
  },
  {
    title: "New project or VRV",
    text: "Talk to the projects team about VRV, chillers, AHUs and ventilation.",
    cta: SITE.phone.display,
    href: `tel:${SITE.phone.tel}`,
    tone: "blue",
    icon: <HardHat className="h-5 w-5" />,
  },
  {
    title: "Service, repair or AMC",
    text: "Breakdowns, servicing and annual maintenance contracts. Emergency support 24/7.",
    cta: SITE.service.display,
    href: `tel:${SITE.service.tel}`,
    tone: "sky",
    icon: <Wrench className="h-5 w-5" />,
  },
  {
    title: "Chat on WhatsApp",
    text: "Send drawings, photos of the site or a quick question.",
    cta: "Start a chat",
    href: whatsappLink("Hi, I'd like to discuss an HVAC requirement."),
    external: true,
    tone: "green",
    icon: <WhatsAppIcon className="h-5 w-5" />,
  },
];

const Contact = () => (
  <section className="py-10 md:py-24">
    <div className="container mx-auto px-4">
      <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
        <div>
          <Eyebrow>Contact us</Eyebrow>
          <h2 className="kd-display text-[clamp(2rem,5vw,3.5rem)]">Let&apos;s Plan Your Next Project</h2>
          <p className="mt-3 max-w-2xl text-base text-kd-body md:mt-4 md:text-lg">
            Free consultation and a quote within 24 hours. Pick what you need and you&apos;ll reach the right team directly.
          </p>
        </div>
        <a
          href={SITE.brochureUrl}
          target="_blank"
          rel="noopener noreferrer"
          download="Khandelwal-Distributors-Brochure.pdf"
          className={cn(kdButton.outline, "justify-self-start")}
        >
          <Download className="h-4 w-4" aria-hidden="true" /> Download brochure (PDF)
        </a>
      </div>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2 md:mt-10 md:gap-5 lg:grid-cols-4">
        {ACTIONS.map((a) => (
          <li key={a.title}>
            <a
              href={a.href}
              {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={cn(
                "group flex h-full items-start gap-4 rounded-[14px] border p-4 transition-all hover:-translate-y-0.5 md:flex-col md:gap-0 md:p-6",
                a.primary
                  ? "border-kd-blue bg-kd-blue text-white shadow-[0_10px_30px_-12px_hsl(var(--kd-blue)/0.6)] [background-image:linear-gradient(rgb(255_255_255/0.12)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.12)_1px,transparent_1px)] [background-size:28px_28px]"
                  : "border-border bg-card shadow-[var(--shadow-card)] hover:border-kd-ink/30",
              )}
            >
              <span
                className={cn(
                  "grid h-11 w-11 flex-none place-items-center rounded-[10px]",
                  a.primary ? "bg-white/20 text-white" : cn(toneClasses[a.tone].bg, "text-white"),
                )}
                aria-hidden="true"
              >
                {a.icon}
              </span>
              <span className="flex min-w-0 flex-1 flex-col md:mt-5">
                <b className={cn("font-display text-lg font-bold leading-tight", a.primary ? "text-white" : "text-kd-ink")}>
                  {a.title}
                </b>
                <span className={cn("mt-1 text-sm md:mt-2 md:text-[15px]", a.primary ? "text-white/85" : "text-kd-body")}>
                  {a.text}
                </span>
                <span
                  className={cn(
                    "mt-3 inline-flex items-center gap-1.5 font-mono text-[15px] font-semibold md:mt-auto md:pt-5",
                    a.primary ? "text-white" : toneClasses[a.tone].text,
                  )}
                >
                  {!a.external && <Phone className="h-3.5 w-3.5" aria-hidden="true" />}
                  {a.cta}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <p className="kd-mono mt-5 text-[11px] text-muted-foreground md:mt-8">{SITE.hours}</p>
    </div>
  </section>
);

export default Contact;
