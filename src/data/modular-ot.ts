// Modular operation theatres for /products/modular-ot.
// Sources:
//  - NABH "Revised Guidelines for Air Conditioning in Operation Theatres" (2018, Issue 4, 11/18),
//    portal.nabh.co/images/pdf/RevisedGuidelines_AirConditioning_OT2018-final.pdf. Its air-side numbers live in
//    src/data/ahu.ts (NABH_OT, OT_TYPES) and are reused here.
//  - Component photos are illustrative, not our installations.
// No prices, sizes or timelines: we have none from the user, so the page quotes none.
import { NABH_OT, OT_TYPES, VALIDATION_CHECKS, type OtType } from "./ahu";

export { NABH_OT, OT_TYPES, VALIDATION_CHECKS, type OtType };

export const OT_IMG = "/img/modular-ot";

/** What NABH 2018 says beyond the air-side numbers. Quoted closely from the guideline. */
export const NABH_NOTES = {
  modularOptional: "Modular Operation Theatre is not a mandatory requirement under any program. It is totally left to the HCO whether they want to install it.",
  preEntry: "The guidelines are desirable under all programs, but not mandatory for SHCOs and HCOs implementing pre-entry certification standards.",
  display: "Appropriate devices to monitor and display temperature and humidity inside the OT may be installed.",
  noSplit: "Window and split ACs should not be used in any type of OT: they are pure recirculating units with pockets for microbial growth that cannot be sealed.",
  intake: "The AHU's outdoor-air intake must not sit near DG exhausts, lab exhaust vents or vehicle parking.",
  retrofitYear: 2015,
};

/* ── The room, part by part ───────────────────────────────────────────────── */

export type PartGroup = "air" | "envelope" | "services";

export const PART_GROUPS: Record<PartGroup, { label: string; note: string }> = {
  air: { label: "Clean air", note: "What keeps the air over the table at ISO 5 or 6." },
  envelope: { label: "Sealed shell", note: "What holds the positive pressure in." },
  services: { label: "Services", note: "What the surgical team works with." },
};

export interface OtPart {
  id: string;
  name: string;
  group: PartGroup;
  image: string;
  /** What it does, in one or two sentences. */
  text: string;
  /** The NABH 2018 line this part answers to, if any. */
  nabh?: string;
  /** What to ask a vendor for. Choices, not promises. */
  ask: string[];
  /** Hotspot on the plan, in plan units (room is 100 × 80). */
  at: [number, number];
}

