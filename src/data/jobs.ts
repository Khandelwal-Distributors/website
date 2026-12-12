// Open positions at Khandelwal Distributors. Salaries, titles and the recruiter are as given by
// the owner (December 2026). The /jobs pages, their JobPosting JSON-LD, the static HTML and the
// /jobs.xml feed for job boards are all generated from this file.
import { SITE } from "@/lib/site";

export type EmploymentType = "FULL_TIME" | "PART_TIME" | "CONTRACTOR" | "INTERN";
export type JobFamily = "Technical" | "Projects" | "Office" | "Sales";
export type JobCity = "Bareilly" | "Shahjahanpur";

export interface Job {
  slug: string;
  title: string;
  /** Shorter title for the page <title>, when the full one would push it past ~60 characters. */
  shortTitle?: string;
  family: JobFamily;
  /** Monthly salary in ₹. Equal min and max means a fixed salary. */
  salary: { min: number; max: number };
  /** Monthly incentive ceiling in ₹ on top of the salary (sales roles). */
  incentiveUpTo?: number;
  employmentType: EmploymentType;
  /** Offices the role is based at; the first is the main one. */
  cities: JobCity[];
  /** Where the work happens day to day, in plain words. */
  workArea: string;
  openings: number;
  experience: { minYears: number; maxYears?: number; text: string };
  education: { level: "high school" | "associate degree" | "bachelor degree" | "professional certificate"; text: string };
  /** One paragraph shown at the top and used as the meta description source. */
  summary: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave?: string[];
  skills: string[];
  whatYouGet: string[];
  occupationalCategory: string;
  datePosted: string;
  validThrough: string;
}

export const JOBS_PATH = "/jobs";
export const jobPath = (slug: string) => `${JOBS_PATH}/${slug}`;

export const RECRUITER = {
  name: "Ishan Khandelwal",
  phone: { display: "+91 70174 97935", tel: "+917017497935" },
  email: SITE.email,
};

const POSTED = "2026-12-12";
const VALID = "2027-03-31";

/** What every role gets from working here (kept to things the company can stand behind). */
const COMMON_GROWTH = [
  "Work on landmark projects: hospitals, hotels, factories, institutions and government buildings across West UP",
  "Learn on genuine Daikin systems as part of an authorised Daikin Solution Plaza",
  "Grow with a 25-year-old company that promotes from within",
];

