import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Loans", href: "/loans" },
  { label: "Membership", href: "/membership" },
  { label: "Management", href: "/management" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact Us", href: "/contact" },
];

const moreLinks = [
  { label: "News", href: "/news" },
  { label: "Gallery", href: "/gallery" },
  { label: "Downloads", href: "/downloads" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: pathname change triggers menu close
  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-primary shadow-lg" : "bg-primary",
      )}
    >
      {/* Top bar */}
      <div className="bg-navy-dark/80 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-1 flex justify-between items-center text-xs text-white/80">
          <span>
            Reg No: 10203/RC5 | Murukoro, Butare, Muko, Rubanda District, Rwanda
          </span>
          <span>📞 0788801417 | ✉ murukorosacco@gmail.com</span>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3" data-ocid="nav.link">
            <img
              src="/assets/generated/murukoro-logo-transparent.dim_300x300.png"
              alt="Murukoro SACCO Logo"
              className="h-12 w-12 object-contain rounded-full bg-white/10 p-0.5"
            />
            <div className="hidden sm:block">
              <div className="text-white font-display font-bold text-sm leading-tight">
                MURUKORO SACCO
              </div>
              <div className="text-white/70 text-xs font-body italic">
                Work Hard &amp; Save for the Future
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                data-ocid="nav.link"
                className={cn(
                  "px-3 py-2 text-sm font-body font-medium rounded transition-all",
                  isActive(link.href)
                    ? "bg-white/20 text-white"
                    : "text-white/85 hover:text-white hover:bg-white/10",
                )}
              >
                {link.label}
              </Link>
            ))}
            {/* More dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((p) => !p)}
                className="flex items-center gap-1 px-3 py-2 text-sm font-body font-medium text-white/85 hover:text-white hover:bg-white/10 rounded transition-all"
                data-ocid="nav.toggle"
              >
                More <ChevronDown size={14} />
              </button>
              {moreOpen && (
                <div className="absolute right-0 top-full mt-1 bg-white rounded shadow-xl w-40 py-1 z-50">
                  {moreLinks.map((l) => (
                    <Link
                      key={l.href}
                      to={l.href}
                      data-ocid="nav.link"
                      className="block px-4 py-2 text-sm text-foreground hover:bg-secondary"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* CTA */}
          <Link
            to="/membership"
            className="hidden lg:inline-flex btn-outline-white text-sm py-2 px-4"
            data-ocid="nav.primary_button"
          >
            Join Now
          </Link>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setOpen((p) => !p)}
            className="lg:hidden text-white p-2"
            data-ocid="nav.toggle"
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden pb-4 border-t border-white/20 mt-1">
            <div className="flex flex-col gap-1 pt-2">
              {[...navLinks, ...moreLinks].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  data-ocid="nav.link"
                  className={cn(
                    "px-4 py-2.5 text-sm font-body rounded transition-all",
                    isActive(link.href)
                      ? "bg-white/20 text-white font-semibold"
                      : "text-white/85 hover:bg-white/10 hover:text-white",
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/membership"
                className="mx-4 mt-2 btn-outline-white text-center text-sm py-2"
                data-ocid="nav.primary_button"
              >
                Join Now
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
