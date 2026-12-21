import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";

import Images from "../../assets/images";

// NAVIGATION LINKS
const navigationLinks = [
  { name: "Home", link: "/" },
  { name: "Services", link: "/services" },
  { name: "Projects", link: "/projects" },
  { name: "About Us", link: "/about" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);

  // HEADER SCROLL EFFECT
  useEffect(() => {
    let previousScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setScrolled(currentScrollY > 40);

      // Always show header at the top.
      if (currentScrollY <= 40) {
        setVisible(true);
      }
      // Scrolling down: hide header.
      else if (currentScrollY > previousScrollY) {
        setVisible(false);
      }
      // Scrolling up: show header.
      else if (currentScrollY < previousScrollY) {
        setVisible(true);
      }

      previousScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // KEEP HEADER VISIBLE WHEN MOBILE MENU IS OPEN
  useEffect(() => {
    if (menuOpen) {
      setVisible(true);
    }
  }, [menuOpen]);

  // CLOSE MOBILE MENU WHEN NAVIGATING
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        visible || menuOpen ? "translate-y-0" : "-translate-y-full"
      } ${
        scrolled
          ? " bg-white shadow-sm"
          :  "shadow-sm backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex h-[70px] max-w-[1400px] items-center justify-between px-5 sm:px-8 md:px-12 lg:px-16">
        {/* LOGO */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-3"
        >
          <img
            src={Images.favicon}
            alt="Fermi Logo"
            className="h-10 w-auto object-contain"
          />

          <span
            className={`flex flex-col transition-colors duration-300 ${
              scrolled ? "text-brand-dark" : "text-white"
            }`}
          >
            <span className="text-lg font-bold tracking-wide">FERMI</span>

            <span className="text-[8px] font-medium tracking-wider">
              SECURITY & IT SOLUTIONS
            </span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navigationLinks.map((item) => (
            <Link
              key={item.name}
              to={item.link}
              className={`text-sm font-semibold transition-colors hover:text-brand-primary ${
                scrolled ? "text-brand-dark" : "text-white"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* APPOINTMENT BUTTON */}
        <Link
          to="/appointments"
          className="hidden items-center gap-2 rounded-sm bg-brand-primary px-5 py-3 text-sm font-semibold text-white hover:bg-brand-primary-dark md:flex"
        >
          Book Appointment
          <ArrowUpRight size={17} />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          className={`p-2 lg:hidden ${
            scrolled ? "text-brand-dark" : "text-white"
          }`}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="border-t border-brand-border bg-white px-6 py-6 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-5">
            {navigationLinks.map((item) => (
              <Link
                key={item.name}
                to={item.link}
                onClick={closeMenu}
                className="text-sm font-semibold text-brand-dark hover:text-brand-primary"
              >
                {item.name}
              </Link>
            ))}

            <Link
              to="/appointments"
              onClick={closeMenu}
              className="mt-2 flex items-center justify-center gap-2 rounded-sm bg-brand-primary px-5 py-3 text-sm font-semibold text-white"
            >
              Book Appointment
              <ArrowUpRight size={17} />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
