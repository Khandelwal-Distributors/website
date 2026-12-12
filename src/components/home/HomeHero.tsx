import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { DISCIPLINES, Eyebrow, IconTile, kdButton } from "@/components/kd";

const scrollTo = (id: string) => document.querySelector(`[data-section="${id}"]`)?.scrollIntoView({ behavior: "smooth" });

/** Cut-away building: one floor per discipline, with the colour-coded labels. */
const BuildingArt = () => (
  <svg viewBox="0 0 560 440" className="h-auto w-full" aria-hidden="true">
    <defs>
      <radialGradient id="kd-hero-glow" cx="50%" cy="40%" r="60%">
        <stop offset="0" stopColor="#2a4f8f" stopOpacity=".55" />
        <stop offset="1" stopColor="#12203d" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="560" height="440" fill="url(#kd-hero-glow)" />
    <g fill="#1b2e55" stroke="#2c4677">
      <rect x="30" y="220" width="80" height="200" />
      <rect x="430" y="190" width="90" height="230" />
      <rect x="95" y="160" width="70" height="260" />
    </g>
    <g fill="#2f4a7c">
      <rect x="110" y="180" width="10" height="7" />
      <rect x="130" y="180" width="10" height="7" />
      <rect x="110" y="200" width="10" height="7" />
      <rect x="130" y="200" width="10" height="7" />
      <rect x="45" y="240" width="10" height="7" />
      <rect x="65" y="240" width="10" height="7" />
      <rect x="450" y="215" width="10" height="7" />
      <rect x="470" y="215" width="10" height="7" />
      <rect x="490" y="215" width="10" height="7" />
    </g>
    {/* Outdoor units */}
    <g fill="#e9eef6">
      <rect x="190" y="64" width="54" height="36" rx="3" />
      <rect x="250" y="64" width="54" height="36" rx="3" />
      <rect x="310" y="64" width="54" height="36" rx="3" />
    </g>
    <g fill="none" stroke="#1d335f" strokeWidth="2">
      <circle cx="217" cy="82" r="11" />
      <circle cx="277" cy="82" r="11" />
      <circle cx="337" cy="82" r="11" />
      <path d="M217 71v22M206 82h22M277 71v22M266 82h22M337 71v22M326 82h22" />
    </g>
    <path d="M217 56c-4-6 4-10 0-16M277 56c-4-6 4-10 0-16M337 56c-4-6 4-10 0-16" fill="none" stroke="#8fb6e6" strokeWidth="1.6" />
    {/* Main building */}
    <rect x="180" y="100" width="200" height="320" fill="#1d3463" stroke="#6f93c9" strokeWidth="1.5" />
    <path d="M180 180h200M180 260h200M180 340h200" stroke="#6f93c9" strokeWidth="1.2" />
    {/* Floor 1: cooling */}
    <rect x="250" y="114" width="60" height="9" rx="3" fill="#e9eef6" />
    <g stroke="#7cc4f0" strokeWidth="2" fill="none">
      <path d="M262 127l-16 26M280 127v28M298 127l16 26" />
      <path d="M242 148l4 6 6-3M280 150l0 6M310 151l4 3 2-6" />
    </g>
    {/* Floor 2: air */}
    <rect x="196" y="198" width="44" height="30" rx="4" fill="#e9eef6" />
    <circle cx="218" cy="213" r="9" fill="none" stroke="#5ea64a" strokeWidth="2.4" />
    <path d="M240 206h124" stroke="#5ea64a" strokeWidth="4" strokeLinecap="round" />
    <path d="M262 214v20M292 214v20M322 214v20M350 214v20" stroke="#7bd06a" strokeWidth="2" />
    {/* Floor 3: heating */}
    <rect x="200" y="276" width="26" height="46" rx="10" fill="#e9eef6" />
    <path d="M206 290h14M206 299h14M206 308h14" stroke="#e7843b" strokeWidth="2" />
    <path d="M240 300c12-12 24 12 36 0s24 12 36 0 24 12 36 0" fill="none" stroke="#e7843b" strokeWidth="2.6" />
    {/* Floor 4: cold & water */}
    <path d="M215 356c-6 10-10 15-10 21a10 10 0 0 0 20 0c0-6-4-11-10-21z" fill="none" stroke="#e9eef6" strokeWidth="2" />
    <rect x="240" y="370" width="18" height="44" fill="#e9eef6" />
    <rect x="292" y="354" width="78" height="60" fill="none" stroke="#7cc4f0" strokeWidth="1.4" />
    <path d="M316 370v22M305 381h22M308 373l16 16M324 373l-16 16" stroke="#fff" strokeWidth="1.8" />
    {/* Riser */}
    <path d="M368 100v320" stroke="#e7843b" strokeWidth="2" />
    <path d="M374 100v320" stroke="#47a6dc" strokeWidth="2" />
    {/* Labels */}
    <g fontFamily="Inter Tight, Inter, sans-serif" fontWeight="800" fontSize="14" textAnchor="middle">
      <path d="M380 140h22M380 216h22M158 300h22M158 380h22" stroke="#7d93b8" strokeDasharray="3 3" />
      <rect x="402" y="124" width="104" height="32" rx="16" fill="#47a6dc" />
      <text x="454" y="145" fill="#fff">COOLING</text>
      <rect x="402" y="200" width="104" height="32" rx="16" fill="#5ea64a" />
      <text x="454" y="221" fill="#fff">AIR</text>
      <rect x="40" y="284" width="118" height="32" rx="16" fill="#e7843b" />
      <text x="99" y="305" fill="#fff">HEATING</text>
      <rect x="26" y="364" width="132" height="32" rx="16" fill="#2f6bd3" />
      <text x="92" y="385" fill="#fff">COLD &amp; WATER</text>
    </g>
    <path d="M0 420h560" stroke="#6f93c9" strokeWidth="1.5" />
  </svg>
);