export const JOBS: Job[] = [
  {
    slug: "hvac-technician",
    title: "HVAC Technician",
    family: "Technical",
    salary: { min: 10000, max: 25000 },
    employmentType: "FULL_TIME",
    cities: ["Bareilly", "Shahjahanpur"],
    workArea: "Customer sites across Bareilly, Shahjahanpur and nearby districts",
    openings: 4,
    experience: { minYears: 0, maxYears: 6, text: "Freshers with ITI start at the lower end of the band; 2+ years on split, ductable or VRV units earns the upper end." },
    education: { level: "professional certificate", text: "ITI in Refrigeration & Air Conditioning (RAC), Electrician or Fitter, or a diploma in Mechanical/Electrical" },
    summary:
      "Install, commission and service split, cassette, ductable and VRV air conditioners for homes, offices, hospitals and hotels. You will work in a crew led by a supervisor, learn Daikin's installation standards, and be the person customers see on site.",
    responsibilities: [
      "Install indoor and outdoor units of split, cassette, ductable and floor-standing ACs to manufacturer standards",
      "Lay, flare and braze copper piping; insulate, pressure-test with nitrogen and vacuum the system",
      "Wire indoor-outdoor units, check supply voltage, earthing and stabiliser connections",
      "Charge refrigerant (R32, R410A) and commission the system, recording pressures and temperatures",
      "Attend breakdown and service calls: diagnose faults, clean coils and filters, replace parts",
      "Carry out AMC preventive maintenance visits and fill service reports",
      "Explain operation and care of the system to the customer at handover",
      "Follow site safety practice: ladders, working at height, electrical isolation",
    ],
    requirements: [
      "ITI (RAC / Electrician / Fitter) or diploma in Mechanical or Electrical engineering",
      "Practical knowledge of the refrigeration cycle, brazing, flaring and vacuuming",
      "Able to read a pressure gauge, multimeter and clamp meter",
      "Willing to travel to sites in Bareilly, Shahjahanpur and nearby districts",
      "Physically fit for site work, including work at height",
    ],
    niceToHave: ["Experience on inverter or VRV systems", "Own two-wheeler and driving licence", "Daikin, Blue Star or Voltas service training"],
    skills: ["AC installation", "Brazing", "Vacuuming and gas charging", "Fault diagnosis", "Electrical wiring", "Preventive maintenance"],
    whatYouGet: [
      "Salary from ₹10,000 to ₹25,000 a month depending on skill and experience",
      "Hands-on training on Daikin inverter and VRV systems",
      "A clear path from technician to senior technician and site supervisor",
      ...COMMON_GROWTH.slice(0, 1),
    ],
    occupationalCategory: "49-9021.00 Heating, Air Conditioning, and Refrigeration Mechanics and Installers",
    datePosted: POSTED,
    validThrough: VALID,
  },
  {
    slug: "hvac-project-engineer",
    title: "HVAC Project Engineer",
    family: "Projects",
    salary: { min: 15000, max: 30000 },
    employmentType: "FULL_TIME",
    cities: ["Bareilly"],
    workArea: "Bareilly office with regular visits to project sites across West UP and Uttarakhand",
    openings: 2,
    experience: { minYears: 0, maxYears: 5, text: "Freshers with HVAC training are considered; 2+ years on commercial HVAC projects earns the upper end." },
    education: { level: "bachelor degree", text: "B.Tech / B.E. or diploma in Mechanical, Electrical or Refrigeration engineering" },
    summary:
      "Take commercial HVAC projects from heat-load calculation to handover: size the system, prepare drawings and BOQs, plan material and manpower, and run the site with our supervisors. Projects range from 10 HP offices to 2,000 HP campuses on VRV, chillers and AHUs.",
    responsibilities: [
      "Survey sites and calculate heat loads (E20 or HAP) for offices, hospitals, hotels and factories",
      "Select equipment: VRV/VRF, ductable, cassette, chiller and AHU, with Daikin and partner brands",
      "Prepare layouts, piping and ducting drawings in AutoCAD, and the bill of quantities",
      "Plan material, manpower and schedule; raise purchase requests and track deliveries",
      "Coordinate with clients, architects, MEP consultants and other contractors on site",
      "Supervise installation quality: piping, brazing, pressure tests, ducting and insulation",
      "Test, commission and balance systems; prepare handover documents and as-built drawings",
      "Support the sales team with technical proposals and costing",
    ],
    requirements: [
      "Degree or diploma in Mechanical, Electrical or Refrigeration engineering",
      "Sound grasp of HVAC fundamentals: psychrometry, heat load, refrigerant piping, duct design",
      "Working knowledge of AutoCAD and MS Excel",
      "Able to travel to project sites and stay on site when a project needs it",
      "Clear communication in Hindi and English",
    ],
    niceToHave: ["Experience on VRV or chiller projects", "Familiarity with HAP, McQuay duct sizer or Daikin VRV Xpress", "Own two-wheeler"],
    skills: ["Heat load calculation", "VRV/VRF design", "AutoCAD", "BOQ and costing", "Site execution", "Testing and commissioning"],
    whatYouGet: [
      "Salary from ₹15,000 to ₹30,000 a month depending on experience",
      "Ownership of real projects early in your career, with senior engineers to learn from",
      ...COMMON_GROWTH,
    ],
    occupationalCategory: "17-2141.00 Mechanical Engineers",
    datePosted: POSTED,
    validThrough: VALID,
  },
  {
    slug: "project-supervisor-vrv-chiller",
    title: "Project Supervisor (VRV/Chiller)",
    shortTitle: "VRV/Chiller Project Supervisor",
    family: "Projects",
    salary: { min: 25000, max: 40000 },
    employmentType: "FULL_TIME",
    cities: ["Bareilly"],
    workArea: "Project sites across West UP and Uttarakhand, reporting to the Bareilly office",
    openings: 2,
    experience: { minYears: 4, text: "4+ years supervising VRV, chiller or central AC installations, including at least two complete projects." },
    education: { level: "associate degree", text: "Diploma in Mechanical/Electrical or ITI (RAC) with strong site experience" },
    summary:
      "Run our VRV and chiller sites day to day. You lead technician crews and subcontractors, hold the quality and safety standard, and deliver projects on time, from piping and ducting through commissioning and handover.",
    responsibilities: [
      "Lead installation crews and subcontractors on VRV, chiller, AHU and ducting projects",
      "Read drawings and mark out units, piping routes, ducts and drains on site",
      "Check brazing with nitrogen purge, piping supports, insulation and pressure tests at every stage",
      "Supervise chiller, pump, cooling tower and AHU installation and chilled-water piping",
      "Plan daily work, track progress against schedule and report to the project engineer",
      "Control material on site: receipts, issues, wastage and returns",
      "Enforce safety: work at height, hot work, electrical isolation and PPE",
      "Commission systems with the engineer, record readings and train the client's staff",
    ],
    requirements: [
      "4+ years of site supervision on VRV, chiller or central air-conditioning projects",
      "Thorough knowledge of refrigerant piping, ducting, chilled-water piping and insulation practice",
      "Able to read and interpret HVAC and MEP drawings",
      "Proven ability to manage a crew of technicians and helpers",
      "Willing to be based at project sites for the duration of a project",
    ],
    niceToHave: ["Daikin VRV commissioning experience", "Hospital or clean-room HVAC experience", "Own two-wheeler"],
    skills: ["VRV installation", "Chiller plant installation", "Team leadership", "Drawing reading", "Quality control", "Site safety"],
    whatYouGet: [
      "Salary from ₹25,000 to ₹40,000 a month depending on experience",
      "Lead projects for clients such as hospitals, hotels, institutions and industry",
      ...COMMON_GROWTH,
    ],
    occupationalCategory: "47-1011.00 First-Line Supervisors of Construction Trades and Extraction Workers",
    datePosted: POSTED,
    validThrough: VALID,
  },
  {
    slug: "mep-specialist",
    title: "MEP Specialist",
    family: "Projects",
    salary: { min: 12000, max: 14000 },
    employmentType: "FULL_TIME",
    cities: ["Bareilly"],
    workArea: "Bareilly office, with occasional site visits",
    openings: 1,
    experience: { minYears: 0, maxYears: 2, text: "0–2 years in MEP drafting, design or coordination." },
    education: { level: "associate degree", text: "Diploma or B.Tech in Mechanical, Electrical or Civil engineering" },
    summary:
      "Prepare and coordinate the mechanical, electrical and plumbing drawings behind our HVAC projects: AC and ducting layouts, electrical load and cabling for HVAC equipment, drain and water connections, and the quantities that go into our estimates.",
    responsibilities: [
      "Draft HVAC, ducting, piping and drainage layouts in AutoCAD from architectural drawings",
      "Coordinate HVAC routes with electrical, plumbing and fire-fighting services to avoid clashes",
      "Work out electrical loads, cable sizes and DB requirements for HVAC equipment",
      "Take off quantities and prepare BOQs for estimates and purchase",
      "Prepare shop drawings for approval and as-built drawings at handover",
      "Visit sites to verify measurements and resolve coordination issues",
    ],
    requirements: [
      "Diploma or degree in Mechanical, Electrical or Civil engineering",
      "Good AutoCAD skills (2D) and MS Excel",
      "Basic understanding of HVAC, electrical and plumbing services in buildings",
      "Attention to detail and neat drawing practice",
    ],
    niceToHave: ["Revit MEP", "Experience on hospital or commercial building projects"],
    skills: ["AutoCAD", "MEP coordination", "BOQ preparation", "Shop drawings", "MS Excel"],
    whatYouGet: [
      "Salary from ₹12,000 to ₹14,000 a month",
      "Exposure to every stage of commercial HVAC projects, a strong base for a design or project career",
      ...COMMON_GROWTH.slice(0, 1),
      COMMON_GROWTH[2],
    ],
    occupationalCategory: "17-3011.00 Architectural and Civil Drafters",
    datePosted: POSTED,
    validThrough: VALID,
  },
  {
    slug: "computer-operator",
    title: "Computer Operator",
    family: "Office",
    salary: { min: 10000, max: 12000 },
    employmentType: "FULL_TIME",
    cities: ["Bareilly"],
    workArea: "Bareilly office, Civil Lines",
    openings: 1,
    experience: { minYears: 0, maxYears: 3, text: "Freshers with good computer skills are welcome." },
    education: { level: "high school", text: "12th pass; a graduate with a computer course (DCA/CCC/O-Level) preferred" },
    summary:
      "Keep the office running: quotations, invoices, stock and service records, customer data and correspondence. You work closely with the sales, service and projects teams.",
    responsibilities: [
      "Prepare quotations, proforma invoices and delivery challans",
      "Enter purchases, sales and stock movements, and keep records up to date",
      "Log service complaints and AMC schedules and follow up with the service team",
      "Maintain customer and project files, digital and paper",
      "Draft letters and emails, and handle calls from customers and suppliers",
      "Prepare simple MIS reports in Excel for the management",
    ],
    requirements: [
      "12th pass (graduate preferred) with a computer course",
      "Comfortable with MS Excel, MS Word and email",
      "Typing speed of 30+ words a minute in English; Hindi typing is a plus",
      "Organised, accurate and reliable with records",
    ],
    niceToHave: ["Tally / Busy accounting software", "GST invoicing experience"],
    skills: ["MS Excel", "Data entry", "Quotations and invoicing", "Record keeping", "Tally"],
    whatYouGet: ["Salary from ₹10,000 to ₹12,000 a month", "A stable office role at a long-established Bareilly business", COMMON_GROWTH[2]],
    occupationalCategory: "43-9021.00 Data Entry Keyers",
    datePosted: POSTED,
    validThrough: VALID,
  },
  {
    slug: "sales-executive-ac-retail",
    title: "Sales Executive (AC Retail)",
    family: "Sales",
    salary: { min: 10000, max: 10000 },
    incentiveUpTo: 30000,
    employmentType: "FULL_TIME",
    cities: ["Bareilly", "Shahjahanpur"],
    workArea: "Our showrooms at MCI Plaza, Civil Lines, Bareilly and Sadar Bazar, Shahjahanpur",
    openings: 3,
    experience: { minYears: 0, maxYears: 4, text: "Freshers with a flair for sales are welcome; showroom or consumer-durables experience is a plus." },
    education: { level: "high school", text: "12th pass; graduates preferred" },
    summary:
      "Help walk-in customers choose the right air conditioner, water heater, purifier or cooler, close the sale and arrange installation. A fixed ₹10,000 a month plus incentives of up to ₹30,000 a month for strong sellers.",
    responsibilities: [
      "Greet showroom customers, understand their room, budget and needs, and recommend the right product",
      "Explain tonnage, star rating, inverter vs fixed speed, and brand differences in simple words",
      "Prepare quotations, close sales, collect payments and book installation",
      "Follow up on enquiries from walk-ins, calls, WhatsApp and the website",
      "Keep display products clean, priced and working; help with stock checks",
      "Achieve monthly sales targets and grow repeat and referral business",
    ],
    requirements: [
      "12th pass or graduate",
      "Confident, polite communication in Hindi; working English",
      "Interest in selling and in learning about air conditioners and appliances",
      "Available on weekends and in the summer peak season",
    ],
    niceToHave: ["Experience selling ACs, appliances or electronics", "Knowledge of EMI and finance schemes"],
    skills: ["Consumer sales", "Customer handling", "Product demonstration", "Negotiation", "Follow-up"],
    whatYouGet: [
      "Fixed salary of ₹10,000 a month",
      "Monthly incentives of up to ₹30,000 on sales achieved",
      "Product training on Daikin and other leading brands",
      COMMON_GROWTH[2],
    ],
    occupationalCategory: "41-2031.00 Retail Salespersons",
    datePosted: POSTED,
    validThrough: VALID,
  },
  {
    slug: "field-sales-executive-hvac-projects",
    title: "Field Sales Executive (HVAC Projects)",
    shortTitle: "HVAC Field Sales Executive",
    family: "Sales",
    salary: { min: 12000, max: 12000 },
    incentiveUpTo: 40000,
    employmentType: "FULL_TIME",
    cities: ["Bareilly"],
    workArea: "On the road across Bareilly, Moradabad, Rampur, Badaun, Pilibhit and Shahjahanpur",
    openings: 2,
    experience: { minYears: 1, maxYears: 6, text: "1+ years in field or B2B sales; HVAC, building materials or electrical products preferred." },
    education: { level: "bachelor degree", text: "Graduate in any discipline; B.Tech or MBA is a plus" },
    summary:
      "Find and win commercial HVAC projects: VRV, ductable, cassette and central systems for builders, hospitals, hotels, schools, showrooms and factories. A fixed ₹12,000 a month plus incentives of up to ₹40,000 a month on projects you bring in.",
    responsibilities: [
      "Identify upcoming projects: new buildings, hospitals, hotels, institutions and factories",
      "Meet builders, architects, consultants, contractors and business owners",
      "Arrange site surveys with our engineers and present technical proposals",
      "Negotiate and close orders; coordinate advance payments and handover to projects",
      "Build a pipeline and report visits, leads and orders every week",
      "Maintain relationships for repeat business and AMC contracts",
    ],
    requirements: [
      "Graduate with 1+ years of field or B2B sales experience",
      "Own two-wheeler with a valid driving licence and smartphone",
      "Willing to travel across West UP every working day",
      "Strong communication in Hindi and English; confident in meetings",
    ],
    niceToHave: ["Existing contacts among builders, architects or MEP consultants", "Experience selling HVAC, electrical or building products"],
    skills: ["B2B sales", "Lead generation", "Client meetings", "Negotiation", "Proposal follow-up", "Relationship management"],
    whatYouGet: [
      "Fixed salary of ₹12,000 a month",
      "Monthly incentives of up to ₹40,000 on orders won",
      "Back-up from an engineering team that designs and delivers what you sell",
      ...COMMON_GROWTH.slice(0, 1),
    ],
    occupationalCategory: "41-4011.00 Sales Representatives, Wholesale and Manufacturing, Technical and Scientific Products",
    datePosted: POSTED,
    validThrough: VALID,
  },
  {
    slug: "sales-executive-marketing-tele-sales",
    title: "Sales Executive (Marketing & Tele Sales)",
    shortTitle: "Tele Sales Executive",
    family: "Sales",
    salary: { min: 10000, max: 12000 },
    incentiveUpTo: 30000,
    employmentType: "FULL_TIME",
    cities: ["Bareilly"],
    workArea: "Bareilly office, Civil Lines",
    openings: 2,
    experience: { minYears: 0, maxYears: 3, text: "Freshers with good communication are welcome; telecalling or digital marketing experience is a plus." },
    education: { level: "high school", text: "12th pass; graduates preferred" },
    summary:
      "Turn enquiries into customers. Call leads from the website, Google, Facebook, Instagram and IndiaMART, book site visits and showroom appointments, and help run our local marketing. ₹10,000–12,000 a month plus incentives of up to ₹30,000 a month.",
    responsibilities: [
      "Call and WhatsApp new enquiries quickly; qualify needs, budget and timeline",
      "Book site surveys for the projects team and showroom visits for retail",
      "Follow up on quotations until the customer decides",
      "Call existing customers for AMC renewals, servicing and upgrades",
      "Help with social media posts, Google Business updates and local promotions",
      "Keep every lead and call outcome updated in the lead sheet or CRM",
    ],
    requirements: [
      "12th pass or graduate",
      "Clear, friendly phone manner in Hindi; working English",
      "Comfortable with a smartphone, WhatsApp Business and Google Sheets",
      "Persistent, organised and target-minded",
    ],
    niceToHave: ["Telecalling or inside-sales experience", "Experience running Facebook or Instagram pages"],
    skills: ["Telecalling", "Lead qualification", "Follow-up", "WhatsApp Business", "Social media", "CRM / Google Sheets"],
    whatYouGet: [
      "Salary from ₹10,000 to ₹12,000 a month",
      "Monthly incentives of up to ₹30,000 on conversions",
      "Training in HVAC products and in digital marketing",
      COMMON_GROWTH[2],
    ],
    occupationalCategory: "41-9041.00 Telemarketers",
    datePosted: POSTED,
    validThrough: VALID,
  },
];

