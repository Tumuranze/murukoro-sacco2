import { Link } from "@tanstack/react-router";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer className="bg-primary text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img
              src="/assets/generated/murukoro-logo-transparent.dim_300x300.png"
              alt="Logo"
              className="h-14 w-14 object-contain rounded-full bg-white/10 p-1"
            />
            <div>
              <div className="font-display font-bold text-sm">MURUKORO</div>
              <div className="font-display font-bold text-sm">
                CO-OPERATIVES SACCO
              </div>
            </div>
          </div>
          <p className="text-white/70 text-sm font-body leading-relaxed mb-4">
            Empowering communities through savings, credit, and cooperative
            financial services since our founding in Murukoro, Rwanda.
          </p>
          <p className="text-gold text-sm italic font-display">
            &ldquo;Work Hard and Save for the Future&rdquo;
          </p>
          <div className="flex gap-3 mt-4">
            <a
              href="https://facebook.com"
              className="text-white/60 hover:text-white transition-colors"
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook size={18} />
            </a>
            <a
              href="https://twitter.com"
              className="text-white/60 hover:text-white transition-colors"
              aria-label="Twitter"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Twitter size={18} />
            </a>
            <a
              href="https://instagram.com"
              className="text-white/60 hover:text-white transition-colors"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-display font-semibold text-lg mb-4 text-gold">
            Quick Links
          </h3>
          <ul className="space-y-2">
            {[
              { label: "Home", href: "/" },
              { label: "About Us", href: "/about" },
              { label: "Our Services", href: "/services" },
              { label: "Loan Products", href: "/loans" },
              { label: "Membership", href: "/membership" },
              { label: "Management", href: "/management" },
              { label: "News & Updates", href: "/news" },
              { label: "Downloads", href: "/downloads" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  to={l.href}
                  className="text-white/70 hover:text-white text-sm transition-colors font-body"
                >
                  &rarr; {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-display font-semibold text-lg mb-4 text-gold">
            Our Services
          </h3>
          <ul className="space-y-2 text-white/70 text-sm font-body">
            <li>💰 Savings Mobilisation</li>
            <li>🌾 Agricultural Loans</li>
            <li>🏪 Business Loans</li>
            <li>🎓 School Fees Loans</li>
            <li>🚨 Emergency Loans</li>
            <li>🤝 Social Welfare Support</li>
            <li>🏠 Rental Services</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-display font-semibold text-lg mb-4 text-gold">
            Contact Us
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-2 text-sm text-white/70 font-body">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
              <span>Murukoro, Butare, Muko, Rubanda District, Rwanda</span>
            </li>
            <li className="flex items-center gap-2 text-sm text-white/70 font-body">
              <Phone size={16} className="shrink-0 text-gold" />
              <span>Manager: 0788801417</span>
            </li>
            <li className="flex items-center gap-2 text-sm text-white/70 font-body">
              <Phone size={16} className="shrink-0 text-gold" />
              <span>Chairman: 0772604149</span>
            </li>
            <li className="flex items-center gap-2 text-sm text-white/70 font-body">
              <Mail size={16} className="shrink-0 text-gold" />
              <a
                href="mailto:murukorosacco@gmail.com"
                className="hover:text-white transition-colors"
              >
                murukorosacco@gmail.com
              </a>
            </li>
          </ul>
          <div className="mt-4 p-3 bg-white/10 rounded text-sm">
            <p className="text-white font-semibold">Office Hours</p>
            <p className="text-white/70">Mon–Fri: 8:00 AM – 5:00 PM</p>
            <p className="text-white/70">Sat: 9:00 AM – 1:00 PM</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-white/60 font-body">
          <span>
            &copy; {year} MURUKORO CO-OPERATIVES SAVINGS AND CREDIT SOCIETY
            LIMITED. Reg No: 10203/RC5
          </span>
          <span>
            Built with &hearts; using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              className="underline hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
