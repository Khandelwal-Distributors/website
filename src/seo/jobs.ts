// SEO for /jobs and /jobs/:slug: meta, JobPosting JSON-LD, a plain-HTML version for crawlers,
// and the XML feed job boards read (/jobs.xml). React-free so scripts/generate-meta-html.mjs can
// bundle it. Follows Google's JobPosting guidelines: one JobPosting per job page, never on the
// listing page; full description as HTML; address, salary, validThrough and directApply set.
import {
  CLIENTS,
  COMPANY_FACTS,
  JOBS,
  JOBS_PATH,
  PRESTIGE,
  RECRUITER,
  experienceShort,
  inr,
  jobPath,
  salaryText,
  type Job,
  type JobCity,
} from "@/data/jobs";
import { SITE } from "@/lib/site";
import { BUSINESS_ID, SITE_URL, abs, breadcrumbNode, graph } from "@/lib/product-jsonld";

/**
 * Square KD icon (512×512 PNG on white, public/kd-icon.png) for Google job results, which show
 * the hiring organization's logo as a small square. Served from our own domain so it is crawlable.
 */
export const LOGO_URL = `${SITE_URL}/kd-icon.png`;

const OFFICE: Record<JobCity, { street: string; locality: string; postal: string; phone: string }> = {
  Bareilly: { street: "G-35, MCI Plaza, Mission Market, Civil Lines", locality: "Bareilly", postal: "243001", phone: SITE.offices[0].phone.tel },
  Shahjahanpur: { street: "Bahadurganj Road, Sadar Bazar", locality: "Shahjahanpur", postal: "242001", phone: SITE.offices[1].phone.tel },
};

const esc = (s: string | number) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const list = (items: string[]) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;

/* ── Meta ─────────────────────────────────────────────────────────────────── */
export const JOBS_META = {
  path: JOBS_PATH,
  title: "HVAC & Sales Jobs in Bareilly | Khandelwal Distributors",
  description: `${JOBS.length} openings at a 25-year-old Daikin Solution Plaza: HVAC technicians, engineers, supervisors, sales and office roles in Bareilly & Shahjahanpur.`,
  ogImage: "/og_image.png",
};

const cityText = (j: Job) => j.cities.join(" & ");
const k = (n: number) => `${Math.round(n / 1000)}k`;
export const jobMeta = (j: Job) => {
  const full = j.salary.min === j.salary.max ? `${inr(j.salary.min)}/month` : `${inr(j.salary.min)}–${j.salary.max.toLocaleString("en-IN")}/month`;
  const compact = j.salary.min === j.salary.max ? `₹${k(j.salary.min)}/month` : `₹${k(j.salary.min)}–${k(j.salary.max)}/month`;
  const name = j.shortTitle ?? j.title;
  const candidates = [`${name} Job in ${j.cities[0]}, ${full}`, `${name} Job in ${j.cities[0]}, ${compact}`, `${name} Job, ${j.cities[0]}, ${compact}`];
  const title = candidates.find((t) => t.length <= 60) ?? `${name} Job in ${j.cities[0]}`;
  const description = `${j.title} at Khandelwal Distributors, ${cityText(j)}. ${salaryText(j)}. ${j.experience.minYears ? `${experienceShort(j)} experience.` : "Freshers welcome."} Apply online in 2 minutes.`;
  return {
    path: jobPath(j.slug),
    title,
    description: description.length <= 160 ? description : description.replace(" Apply online in 2 minutes.", ""),
    ogImage: "/og_image.png",
  };
};

/* ── JobPosting ───────────────────────────────────────────────────────────── */
const EDU_CATEGORY: Record<Job["education"]["level"], string> = {
  "high school": "high school",
  "associate degree": "associate degree",
  "bachelor degree": "bachelor degree",
  "professional certificate": "professional certificate",
};

/** Company paragraph used in every job description. */
export const ABOUT_COMPANY = `Khandelwal Distributors is an HVAC contractor and authorised Daikin Solution Plaza based in Bareilly, with a second showroom in Shahjahanpur. For more than 25 years we have designed, supplied, installed and maintained air conditioning, ventilation, heating and cold-chain systems for hospitals, hotels, factories, institutions, government buildings and homes across West Uttar Pradesh and Uttarakhand: over 1,000 projects and 40,000+ HP of installed capacity, rated ${COMPANY_FACTS[3].value} on Google.`;