export const jobBySlug = (slug: string) => JOBS.find((j) => j.slug === slug);

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
/** "₹10,000–25,000 / month", "₹10,000 / month + up to ₹30,000 incentives". */
export const salaryText = (j: Job) => {
  const base = j.salary.min === j.salary.max ? `${inr(j.salary.min)}` : `${inr(j.salary.min)}–${j.salary.max.toLocaleString("en-IN")}`;
  return `${base} / month${j.incentiveUpTo ? ` + incentives up to ${inr(j.incentiveUpTo)}` : ""}`;
};
export const experienceShort = (j: Job) =>
  j.experience.maxYears !== undefined ? `${j.experience.minYears}–${j.experience.maxYears} yrs` : `${j.experience.minYears}+ yrs`;

/** Company facts used across the jobs pages: all from the site's own data (homepage, projects). */
export const COMPANY_FACTS = [
  { value: "25+", label: "years in HVAC" },
  { value: "1,000+", label: "projects completed" },
  { value: "40,000+ HP", label: "installed capacity" },
  { value: "4.8★", label: "on Google" },
];

export const PRESTIGE = [
  "Authorised Daikin Solution Plaza, Daikin's flagship dealer format",
  "Listed on GeM, the Government e-Marketplace",
  "Two showrooms: Bareilly and Shahjahanpur",
  "Dealers for Daikin, Haier, Midea, Kirloskar, Blue Star and Airmaster",
];

export const CLIENTS = [
  "Indian Army",
  "Government of India",
  "IFFCO",
  "Jim Corbett Marriott Resort & Spa",
  "Radisson",
  "SRMS Institute of Medical Sciences",
  "Rohilkhand Medical College",
  "MediCity Hospital",
  "Dwarikesh Sugar Industries",
  "G. Surgiwear",
  "Bareilly Development Authority",
  "Delhi Public School",
];
