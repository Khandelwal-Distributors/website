// The brochure colour-codes everything by discipline. Tailwind needs literal
// class names, so each tone maps to a fixed set of classes.

export type Tone = "sky" | "orange" | "green" | "blue" | "red";

interface ToneSet {
  bg: string;
  text: string;
  stripe: string;
  /** Tinted chip that fills with the tone on hover. */
  chip: string;
}

export const toneClasses: Record<Tone, ToneSet> = {
  sky: {
    bg: "bg-kd-sky",
    text: "text-kd-sky",
    stripe: "border-t-kd-sky",
    chip: "bg-kd-sky/10 hover:bg-kd-sky hover:text-white",
  },
  orange: {
    bg: "bg-kd-orange",
    text: "text-kd-orange",
    stripe: "border-t-kd-orange",
    chip: "bg-kd-orange/10 hover:bg-kd-orange hover:text-white",
  },
  green: {
    bg: "bg-kd-green",
    text: "text-kd-green",
    stripe: "border-t-kd-green",
    chip: "bg-kd-green/10 hover:bg-kd-green hover:text-white",
  },
  blue: {
    bg: "bg-kd-blue",
    text: "text-kd-blue",
    stripe: "border-t-kd-blue",
    chip: "bg-kd-blue/10 hover:bg-kd-blue hover:text-white",
  },
  red: {
    bg: "bg-kd-red",
    text: "text-kd-red",
    stripe: "border-t-kd-red",
    chip: "bg-kd-red/10 hover:bg-kd-red hover:text-white",
  },
};