/** The full job description as HTML, as Google requires in JobPosting.description. */
export function jobDescriptionHtml(j: Job): string {
  return [
    `<p>${esc(j.summary)}</p>`,
    `<p><strong>Salary:</strong> ${esc(salaryText(j))}. <strong>Location:</strong> ${esc(j.workArea)}. <strong>Openings:</strong> ${j.openings}.</p>`,
    `<h3>What you will do</h3>${list(j.responsibilities)}`,
    `<h3>What we are looking for</h3>${list(j.requirements)}`,
    j.niceToHave?.length ? `<h3>Good to have</h3>${list(j.niceToHave)}` : "",
    `<h3>Experience</h3><p>${esc(j.experience.text)}</p>`,
    `<h3>Education</h3><p>${esc(j.education.text)}</p>`,
    `<h3>What you get</h3>${list(j.whatYouGet)}`,
    `<h3>About Khandelwal Distributors</h3><p>${esc(ABOUT_COMPANY)}</p>`,
    `<h3>How to apply</h3><p>Apply on this page with your name and phone number (resume optional), or call the recruiter, ${esc(RECRUITER.name)}, on ${esc(RECRUITER.phone.display)}.</p>`,
  ].join("");
}

const place = (city: JobCity) => ({
  "@type": "Place",
  name: `Khandelwal Distributors, ${city}`,
  telephone: OFFICE[city].phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: OFFICE[city].street,
    addressLocality: OFFICE[city].locality,
    addressRegion: "UP",
    postalCode: OFFICE[city].postal,
    addressCountry: "IN",
  },
});

export const hiringOrganization = () => ({
  "@type": "Organization",
  "@id": BUSINESS_ID,
  name: SITE.name,
  sameAs: SITE_URL,
  url: SITE_URL,
  logo: LOGO_URL,
  telephone: SITE.phone.tel,
  email: SITE.email,
  address: place("Bareilly").address,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "recruiting",
    name: RECRUITER.name,
    telephone: RECRUITER.phone.tel,
    email: RECRUITER.email,
    areaServed: "IN-UP",
    availableLanguage: ["hi", "en"],
  },
});

export function buildJobJsonLd(j: Job) {
  const url = abs(jobPath(j.slug));
  const posting = {
    "@type": "JobPosting",
    "@id": `${url}#job`,
    title: j.title,
    description: jobDescriptionHtml(j),
    identifier: { "@type": "PropertyValue", name: SITE.name, value: `KD-${j.slug.toUpperCase()}` },
    datePosted: j.datePosted,
    validThrough: `${j.validThrough}T23:59:59+05:30`,
    employmentType: j.employmentType,
    hiringOrganization: hiringOrganization(),
    jobLocation: j.cities.map(place),
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: "INR",
      value:
        j.salary.min === j.salary.max
          ? { "@type": "QuantitativeValue", value: j.salary.min, unitText: "MONTH" }
          : { "@type": "QuantitativeValue", minValue: j.salary.min, maxValue: j.salary.max, unitText: "MONTH" },
    },
    ...(j.incentiveUpTo ? { incentiveCompensation: `Monthly sales incentives of up to ${inr(j.incentiveUpTo)} on top of the fixed salary` } : {}),
    directApply: true,
    totalJobOpenings: j.openings,
    industry: "HVAC contracting and air-conditioning retail",
    occupationalCategory: j.occupationalCategory,
    experienceRequirements:
      j.experience.minYears > 0
        ? { "@type": "OccupationalExperienceRequirements", monthsOfExperience: j.experience.minYears * 12 }
        : "no requirements",
    educationRequirements: { "@type": "EducationalOccupationalCredential", credentialCategory: EDU_CATEGORY[j.education.level] },
    qualifications: j.requirements.join("; "),
    responsibilities: j.responsibilities.join("; "),
    skills: j.skills.join(", "),
    jobBenefits: j.whatYouGet.join("; "),
    workHours: "Monday to Saturday, 9:00 AM to 7:00 PM",
    url,
  };
  return graph([
    posting,
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: jobMeta(j).title,
      description: jobMeta(j).description,
      inLanguage: "en-IN",
      isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      mainEntity: { "@id": `${url}#job` },
      datePublished: j.datePosted,
    },
    breadcrumbNode(jobPath(j.slug), [
      { name: "Home", path: "/" },
      { name: "Jobs", path: JOBS_PATH },
      { name: j.title, path: jobPath(j.slug) },
    ]),
  ]);
}