export const OT_PARTS: OtPart[] = [
  {
    id: "laminar",
    name: "Laminar airflow plenum",
    group: "air",
    image: `${OT_IMG}/laminar-airflow.jpg`,
    text: "A ceiling array of HEPA filters over the table pushes clean air straight down in parallel streams, sweeping particles away from the wound towards the low-level returns.",
    nabh: `Terminal HEPA of ${NABH_OT.hepa}; filter area at least one foot beyond the table on every side; ${NABH_OT.faceFpm[0]}–${NABH_OT.faceFpm[1]} FPM face velocity, non-aspirating.`,
    ask: ["Terminal HEPA with a test port for integrity checks", "Plenum sized from the table, not the room", "Non-aspirating diffuser face"],
    at: [50, 40],
  },
  {
    id: "ahu",
    name: "Dedicated AHU",
    group: "air",
    image: `${OT_IMG}/ahu.jpg`,
    text: "The air handling unit outside the theatre filters, cools, dries and pushes the air. It runs round the clock so the room never loses pressure.",
    nabh: `One AHU per OT, not linked to any other area. At least ${NABH_OT.totalAch} air changes an hour, ${NABH_OT.freshAch} of them fresh. Two washable filter stages, 90% at 10 µm and 99% at 5 µm.`,
    ask: ["Chilled water or DX (Daikin VRV) coil", "VFD for the out-of-hours set-back", "Service panels for filters, motor and blower"],
    at: [113, 0],
  },
  {
    id: "dampers",
    name: "Low-level returns & pressure dampers",
    group: "air",
    image: `${OT_IMG}/pressure-damper.jpg`,
    text: "Return grilles near the floor draw air down and out past the table. Pressure relief dampers let surplus air leave in one direction only, so the theatre stays above the corridor.",
    nabh: `At least ${NABH_OT.pressurePa} Pa positive to adjoining areas, in operating and non-operating hours.`,
    ask: ["Returns low on the walls, clear of the plenum", "Counter-balanced relief dampers to the clean corridor", "A pressure reading the team can see"],
    at: [8, 72],
  },
  {
    id: "panels",
    name: "Wall & ceiling panels",
    group: "envelope",
    image: `${OT_IMG}/wall-panels.jpg`,
    text: "Factory-made panels, usually stainless steel or powder-coated steel, joined flush with coved corners. No ledges for dust and no cracks for air to leak through.",
    ask: ["Panel finish and steel grade in writing", "Coved wall–floor and wall–ceiling joints", "Every service cut-out sealed"],
    at: [4, 30],
  },
  {
    id: "door",
    name: "Hermetically sealed door",
    group: "envelope",
    image: `${OT_IMG}/hermetic-door.jpg`,
    text: "A sliding door that presses onto gaskets on all four sides when it closes, so opening for a trolley is the only time the room leaks air.",
    ask: ["Automatic sliding with a touch-free sensor", "Vision panel", "Manual override for power cuts"],
    at: [50, 78],
  },
  {
    id: "floor",
    name: "Seamless antistatic floor",
    group: "envelope",
    image: `${OT_IMG}/flooring.jpg`,
    text: "Welded-seam vinyl that drains static and turns up the wall in a cove, so the floor can be wet-cleaned with nothing to trap fluid at the edges.",
    ask: ["Antistatic or conductive grade", "Heat-welded seams", "Coved skirting into the wall panels"],
    at: [22, 62],
  },
  {
    id: "passbox",
    name: "Pass box",
    group: "envelope",
    image: `${OT_IMG}/pass-box.jpg`,
    text: "A two-door hatch in the wall for instruments and samples. The doors are interlocked, so both can never be open at once and the room is never opened to the corridor.",
    ask: ["Mechanical or electronic interlock", "Stainless steel inside", "UV lamp, if you want one"],
    at: [4, 50],
  },
  {
    id: "panel",
    name: "Surgeon's control panel",
    group: "services",
    image: `${OT_IMG}/control-panel.jpg`,
    text: "A flush wall panel that shows the room's conditions and puts lights, clocks and alarms in one place.",
    nabh: NABH_NOTES.display,
    ask: ["Temperature, humidity and room pressure on display", "Operation timer and clock", "Medical gas alarms"],
    at: [80, 74],
  },
  {
    id: "pendant",
    name: "Ceiling pendants",
    group: "services",
    image: `${OT_IMG}/multiarm-pendant.jpg`,
    text: "Arms from the ceiling bring medical gases, power and data to the table, keeping cables and hoses off the floor.",
    ask: ["Anaesthesia and surgeon pendants", "Mounts placed outside the laminar plenum", "Gas outlets to match your gas plant"],
    at: [28, 36],
  },
  {
    id: "lights",
    name: "Peripheral lighting",
    group: "services",
    image: `${OT_IMG}/peripheral-lighting.jpg`,
    text: "Flush, sealed LED panels around the plenum light the room evenly. The operating light over the table is a separate piece of equipment.",
    ask: ["Sealed, flush-mounted fittings", "Placed so they don't break the plenum", "Dimming from the control panel"],
    at: [72, 22],
  },
  {
    id: "viewer",
    name: "X-ray viewer",
    group: "services",
    image: `${OT_IMG}/xray-viewer.jpg`,
    text: "A flush-mounted LED film viewer, or a medical-grade screen, so images can be read without leaving the table.",
    ask: ["Flush mount, sealed into the panel", "Film viewer or display", "Placed in the surgeon's line of sight"],
    at: [50, 4],
  },
  {
    id: "storage",
    name: "Recessed storage",
    group: "services",
    image: `${OT_IMG}/instrument-storage.jpg`,
    text: "Stainless steel cabinets set into the wall for drugs, sutures and instruments, flush with the panels so nothing sticks out to collect dust.",
    ask: ["Recessed, not wall-hung", "Glass or solid doors", "Stainless steel shelves"],
    at: [96, 46],
  },
];

/* ── Planner: what NABH 2018 asks of the OTs you describe ─────────────────── */

