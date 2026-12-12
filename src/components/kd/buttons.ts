import { cn } from "@/lib/utils";

/* ── Button styles (for <a>, <Link> and <button>) ─────────────────────────── */
const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-[10px] px-5 py-3 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

export const kdButton = {
  /** Orange call to action. */
  primary: cn(btnBase, "bg-kd-orange text-white hover:bg-kd-orange/90"),
  /** Navy, for light backgrounds. */
  dark: cn(btnBase, "bg-kd-navy text-white hover:bg-kd-navy-2"),
  /** Outline, for navy backgrounds. */
  ghost: cn(btnBase, "border border-white/25 text-white hover:border-white/50 hover:bg-white/5"),
  /** Outline, for light backgrounds. */
  outline: cn(btnBase, "border border-border text-kd-ink hover:border-kd-ink/40"),
};
