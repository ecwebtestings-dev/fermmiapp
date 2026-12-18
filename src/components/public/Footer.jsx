import { Mail, Phone, ArrowUpRight } from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

import Images from "../../assets/images";

const footerGroups = [
  {
    title: "Services",
    links: [
      { label: "Domestic Services", href: "/services#domestic" },
      { label: "Industrial Services", href: "/services#industrial" },
      { label: "Commercial Services", href: "/services#commercial" },
      { label: "Other Services", href: "/services#other" },
      { label: "View All Services", href: "/services" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Electrical Installations", href: "/services#electrical" },
      { label: "CCTV & Surveillance", href: "/services#cctv" },
      { label: "Fire Detection Systems", href: "/services#fire-safety" },
      { label: "Access Control Systems", href: "/services#access-control" },
      { label: "Networking & IT", href: "/services#networking" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Book an Appointment", href: "/appointments" },
      { label: "Maintenance Services", href: "/services#maintenance" },
      { label: "Technical Support", href: "/contact" },
      { label: "Frequently Asked Questions", href: "/faq" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Fermi", href: "/about" },
      { label: "Our Projects", href: "/projects" },
      { label: "Our Services", href: "/services" },
      { label: "Get in Touch", href: "/contact" },
    ],
  },
];

const socialLinks = [
  { icon: FaFacebookF, label: "Facebook", href: "#" },
  { icon: FaInstagram, label: "Instagram", href: "#" },
  { icon: FaLinkedinIn, label: "LinkedIn", href: "#" },
  { icon: FaYoutube, label: "YouTube", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-dark px-5 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1600px]">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr_1fr] lg:gap-10 lg:py-16">
          {/* Company Information */}
          <div className="max-w-[320px]">
            <a href="/" className="mb-6 inline-flex items-center gap-3">
              <img
                src={Images.logo2}
                alt="Fermi Professional IT Solutions"
                className="h-12 w-auto object-contain"
              />

              <span className="flex flex-col">
                <span className="text-xl font-bold tracking-wide text-white">
                  FERMI
                </span>

                <span className="text-[10px] font-medium tracking-wider text-slate-400">
                  IT SOLUTIONS
                </span>
              </span>
            </a>

            <p className="max-w-[300px] text-sm leading-5 text-slate-400">
              Delivering dependable electrical, security and IT solutions for
              homes, businesses and industries.
            </p>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-5">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="text-slate-300 transition-colors duration-200 hover:text-brand-primary-light"
                  >
                    <Icon size={19} strokeWidth={1.8} />
                  </a>
                );
              })}
            </div>

            {/* Contact Details */}
            <div className="mt-7 space-y-3">
              <a
                href="tel:+256760271098"
                className="flex items-center gap-3 text-xs text-slate-300 transition-colors hover:text-white"
              >
                <Phone size={15} />
                +256 760 271 098
              </a>

              <a
                href="mailto:fermielectritech@gmail.com"
                className="flex items-center gap-3 text-xs text-slate-300 transition-colors hover:text-white"
              >
                <Mail size={15} />
                fermielectritech@gmail.com
              </a>
            </div>
          </div>

          {/* Navigation Groups */}
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-6 text-sm font-bold text-white">
                {group.title}
              </h3>

              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-sm text-slate-400 transition-colors duration-200 hover:text-brand-primary-light"
                    >
                      {link.label}

                      <ArrowUpRight
                        size={13}
                        className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col gap-5 border-t border-white/10 py-6 text-xs text-slate-300 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Fermi IT Solutions. All rights
            reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href="/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </a>

            <span className="text-slate-600">|</span>

            <a href="/terms" className="transition-colors hover:text-white">
              Terms of Use
            </a>

            <span className="text-slate-600">|</span>

            <a href="/sitemap" className="transition-colors hover:text-white">
              Sitemap
            </a>
          </div>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 transition-colors hover:text-brand-primary-light"
          >
            Contact Fermi
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