export interface OtBrief {
  type: OtType;
  jointReplacement: boolean;
  count: number;
  /** Built or renovated before 2015: NABH's retrofit rules apply. */
  retrofit: boolean;
  /** Eye hospital or small healthcare organisation (SHCO). */
  small: boolean;
  /** Short of space for an AHU room. */
  tightSpace: boolean;
}

export interface BriefLine {
  label: string;
  value: string;
  note?: string;
}

export const briefLines = (b: OtBrief): BriefLine[] => {
  const t = OT_TYPES[b.type];
  const temp = b.type === "A" && b.jointReplacement ? "18 ± 2 °C" : "21 ± 3 °C";
  const lines: BriefLine[] = [
    { label: "Air at the grille", value: `${t.iso} (${t.usClass}), at rest`, note: `HEPA ${t.hepa.toLowerCase()}.` },
    { label: "Air changes", value: `${NABH_OT.totalAch} an hour, ${NABH_OT.freshAch} fresh`, note: "100% fresh air needs heat recovery." },
    { label: "Over the table", value: `${NABH_OT.faceFpm[0]}–${NABH_OT.faceFpm[1]} FPM downflow`, note: "Filter area one foot past the table on every side." },
    { label: "Pressure", value: `+${NABH_OT.pressurePa} Pa or more`, note: "Above adjoining areas, day and night." },
    { label: "Temperature", value: temp, note: `${NABH_OT.rh[0]}–${NABH_OT.rh[1]}% RH, ideal ${NABH_OT.idealRh}%.` },
  ];

  lines.push(
    b.count === 1
      ? { label: "AHUs", value: "1 dedicated AHU", note: "Not linked to any other area." }
      : {
          label: "AHUs",
          value: `${b.count} dedicated AHUs`,
          note: "One common AHU is allowed only with a contingency plan for surgeries, redundant direct-drive supply and return fans, UPS and DG backup, and vendor or third-party validation.",
        },
  );

  lines.push(
    b.retrofit || b.small
      ? {
          label: "Cooling",
          value: "DX unit with AHU",
          note: b.retrofit
            ? "NABH recommends DX for retrofits. A Daikin VRV-connected AHU needs no chiller or water piping."
            : "NABH calls DX with AHU cost-effective for eye hospitals and SHCOs.",
        }
      : { label: "Cooling", value: "Chilled water or DX", note: "Chilled water if a central plant exists; DX on Daikin VRV if not." },
  );

  if (b.retrofit && b.tightSpace) {
    lines.push({ label: "AHU placement", value: "Ceiling-suspended allowed", note: "If filters and parts stay accessible for maintenance." });
  }

  lines.push({
    label: "Out of hours",
    value: `Blower runs 24 h; VFD may drop to ${Math.round(NABH_OT.setback * 100)}%`,
    note: "Only if positive pressure holds.",
  });
  lines.push({
    label: "Upkeep",
    value: `Filters every ${NABH_OT.filterCleaningDays} days; validation every ${NABH_OT.validationMonths} months`,
    note: "Validation to ISO 14644.",
  });
  return lines;
};

export const briefMessage = (b: OtBrief) => {
  const t = OT_TYPES[b.type];
  const bits = [
    `${b.count} ${t.label} OT${b.count > 1 ? "s" : ""}${b.type === "A" && b.jointReplacement ? " (joint replacement)" : ""}`,
    b.retrofit ? "existing building (before 2015)" : "new building",
    b.small ? "eye hospital / small HCO" : null,
    b.retrofit && b.tightSpace ? "short of AHU space" : null,
  ].filter(Boolean);
  return `Hi, I'd like a quote for modular OTs: ${bits.join(", ")}.`;
};

/* ── Modular or civil ─────────────────────────────────────────────────────── */

export const MODULAR_VS_CIVIL: { aspect: string; modular: string; civil: string }[] = [
  { aspect: "Walls", modular: "Factory-made panels, flush joints, coved corners", civil: "Brick and plaster, finished on site with paint or epoxy" },
  { aspect: "Sealing", modular: "Gasketed panels and doors; cut-outs made in the factory", civil: "Depends on site work around every fitting" },
  { aspect: "On site", modular: "Mostly dry assembly", civil: "Wet work, curing and repeated finishing" },
  { aspect: "Later changes", modular: "Panels can be opened and refitted", civil: "Breaking and re-plastering" },
  { aspect: "NABH air rules", modular: "Same", civil: "Same" },
];

