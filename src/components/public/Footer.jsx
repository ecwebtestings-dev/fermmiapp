import { Mail, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";

import Images from "../../assets/images";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Book Appointment", href: "/appointments" },
];

const socialLinks = [
  { icon: FaFacebookF, label: "Facebook", href: "#" },
  { icon: FaInstagram, label: "Instagram", href: "#" },
  { icon: FaLinkedinIn, label: "LinkedIn", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-dark px-5 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        {/* MAIN FOOTER */}
        <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-16">
          {/* COMPANY INFORMATION */}
          <div className="max-w-[340px]">
            <Link to="/" className="mb-4 inline-flex items-center gap-3">
              <img
                src={Images.favicon}
                alt="Fermi"
                className="h-10 w-auto object-contain"
              />

              <span className="flex flex-col">
                <span className="text-lg font-bold tracking-wide">FERMI</span>
                <span className="text-[9px] tracking-wider text-slate-400">
                  PROFESSIONAL IT SOLUTIONS
                </span>
              </span>
            </Link>

            <p className="text-sm leading-6 text-slate-400">
              Professional electrical, security and IT installations for homes,
              businesses and industries.
            </p>

            {/* SOCIAL LINKS */}
            <div className="mt-5 flex items-center gap-4">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT INFORMATION */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">
              Contact Us
            </h3>

            <div className="space-y-3">
              <a
                href="tel:+256760271098"
                className="flex items-center gap-3 text-sm text-slate-400 transition-colors hover:text-white"
              >
                <Phone size={16} />
                +256760 271 098
              </a>
              <a
                href="tel:+256754130885"
                className="flex items-center gap-3 text-sm text-slate-400 transition-colors hover:text-white"
              >
                <Phone size={16} />
                +256754130885
              </a>

              <a
                href="mailto:fermielectritech@gmail.com"
                className="flex items-center gap-3 break-all text-sm text-slate-400 transition-colors hover:text-white"
              >
                <Mail size={16} className="shrink-0" />
                fermielectritech@gmail.com
              </a>
            </div>

            <Link
              to="/appointments"
              className="mt-5 inline-block text-sm font-medium text-brand-primary-light hover:text-white"
            >
              Request a Service
            </Link>
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div className="border-t border-white/10 py-5 text-xs text-slate-500">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} Fermi Security & IT Solutions. All
              rights reserved.
            </p>

            <p>Electrical · Security · IT Solutions</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