const HomeHero = () => (
  <section className="kd-grid-bg overflow-hidden text-kd-on-navy">
    <div className="container mx-auto grid items-center gap-6 px-4 pb-6 pt-8 md:gap-10 md:pb-10 md:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
      <div>
        <Eyebrow onDark>HVAC contractor · Bareilly &amp; West UP</Eyebrow>
        <h1 className="kd-display text-[clamp(2.5rem,6.4vw,4.75rem)] text-white">Engineered Climate for Every Building</h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed md:mt-5 text-kd-on-navy-muted md:text-[19px]">
          Design, supply, installation and maintenance of VRV, chiller, AHU, ventilation and heating systems for commercial,
          healthcare, hospitality and institutional projects.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
          <button type="button" onClick={() => scrollTo("contact")} className={kdButton.primary}>
            Book a free site visit <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <Link to="/projects" className={kdButton.ghost}>
            See our projects
          </Link>
        </div>
      </div>
      <div className="mx-auto w-full max-w-[340px] sm:max-w-[440px] lg:max-w-[560px]">
        <BuildingArt />
      </div>
    </div>

    <div className="container mx-auto px-4 pb-8 md:pb-10">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-white/10 bg-white/10 lg:grid-cols-4">
        {DISCIPLINES.map((d) => (
          <Link
            key={d.id}
            to={d.categories[0].path}
            className="flex items-center gap-3 bg-kd-navy/90 px-3 py-3 md:px-4 md:py-4 transition-colors hover:bg-kd-navy-2 md:px-5"
          >
            <IconTile icon={d.icon} tone={d.tone} size="sm" />
            <span className="min-w-0">
              <b className="block font-display text-[15px] font-bold leading-tight text-white md:text-base">{d.name}</b>
              <span className="hidden truncate text-[13px] text-kd-on-navy-muted sm:block">{d.short}</span>
            </span>
          </Link>
        ))}
      </div>
      <ul className="kd-mono mt-5 flex flex-wrap gap-x-6 gap-y-1.5 md:mt-6 md:gap-x-8 text-[11px] text-kd-on-navy-muted">
        <li>Authorised Daikin Solution Plaza</li>
        <li>Listed on GeM, the Government e-Marketplace</li>
        <li>Rated 4.8★ on Google</li>
      </ul>
    </div>
  </section>
);

export default HomeHero;
