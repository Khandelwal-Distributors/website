// Air handling units and laminar airflow for /products/ahu-system.
// Sources:
//  - NABH "Revised Guidelines for Air Conditioning in Operation Theatres" (2018, Issue 4, 11/18)
//  - Daikin VRV Alpha catalogue p.108 (AHU integration with VRV)
//  - KD HVAC brochure p.7, p.16 (hospital AHUs)

export const AHU_IMG = "/img/ahu";

/* ── AHU sections, in airflow order ───────────────────────────────────────── */

export type Application = "ot" | "comfort" | "process";

export const APPLICATIONS: { id: Application; label: string; note: string }[] = [
  { id: "ot", label: "Operation theatre", note: "Dedicated AHU, terminal HEPA, laminar flow, positive pressure." },
  { id: "comfort", label: "Hotel & banquet", note: "Large halls on one unit, with a fresh-air share for crowds." },
  { id: "process", label: "Factory", note: "High airflow for big floors; filtration to suit the process." },
];

export interface AhuSection {
  id: string;
  name: string;
  short: string;
  text: string;
  /** What NABH asks of this section in an OT, if anything. */
  ot?: string;
  use: Record<Application, "yes" | "optional" | "no">;
}

export const AHU_SECTIONS: AhuSection[] = [
  {
    id: "mixing",
    name: "Mixing box",
    short: "Mix",
    text: "Dampers blend outdoor air with return air from the room, setting how much fresh air the space gets.",
    ot: "At least 4 of the 20 air changes must be fresh air. A 100% fresh-air OT needs heat recovery.",
    use: { ot: "yes", comfort: "yes", process: "yes" },
  },
  {
    id: "pre",
    name: "Pre-filter",
    short: "Pre",
    text: "Catches coarse dust and fibres, protecting the coil and the finer filters downstream.",
    ot: "Washable, flange type, 90% down to 10 µm, in an aluminium or SS 304 frame.",
    use: { ot: "yes", comfort: "yes", process: "yes" },
  },
  {
    id: "fine",
    name: "Fine filter",
    short: "Fine",
    text: "A second stage for fine dust, smoke and most pollen.",
    ot: "Washable, flange type, 99% down to 5 µm.",
    use: { ot: "yes", comfort: "optional", process: "optional" },
  },
  {
    id: "coil",
    name: "Cooling coil",
    short: "Coil",
    text: "Cools and dehumidifies. Fed with chilled water from a chiller, or with refrigerant straight from a Daikin VRV outdoor unit.",
    ot: "Holds 21 ± 3 °C (18 ± 2 °C for joint replacement) and 20–60% RH.",
    use: { ot: "yes", comfort: "yes", process: "yes" },
  },
  {
    id: "reheat",
    name: "Reheat",
    short: "Heat",
    text: "Warms air that the coil has over-cooled to dry it, so humidity stays in band without the room going cold. Doubles as winter heating.",
    use: { ot: "optional", comfort: "optional", process: "no" },
  },
  {
    id: "fan",
    name: "Supply fan",
    short: "Fan",
    text: "Pushes air through the filters and ductwork. A variable-frequency drive matches speed to the load.",
    ot: "Runs round the clock. A VFD may drop air changes to 25% out of hours, if positive pressure holds.",
    use: { ot: "yes", comfort: "yes", process: "yes" },
  },
  {
    id: "hepa",
    name: "Terminal HEPA",
    short: "HEPA",
    text: "The last filter, in the ceiling above the table: 99.97% of particles down to 0.3 µm.",
    ot: "In the OT ceiling, or at the AHU if a terminal isn't feasible. ISO 5 at the grille for Type A theatres.",
    use: { ot: "yes", comfort: "no", process: "optional" },
  },
];

/* ── NABH OT requirements (2018) ──────────────────────────────────────────── */

export type OtType = "A" | "B";

export const OT_TYPES: Record<OtType, { label: string; covers: string; hepa: string; iso: string; isoClass: number; usClass: string }> = {
  A: {
    label: "Type A",
    covers: "Neurosciences, joint replacement, cardiothoracic and transplant surgery",
    hepa: "Required",
    iso: "ISO Class 5",
    isoClass: 5,
    usClass: "Class 100",
  },
  B: {
    label: "Type B",
    covers: "Ophthalmology, day-care and all other general surgery",
    hepa: "May be provided",
    iso: "ISO Class 6",
    isoClass: 6,
    usClass: "Class 1,000",
  },
};

