import { Helmet } from "react-helmet-async";
import { BlueprintPanel, Eyebrow } from "@/components/kd";
import bda from "@/assets/clients/bda.jpeg";
import blagro from "@/assets/clients/blagro.png";
import clGuptaExports from "@/assets/clients/clguptaexports.jpeg";
import dps from "@/assets/clients/dps.jpeg";
import futureGroup from "@/assets/clients/futuregroupofinstitutions.jpg";
import governmentOfIndia from "@/assets/clients/government-of-india.png";
import iffco from "@/assets/clients/iffco.avif";
import indianArmy from "@/assets/clients/indianarmy.png";
import marriott from "@/assets/clients/mariott.png";
import nagarNigamBareilly from "@/assets/clients/nagarnigambareilly.png";
import radisson from "@/assets/clients/radisson.jpg";
import ssvgi from "@/assets/clients/ssvgi.jpg";

interface Client {
  name: string;
  logo: string;
}

const clients: Client[] = [
  { name: "IFFCO", logo: iffco },
  { name: "Government of India", logo: governmentOfIndia },
  { name: "Indian Army", logo: indianArmy },
  { name: "Bareilly Development Authority", logo: bda },
  { name: "Nagar Nigam Bareilly", logo: nagarNigamBareilly },
  { name: "BL Agro", logo: blagro },
  { name: "CL Gupta Exports", logo: clGuptaExports },
  { name: "Marriott", logo: marriott },
  { name: "Radisson", logo: radisson },
  { name: "Delhi Public School", logo: dps },
  { name: "Future Group of Institutions", logo: futureGroup },
  { name: "SSVGI", logo: ssvgi },
];

const SITE_URL = "https://www.khandelwaldistributors.com";

// Structured data: the organisations we have delivered HVAC/engineering work for.
// Note: Schema.org has no "client" property; an ItemList of Organization entities is
// the standards-compliant way to expose this.
const clientsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Our Clients",
  "description":
    "Organisations across government, defence, industry, hospitality and education that Khandelwal Distributors has delivered HVAC and engineering solutions for.",
  "numberOfItems": clients.length,
  "itemListOrder": "https://schema.org/ItemListUnordered",
  "itemListElement": clients.map((client, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "item": {
      "@type": "Organization",
      "name": client.name,
      "logo": client.logo.startsWith("http") ? client.logo : `${SITE_URL}${client.logo}`,
    },
  })),
};

const ALSO_SERVING = "Corporate offices · Retail & malls · Schools & colleges · Gyms · Salons & spas · IT parks · Banquets · Airports";

/** Reach diagram: head office in Bareilly, branch, service teams and far project sites. */
const ReachMap = () => (
  <svg viewBox="0 0 420 330" className="h-auto w-full" aria-hidden="true" fontFamily="Inter, sans-serif" fontSize="12">
    <g fill="none" stroke="#3a5687">
      <circle cx="210" cy="190" r="60" />
      <circle cx="210" cy="190" r="115" />
      <circle cx="210" cy="190" r="168" />
    </g>
    <path
      d="M210 190L110 120M210 190L270 150M210 190L150 250M210 190L290 270M210 190L160 40M210 190L230 215"
      stroke="#7d93b8"
      strokeDasharray="3 4"
    />
    <circle cx="210" cy="190" r="11" fill="#fff" />
    <circle cx="210" cy="190" r="7" fill="#d63a2b" />
    <text x="226" y="186" fill="#fff" fontWeight="600">Bareilly</text>
    <text x="226" y="200" fill="#9fb0cc" fontSize="10">Head office</text>
    <circle cx="290" cy="270" r="9" fill="#fff" />
    <circle cx="290" cy="270" r="6" fill="#2f6bd3" />
    <text x="304" y="274" fill="#fff" fontWeight="600">Shahjahanpur</text>
    <g fill="#47a6dc">
      <circle cx="110" cy="120" r="5" />
      <circle cx="270" cy="150" r="5" />
      <circle cx="150" cy="250" r="5" />
    </g>
    <text x="122" y="116" fill="#fff">Moradabad</text>
    <text x="280" y="154" fill="#fff">Pilibhit</text>
    <text x="162" y="254" fill="#fff">Badaun</text>
    <g fill="#e7843b">
      <rect x="155" y="35" width="10" height="10" transform="rotate(45 160 40)" />
      <rect x="225" y="210" width="9" height="9" transform="rotate(45 230 215)" />
    </g>
    <text x="174" y="44" fill="#9fb0cc" fontSize="10">Ramnagar · Marriott resort</text>
    <text x="242" y="224" fill="#9fb0cc" fontSize="10">Faridpur · Future University</text>
  </svg>
);