/** The listing page: a CollectionPage with an ItemList of job URLs (no JobPosting here, per Google). */
export function buildJobsIndexJsonLd() {
  const url = abs(JOBS_PATH);
  return graph([
    {
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name: JOBS_META.title,
      description: JOBS_META.description,
      inLanguage: "en-IN",
      isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/` },
      about: { "@id": BUSINESS_ID },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      mainEntity: { "@id": `${url}#openings` },
    },
    {
      "@type": "ItemList",
      "@id": `${url}#openings`,
      name: "Open positions at Khandelwal Distributors",
      numberOfItems: JOBS.length,
      itemListElement: JOBS.map((j, i) => ({ "@type": "ListItem", position: i + 1, name: j.title, url: abs(jobPath(j.slug)) })),
    },
    breadcrumbNode(JOBS_PATH, [
      { name: "Home", path: "/" },
      { name: "Jobs", path: JOBS_PATH },
    ]),
  ]);
}

/* ── Plain HTML for crawlers ──────────────────────────────────────────────── */
export function renderJobsHtml(): string {
  const rows = JOBS.map(
    (j) =>
      `<li><a href="${jobPath(j.slug)}"><strong>${esc(j.title)}</strong></a>: ${esc(salaryText(j))}. ${esc(cityText(j))}. Experience ${esc(experienceShort(j))}. ${esc(j.summary)}</li>`,
  ).join("");
  return `<main data-prerender>
<h1>Jobs at Khandelwal Distributors</h1>
<p>${esc(JOBS_META.description)}</p>
<h2>Open positions</h2><ul>${rows}</ul>
<h2>Why work with us</h2><p>${esc(ABOUT_COMPANY)}</p>${list(PRESTIGE)}
<p>Clients include ${esc(CLIENTS.join(", "))}.</p>
<h2>Recruiter</h2><p>${esc(RECRUITER.name)}, <a href="tel:${RECRUITER.phone.tel}">${esc(RECRUITER.phone.display)}</a>. ${esc(SITE.offices[0].address)}, ${esc(SITE.offices[0].postal)}.</p>
</main>`;
}

export function renderJobHtml(j: Job): string {
  return `<main data-prerender>
<nav><a href="/">Home</a> / <a href="${JOBS_PATH}">Jobs</a></nav>
<h1>${esc(j.title)}</h1>
<p>${esc(SITE.name)} · ${esc(cityText(j))} · Full time · ${esc(salaryText(j))}</p>
${jobDescriptionHtml(j)}
<p><a href="${JOBS_PATH}">See all ${JOBS.length} openings</a></p>
</main>`;
}

/* ── Job board feed (/jobs.xml) ───────────────────────────────────────────── */
const cdata = (s: string) => `<![CDATA[${s.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;

/**
 * An XML feed in the widely used Indeed-style format, which aggregators such as Jooble, Adzuna,
 * Talent.com and Careerjet accept. One <job> per role and city.
 */
export function buildJobsFeedXml(): string {
  const jobs = JOBS.flatMap((j) =>
    j.cities.map(
      (city) => `  <job>
    <title>${cdata(j.title)}</title>
    <date>${cdata(new Date(`${j.datePosted}T09:00:00+05:30`).toUTCString())}</date>
    <referencenumber>${cdata(`KD-${j.slug.toUpperCase()}-${city.toUpperCase()}`)}</referencenumber>
    <requisitionid>${cdata(`KD-${j.slug.toUpperCase()}`)}</requisitionid>
    <url>${cdata(abs(jobPath(j.slug)))}</url>
    <company>${cdata(SITE.name)}</company>
    <sourcename>${cdata(SITE.name)}</sourcename>
    <city>${cdata(city)}</city>
    <state>${cdata("Uttar Pradesh")}</state>
    <country>${cdata("IN")}</country>
    <postalcode>${cdata(OFFICE[city].postal)}</postalcode>
    <streetaddress>${cdata(OFFICE[city].street)}</streetaddress>
    <email>${cdata(RECRUITER.email)}</email>
    <phonenumber>${cdata(RECRUITER.phone.display)}</phonenumber>
    <description>${cdata(jobDescriptionHtml(j))}</description>
    <salary>${cdata(salaryText(j))}</salary>
    <jobtype>${cdata("fulltime")}</jobtype>
    <category>${cdata(j.family)}</category>
    <experience>${cdata(j.experience.text)}</experience>
    <education>${cdata(j.education.text)}</education>
    <expirationdate>${cdata(j.validThrough)}</expirationdate>
  </job>`,
    ),
  ).join("\n");
  return `<?xml version="1.0" encoding="utf-8"?>
<source>
  <publisher>${cdata(SITE.name)}</publisher>
  <publisherurl>${cdata(`${SITE_URL}${JOBS_PATH}`)}</publisherurl>
  <lastBuildDate>${cdata(new Date().toUTCString())}</lastBuildDate>
${jobs}
</source>
`;
}