/* ── How a project runs ───────────────────────────────────────────────────── */

export const OT_STEPS: { title: string; text: string; tags: string[] }[] = [
  { title: "Site survey", text: "We measure the theatre, the corridors and the space for the AHU, and note what the building can and can't take.", tags: ["Layout", "AHU space", "Services"] },
  { title: "Design", text: "Layout, heat load, air changes, plenum size and the pressure cascade from OT to corridor, set against NABH 2018 for your OT type.", tags: ["Type A / B", "Heat load", "Pressure"] },
  { title: "Fabrication", text: "Panels, doors, pass boxes and plenum are made to the drawings, with service cut-outs done before they reach site.", tags: ["Panels", "Doors", "Plenum"] },
  { title: "Installation", text: "Panels, ceiling, plenum, AHU, ducting, doors and services go in, and every joint and cut-out is sealed.", tags: ["AHU", "Ducting", "Sealing"] },
  { title: "Validation", text: "Before handover the theatre is tested against its design.", tags: VALIDATION_CHECKS.slice(0, 3) },
  { title: "Upkeep", text: `Filters cleaned every ${NABH_OT.filterCleaningDays} days and the theatre re-validated every ${NABH_OT.validationMonths} months, under AMC.`, tags: ["AMC", "Filters", "Re-validation"] },
];

/* ── FAQ ──────────────────────────────────────────────────────────────────── */

/** Companies that supply our OT shells and fittings (names confirmed by the user, 2026-12-24). */
export const OT_PARTNERS = ["Altos Engineers", "SI Surgical"];

export const OT_FAQS = [
  {
    q: "Who makes the panels and doors?",
    a: `We work with ${OT_PARTNERS.join(" and ")} for the modular OT itself. Khandelwal Distributors designs and installs the air side: the dedicated AHU, ducting, HEPA plenum and pressure control.`,
  },
  {
    q: "What is a modular operation theatre?",
    a: "An OT built from factory-made wall and ceiling panels, sealed doors and flush fittings instead of brick and plaster, with a dedicated AHU and a HEPA laminar airflow plenum over the table. The aim is a sealed, easy-to-clean room that holds positive pressure and clean air.",
  },
  {
    q: "Does NABH require a modular OT?",
    a: "No. NABH's 2018 guideline says a modular OT is not mandatory under any program and is left to the hospital. Its air-conditioning requirements (air changes, filtration, pressure, temperature and humidity) apply whether the theatre is modular or conventionally built. The guideline is also not mandatory for SHCOs and HCOs on pre-entry certification.",
  },
  {
    q: "What is the difference between a Type A and a Type B OT?",
    a: "Type A covers neurosciences, joint replacement, cardiothoracic and transplant surgery: HEPA is required and the air at the grille must reach ISO Class 5. Type B covers ophthalmology, day-care and all other surgery: HEPA may be provided and the air must reach ISO Class 6. Both need 20 air changes an hour (4 fresh), 25–35 FPM over the table and at least 2.5 Pa positive pressure.",
  },
  {
    q: "Can an existing OT be upgraded?",
    a: "Yes. For OTs built or renovated before 2015, NABH allows a ceiling-suspended AHU where space is short, as long as it can be maintained, and recommends a DX unit with AHU where a retrofit is possible. The theatre must still meet every air change, particle count, pressure, temperature, humidity and velocity requirement.",
  },
  {
    q: "Can one AHU serve several OTs?",
    a: "NABH prefers one dedicated AHU per OT. A common AHU is allowed only with a contingency plan for surgeries if infection control fails in one OT, redundant direct-drive supply and return fans, UPS and DG backup, and validation by the vendor or a third party.",
  },
  {
    q: "Can split ACs be used in an OT?",
    a: "No. NABH says window and split ACs should not be used in any type of OT, because they only recirculate room air and have pockets for microbial growth that cannot be sealed.",
  },
  {
    q: "How is a modular OT maintained?",
    a: "NABH asks for pre-filters and micro-vee filters to be cleaned every 30 days and for the theatre to be validated every six months to ISO 14644: temperature and humidity, particle count, air change rate, velocity at the terminal filters, pressure differential and HEPA integrity.",
  },
];
