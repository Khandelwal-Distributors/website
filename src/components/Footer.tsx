import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { AREAS, areaPath } from "@/data/areas";
import { SITE } from "@/lib/site";
import { BRANDS, DISCIPLINES, IconTile } from "@/components/kd";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

// Tightly cropped logo, so the white tile needs little padding.
const LOGO = "/kd-logo.webp";

const linkCls = "text-kd-on-navy-muted transition-colors hover:text-white";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="kd-grid-bg text-kd-on-navy">
      {/* Four-discipline colour band */}
      <div className="grid h-2 grid-cols-4" aria-hidden="true">
        <i className="bg-kd-blue" />
        <i className="bg-kd-orange" />
        <i className="bg-kd-sky" />
        <i className="bg-kd-green" />
      </div>

      <div className="container mx-auto px-4 pb-10 pt-16 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          {/* Brand block */}
          <div>
            <div className="inline-flex rounded-xl bg-white px-4 py-3">
              <img src={LOGO} alt="Khandelwal Distributors" className="h-12 w-auto md:h-14" loading="lazy" />
            </div>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-kd-on-navy-muted">
              HVAC contractor and authorised dealer delivering design, supply, installation and maintenance across West UP
              for more than 25 years.
            </p>
            <p className="kd-mono mt-6 text-kd-eyebrow-dark">Authorised Daikin Solution Plaza</p>

            <ul className="mt-6 grid gap-3 text-[15px]">
              <li className="flex items-start gap-3">
                <Phone className="mt-1 h-4 w-4 flex-none text-kd-sky" aria-hidden="true" />
                <span>
                  <span className="kd-mono block text-[10px] text-kd-on-navy-muted">Projects &amp; VRV sales</span>
                  <a href={`tel:${SITE.phone.tel}`} className="font-mono font-semibold text-white hover:text-kd-sky">
                    {SITE.phone.display}
                  </a>
                  {" · "}
                  <a href={`tel:${SITE.phoneAlt.tel}`} className="font-mono font-semibold text-white hover:text-kd-sky">
                    {SITE.phoneAlt.display}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-1 h-4 w-4 flex-none text-kd-sky" aria-hidden="true" />
                <span>
                  <span className="kd-mono block text-[10px] text-kd-on-navy-muted">Service &amp; AMC</span>
                  <a href={`tel:${SITE.service.tel}`} className="font-mono font-semibold text-white hover:text-kd-sky">
                    {SITE.service.display}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <WhatsAppIcon className="h-4 w-4 flex-none text-kd-green" aria-hidden="true" />
                <a href={SITE.whatsapp.url} target="_blank" rel="noopener noreferrer" className="font-mono font-semibold text-white hover:text-kd-green">
                  {SITE.whatsapp.display}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-none text-kd-sky" aria-hidden="true" />
                <a href={`mailto:${SITE.email}`} className={`${linkCls} break-all`}>
                  {SITE.email}
                </a>
              </li>
              {SITE.offices.map((o) => (
                <li key={o.city} className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 flex-none text-kd-sky" aria-hidden="true" />
                  <span className="text-kd-on-navy-muted">
                    <b className="font-semibold text-white">{o.city}</b>: {o.address.replace(`, ${o.city}`, "")}
                    {" · "}
                    <a href={`tel:${o.phone.tel}`} className="whitespace-nowrap font-mono text-white hover:text-kd-sky">
                      {o.phone.display}
                    </a>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-3">
              {[
                { href: SITE.social.facebook, label: "Facebook", Icon: Facebook },
                { href: SITE.social.instagram, label: "Instagram", Icon: Instagram },
                { href: SITE.social.linkedin, label: "LinkedIn", Icon: Linkedin },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-kd-on-navy transition-colors hover:border-white/40 hover:text-white"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
            {DISCIPLINES.map((d) => (
              <div key={d.id}>
                <div className="mb-4 flex items-center gap-2.5">
                  <IconTile icon={d.icon} tone={d.tone} size="sm" />
                  <h4 className="font-display text-base font-bold text-white">{d.name}</h4>
                </div>
                <ul className="grid gap-2 text-sm">
                  {d.categories.map((c) => (
                    <li key={c.path}>
                      <Link to={c.path} className={linkCls}>
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h4 className="kd-mono mb-4 text-kd-eyebrow-dark">Brands</h4>
              <ul className="grid gap-2 text-sm">
                {BRANDS.map((b) => (
                  <li key={b.path}>
                    <Link to={b.path} className={linkCls}>
                      {b.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="kd-mono mb-4 text-kd-eyebrow-dark">Company</h4>
              <ul className="grid gap-2 text-sm">
                <li><Link to="/projects" className={linkCls}>Our Projects</Link></li>
                <li><Link to="/products" className={linkCls}>All Products</Link></li>
                <li><Link to="/shop" className={linkCls}>Shop Online</Link></li>
                <li><Link to="/blogs" className={linkCls}>Blogs</Link></li>
                <li><Link to="/jobs" className={linkCls}>Careers</Link></li>
                <li><Link to="/orders" className={linkCls}>Track Orders</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="kd-mono mb-4 text-kd-eyebrow-dark">Areas</h4>
              <ul className="grid gap-2 text-sm">
                {AREAS.map((a) => (
                  <li key={a.slug}>
                    <Link to={areaPath(a)} className={linkCls}>
                      {a.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="kd-mono mb-4 text-kd-eyebrow-dark">Find us on</h4>
              <p className="text-sm text-kd-on-navy-muted">Listed on GeM (Government e-Marketplace) · JustDial · IndiaMART</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-kd-on-navy-muted md:flex-row md:items-center md:justify-between">
          <p>© {year} Khandelwal Distributors. All rights reserved.</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-1" aria-label="Legal">
            <Link to="/privacy-policy" className={linkCls}>Privacy Policy</Link>
            <Link to="/terms-and-conditions" className={linkCls}>Terms &amp; Conditions</Link>
            <Link to="/refund-policy" className={linkCls}>Refund Policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
