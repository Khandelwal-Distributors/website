import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, LogOut, Menu, Phone, ShoppingCart, User, Facebook, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";
import { DISCIPLINES, BRANDS, IconTile } from "@/components/kd";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

// Transparent, tightly cropped copy of the logo (no white box or padding).
const LOGO = "/kd-logo.webp";

const navLink =
  "relative py-1.5 text-[15px] font-medium text-kd-ink transition-colors hover:text-kd-blue data-[active=true]:after:absolute data-[active=true]:after:inset-x-0 data-[active=true]:after:-bottom-0.5 data-[active=true]:after:h-0.5 data-[active=true]:after:bg-kd-blue";

const Header = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    setMobileOpen(false);
    const go = () => document.querySelector(`[data-section="${sectionId}"]`)?.scrollIntoView({ behavior: "smooth" });
    if (location.pathname !== "/") {
      navigate("/", { replace: true });
      setTimeout(go, 100);
    } else {
      go();
    }
  };

  const isActive = (path: string) => (path === "/" ? location.pathname === "/" : location.pathname.startsWith(path));
  const isShopPage = location.pathname === "/shop";
  const onSolutions = location.pathname.startsWith("/products");
  const onBrands = location.pathname.startsWith("/brands");

  return (
    <header className={cn("bg-white/95 backdrop-blur", isShopPage ? "md:sticky md:top-0 md:z-50" : "sticky top-0 z-50")}>
      {/* Top bar */}
      <div className="border-b border-border text-[13px] text-muted-foreground">
        <div className="container mx-auto flex h-8 items-center justify-between gap-4 px-4">
          <span className="kd-mono hidden text-[11px] sm:inline">Authorised Daikin Solution Plaza</span>
          <div className="ml-auto flex items-center gap-4">
            <a href={`tel:${SITE.phone.tel}`} className="flex items-center gap-1.5 hover:text-kd-blue">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Projects</span>
              <span className="font-semibold text-kd-ink">{SITE.phone.display}</span>
            </a>
            <a href={`tel:${SITE.service.tel}`} className="hidden items-center gap-1.5 hover:text-kd-blue sm:flex">
              <span>Service</span>
              <span className="font-semibold text-kd-ink">{SITE.service.display}</span>
            </a>
            <a
              href={SITE.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 hover:text-kd-green lg:flex"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-border">
        <div className="container mx-auto flex h-16 items-center gap-6 px-4 md:h-[68px]">
          <Link to="/" className="flex flex-shrink-0 items-center">
            <img
              src={LOGO}
              alt="Khandelwal Distributors"
              className="h-[38px] w-auto md:h-11"
              loading="eager"
              decoding="async"
              // React 18 only knows the lowercase attribute
              {...{ fetchpriority: "high" }}
            />
          </Link>

          {/* Desktop nav */}
          <nav className="ml-auto hidden items-center gap-7 lg:flex" aria-label="Main">
            <Link to="/" className={navLink} data-active={isActive("/")}>
              Home
            </Link>

            <DropdownMenu modal={false}>
              <DropdownMenuTrigger className={cn(navLink, "flex items-center gap-1 outline-none")} data-active={onSolutions}>
                Solutions <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" sideOffset={18} className="w-[min(880px,92vw)] rounded-xl p-0">
                <div className="grid grid-cols-4 gap-0 divide-x divide-border">
                  {DISCIPLINES.map((d) => (
                    <div key={d.id} className="p-5">
                      <div className="mb-3 flex items-center gap-2.5">
                        <IconTile icon={d.icon} tone={d.tone} size="sm" />
                        <span className="font-display text-base font-bold text-kd-ink">{d.name}</span>
                      </div>
                      <ul className="grid gap-0.5">
                        {d.categories.map((c) => (
                          <li key={c.path}>
                            <DropdownMenuItem asChild className="cursor-pointer rounded-md px-2 py-1.5 text-sm text-kd-body">
                              <Link to={c.path}>{c.name}</Link>
                            </DropdownMenuItem>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between border-t border-border bg-kd-soft px-5 py-3 text-sm">
                  <span className="kd-mono text-[11px] text-muted-foreground">Cool · Heat · Air · Cold</span>
                  <DropdownMenuItem asChild className="cursor-pointer p-0 font-semibold text-kd-blue focus:bg-transparent">
                    <Link to="/products">View all products →</Link>
                  </DropdownMenuItem>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu modal={false}>
              <DropdownMenuTrigger className={cn(navLink, "flex items-center gap-1 outline-none")} data-active={onBrands}>
                Brands <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" sideOffset={18} className="w-56 rounded-xl p-2">
                {BRANDS.map((b) => (
                  <DropdownMenuItem key={b.path} asChild className="cursor-pointer rounded-md">
                    <Link to={b.path}>{b.name}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link to="/projects" className={navLink} data-active={isActive("/projects")}>
              Projects
            </Link>
            <Link to="/shop" className={navLink} data-active={isActive("/shop")}>
              Shop
            </Link>
            <Link to="/blogs" className={navLink} data-active={isActive("/blogs")}>
              Blogs
            </Link>
            <Link to="/jobs" className={cn(navLink, "hidden xl:inline-flex")} data-active={isActive("/jobs")}>
              Careers
            </Link>
            <button type="button" onClick={() => scrollToSection("contact")} className={navLink}>
              Contact
            </button>
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-2">
            {/* Account */}
            {user ? (
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-1 px-2" aria-label="Account">
                    <User className="h-5 w-5" />
                    <ChevronDown className="hidden h-4 w-4 sm:block" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link to="/orders" className="flex cursor-pointer items-center gap-2">
                      <ShoppingCart className="h-4 w-4" />
                      View Orders
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => signOut()} className="flex cursor-pointer items-center gap-2">
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button variant="ghost" size="sm" asChild className="px-2">
                <Link to="/auth" aria-label="Sign in">
                  <User className="h-5 w-5" />
                  <span className="ml-1 hidden xl:inline">Sign In</span>
                </Link>
              </Button>
            )}

            <Button
              onClick={() => scrollToSection("contact")}
              className="hidden h-11 rounded-[10px] bg-kd-navy px-5 font-semibold text-white hover:bg-kd-navy-2 md:inline-flex"
            >
              Free site visit
            </Button>

            {/* Mobile menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="h-11 w-11 rounded-[10px] lg:hidden" aria-label="Open menu">
                  <Menu className="h-5 w-5 text-kd-ink" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[88vw] max-w-sm overflow-y-auto p-0">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <div className="border-b border-border px-6 pb-4 pt-5 pr-12">
                  <img src={LOGO} alt="Khandelwal Distributors" className="h-11 w-auto max-w-full" />
                </div>
                <nav className="flex flex-col px-6 py-4" aria-label="Mobile">
                  {[
                    { name: "Home", path: "/" },
                    { name: "Shop", path: "/shop" },
                    { name: "Projects", path: "/projects" },
                    { name: "Blogs", path: "/blogs" },
                    { name: "Careers", path: "/jobs" },
                  ].map((l) => (
                    <Link
                      key={l.path}
                      to={l.path}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "border-b border-border py-3 font-display text-lg font-semibold",
                        isActive(l.path) ? "text-kd-blue" : "text-kd-ink",
                      )}
                    >
                      {l.name}
                    </Link>
                  ))}

                  <p className="kd-mono mb-2 mt-6 text-kd-blue">Solutions</p>
                  {DISCIPLINES.map((d) => (
                    <details key={d.id} className="group border-b border-border">
                      <summary className="flex cursor-pointer list-none items-center gap-3 py-3 [&::-webkit-details-marker]:hidden">
                        <IconTile icon={d.icon} tone={d.tone} size="sm" />
                        <span className="font-semibold text-kd-ink">{d.name}</span>
                        <ChevronDown className="ml-auto h-4 w-4 transition-transform group-open:rotate-180" />
                      </summary>
                      <ul className="mb-3 ml-12 grid gap-1">
                        {d.categories.map((c) => (
                          <li key={c.path}>
                            <Link
                              to={c.path}
                              onClick={() => setMobileOpen(false)}
                              className="block py-1 text-[15px] text-kd-body hover:text-kd-blue"
                            >
                              {c.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ))}

                  <details className="group border-b border-border">
                    <summary className="flex cursor-pointer list-none items-center py-3 font-semibold text-kd-ink [&::-webkit-details-marker]:hidden">
                      Brands
                      <ChevronDown className="ml-auto h-4 w-4 transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className="mb-3 grid grid-cols-2 gap-1">
                      {BRANDS.map((b) => (
                        <li key={b.path}>
                          <Link to={b.path} onClick={() => setMobileOpen(false)} className="block py-1 text-[15px] text-kd-body">
                            {b.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>

                  <button
                    type="button"
                    onClick={() => scrollToSection("contact")}
                    className="border-b border-border py-3 text-left font-semibold text-kd-ink"
                  >
                    Contact
                  </button>

                  <div className="mt-6 grid gap-2">
                    <Button asChild className="h-12 rounded-[10px] bg-kd-navy font-semibold text-white hover:bg-kd-navy-2">
                      <a href={`tel:${SITE.phone.tel}`}>
                        <Phone className="h-4 w-4" /> Projects {SITE.phone.display}
                      </a>
                    </Button>
                    <Button asChild variant="outline" className="h-12 rounded-[10px] font-semibold text-kd-ink">
                      <a href={`tel:${SITE.service.tel}`}>
                        <Phone className="h-4 w-4" /> Service {SITE.service.display}
                      </a>
                    </Button>
                    <Button asChild variant="outline" className="h-12 rounded-[10px] border-kd-green font-semibold text-kd-green">
                      <a href={SITE.whatsapp.url} target="_blank" rel="noopener noreferrer">
                        <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
                      </a>
                    </Button>
                  </div>

                  <div className="mt-6 flex items-center gap-4 text-muted-foreground">
                    <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-kd-blue">
                      <Facebook className="h-5 w-5" />
                    </a>
                    <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-kd-blue">
                      <Instagram className="h-5 w-5" />
                    </a>
                    <a href={SITE.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-kd-blue">
                      <Linkedin className="h-5 w-5" />
                    </a>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