const LEGEND = [
  { label: "Head office", cls: "rounded-full bg-kd-red" },
  { label: "Branch office", cls: "rounded-full bg-kd-blue" },
  { label: "Service team", cls: "rounded-full bg-kd-sky" },
  { label: "Project site", cls: "rotate-45 rounded-[2px] bg-kd-orange" },
];

const ClientLogos = () => {
  return (
    <section className="py-10 md:py-24">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(clientsJsonLd)}</script>
      </Helmet>
      <div className="container mx-auto px-4">
        <Eyebrow>Our clients</Eyebrow>
        <h2 className="kd-display mb-6 text-[clamp(1.875rem,4vw,2.875rem)] md:mb-10">
          Trusted by Government, Defence,
          <br className="hidden sm:block" /> Industry &amp; Hospitality
        </h2>

        {/* Moving row: the list is rendered twice for a seamless 0 → -50% loop; pauses on hover. */}
        <div className="relative -mx-4 overflow-hidden md:mx-0">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-background to-transparent md:w-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-background to-transparent md:w-20" />
          <ul className="flex w-max animate-scroll py-1 motion-reduce:animate-none">
            {[...clients, ...clients].map((client, i) => (
              <li key={i} className="pr-3" aria-hidden={i >= clients.length || undefined}>
                <div className="flex h-[88px] w-48 items-center gap-3 rounded-xl border border-border bg-card px-3 md:h-[104px] md:w-64 md:px-4">
                  <img
                    src={client.logo}
                    alt={i < clients.length ? `${client.name} logo` : ""}
                    loading="lazy"
                    className="h-14 w-14 flex-none object-contain md:h-[72px] md:w-[72px]"
                  />
                  <span className="text-[13px] font-semibold leading-snug text-kd-ink md:text-sm">{client.name}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-sm text-kd-body md:mt-6 md:text-[15px]">
          <span className="kd-mono mr-3 text-muted-foreground">Also serving</span>
          {ALSO_SERVING}
        </p>

        <BlueprintPanel className="mt-8 grid items-center gap-6 md:mt-12 md:gap-8 lg:grid-cols-2">
          <div>
            <Eyebrow onDark>Our reach</Eyebrow>
            <h3 className="kd-display text-[clamp(1.75rem,3.2vw,2.375rem)] text-white">Rooted in Bareilly, serving West UP</h3>
            <p className="mt-3 text-[15px] text-kd-on-navy-muted md:mt-4 md:text-base">
              Offices in Bareilly &amp; Shahjahanpur with service teams in Pilibhit, Badaun &amp; Moradabad, and projects as far
              as Ramnagar.
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm md:mt-6 md:gap-3">
              {LEGEND.map((l) => (
                <li key={l.label} className="flex items-center gap-2.5">
                  <span className={`h-2.5 w-2.5 ${l.cls}`} aria-hidden="true" />
                  {l.label}
                </li>
              ))}
            </ul>
          </div>
          <div className="mx-auto w-full max-w-[300px] md:max-w-[420px]">
            <ReachMap />
          </div>
        </BlueprintPanel>
      </div>
    </section>
  );
};

export default ClientLogos;