export const NABH_OT = {
  year: 2018,
  totalAch: 20,
  freshAch: 4,
  /** Unidirectional downflow face velocity, feet per minute. */
  faceFpm: [25, 35] as [number, number],
  /** Filter area must extend this far beyond the OT table on every side, m (one foot). */
  marginM: 0.3048,
  pressurePa: 2.5,
  tempC: { general: [18, 24], jointReplacement: [16, 20] },
  rh: [20, 60] as [number, number],
  idealRh: 55,
  /** Out-of-hours set-back via VFD, fraction of design airflow. */
  setback: 0.25,
  hepa: "99.97% down to 0.3 µm",
  validationMonths: 6,
  filterCleaningDays: 30,
};

export const FPM_TO_MS = 0.00508;
export const M3H_TO_CFM = 0.5886;

/** What every six-monthly validation checks (NABH, to ISO 14644). */
export const VALIDATION_CHECKS = [
  "Temperature and humidity",
  "Airborne particle count",
  "Air change rate",
  "Air velocity at the terminal filters",
  "Pressure differential to adjoining areas",
  "HEPA filter integrity",
];

/* ── Filtration ladder ────────────────────────────────────────────────────── */

export const FILTER_STAGES = [
  { name: "Pre-filter", efficiency: 90, downToUm: 10, note: "Washable · flange type" },
  { name: "Fine filter", efficiency: 99, downToUm: 5, note: "Washable · flange type" },
  { name: "HEPA", efficiency: 99.97, downToUm: 0.3, note: "Terminal, in the OT ceiling" },
];

/** Typical airborne particle sizes, µm, for the filtration chart. */
export const PARTICLES: { name: string; range: [number, number] }[] = [
  { name: "Pollen", range: [10, 100] },
  { name: "Dust", range: [1, 100] },
  { name: "PM2.5 smoke", range: [0.1, 2.5] },
  { name: "Bacteria", range: [0.3, 10] },
  { name: "Viruses", range: [0.02, 0.3] },
];

/* ── Daikin VRV-connected AHU ─────────────────────────────────────────────── */

export const VRV_AHU = {
  hp: [6, 78] as [number, number],
  points: [
    "No water system: no chiller, pumps, cooling tower, boiler or tanks",
    "Inverter-controlled outdoor units",
    "Air temperature set from a standard Daikin wired remote",
    "Control box and expansion valve kit link the AHU to the VRV",
    "Outdoor-air (100% fresh air) versions possible",
  ],
};

/* ── FAQ ──────────────────────────────────────────────────────────────────── */

export const AHU_FAQS = [
  {
    q: "What does NABH require for operation theatre air conditioning?",
    a: "NABH's 2018 guidelines ask for at least 20 air changes an hour, 4 of them fresh air; unidirectional downflow over the table at 25–35 feet per minute; at least 2.5 Pa positive pressure to adjoining areas at all times; washable pre- and fine filters (90% at 10 µm, 99% at 5 µm) and HEPA filters of 99.97% at 0.3 µm; and 21 ± 3 °C with 20–60% RH (18 ± 2 °C for joint replacement). Type A theatres must reach ISO Class 5 at the grille, Type B ISO Class 6.",
  },
  {
    q: "What is laminar airflow in an OT?",
    a: "A ceiling plenum of HEPA filters above the operating table pushes clean air straight down in parallel streams at a low, even speed. The air sweeps particles away from the wound and out through low-level returns, instead of mixing them around the room. NABH asks for the filter area to extend at least one foot beyond the table on every side.",
  },
  {
    q: "Should my AHU run on chilled water or DX?",
    a: "Chilled water suits large campuses with a central chiller plant and many AHUs. DX on a Daikin VRV (6–78 HP) needs no water system at all and is easier to add to an existing building; NABH specifically recommends a DX unit with AHU for retrofitted OTs and as a cost-effective option for small and eye hospitals.",
  },
  {
    q: "Can one AHU serve several operation theatres?",
    a: "NABH prefers a dedicated AHU per OT. A common AHU is allowed if there is a contingency plan for surgeries when infection control fails in one OT, redundant direct-drive supply and return fans, UPS and DG backup, and vendor or third-party validation.",
  },
  {
    q: "Can split or window ACs be used in an OT?",
    a: "No. NABH says window and split ACs must not be used in any type of OT: they only recirculate room air and have pockets for microbial growth that cannot be sealed.",
  },
  {
    q: "How often should an OT AHU be validated and serviced?",
    a: "NABH asks for validation every six months to ISO 14644: temperature and humidity, particle count, air change rate, velocity at the terminal filters, pressure differential and HEPA integrity. Pre-filters and micro-vee filters should be cleaned every 30 days. Our AMC covers both.",
  },
];
