import { useEffect, useState } from "react";

import { ArrowLeft, ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";

import Images from "../../assets/images";

// HERO SLIDES
const heroSlides = [
  {
    id: 1,
    badge: "ELECTRICAL ENGINEERING SOLUTIONS",
    title: "Powering Your World.",
    highlight: "Safely and Reliably.",
    description:
      "Professional electrical installations, maintenance and repair services designed to deliver safe and dependable power solutions.",
    buttonText: "Explore Our Services",
    buttonLink: "/services",
    image:
      "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=2000&q=90",
  },
  {
    id: 2,
    badge: "ADVANCED SECURITY SOLUTIONS",
    title: "Protecting What",
    highlight: "Matters Most.",
    description:
      "Modern CCTV surveillance, access control and security systems designed to protect your property, people and valuable assets.",
    buttonText: "Explore Security Solutions",
    buttonLink: "/services",
    image:
      "https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=2000&q=90",
  },
  {
    id: 3,
    badge: "INFORMATION TECHNOLOGY SOLUTIONS",
    title: "Building Connections.",
    highlight: "Enabling Possibilities.",
    description:
      "Reliable networking, structured cabling and IT infrastructure solutions that keep your systems connected and working efficiently.",
    buttonText: "Discover IT Solutions",
    buttonLink: "/services",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=2000&q=90",
  },
];

// NAVIGATION LINKS
const navigationLinks = [
  { name: "Home", link: "/" },
  { name: "Services", link: "/services" },
  { name: "Projects", link: "/projects" },
  { name: "About Us", link: "/about" },
  { name: "Contact", link: "/contact" },
];

// COMMON COMPANY STATISTICS
const companyStatistics = ["5+ YEARS", "10+ CITIES", "1,000+ MODELS"];

function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // NEXT SLIDE
  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  };

  // PREVIOUS SLIDE
  const previousSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + heroSlides.length) % heroSlides.length,
    );
  };

  // HEADER SCROLL EFFECT
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // AUTOMATIC SLIDE ROTATION
  useEffect(() => {
    const sliderInterval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 7000);

    return () => clearInterval(sliderInterval);
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-colors duration-300 ${
          scrolled ? "bg-white shadow-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[82px] max-w-[1600px] items-center justify-between px-5 sm:px-8 md:px-12 lg:px-16">
          {/* LOGO */}
          <a href="/" className="flex shrink-0 items-center gap-3">
            <img
              src={Images.logo2}
              alt="Fermi Logo"
              className="h-11 w-auto object-contain"
            />

            <span
              className={`flex flex-col transition-colors duration-300 ${
                scrolled ? "text-brand-dark" : "text-white"
              }`}
            >
              <span className="text-xl font-bold tracking-wide">
                FERMI
              </span>

              <span className="text-[10px] font-medium tracking-wider">
                PROFESSIONAL IT SOLUTIONS
              </span>
            </span>
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navigationLinks.map((item) => (
              <a
                key={item.name}
                href={item.link}
                className={`text-sm font-semibold transition-colors hover:text-brand-primary ${
                  scrolled ? "text-brand-dark" : "text-white"
                }`}
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* APPOINTMENT BUTTON */}
          <a
            href="/appointments"
            className="hidden items-center gap-2 rounded-sm bg-brand-primary px-5 py-3 text-sm font-semibold text-white hover:bg-brand-primary-dark md:flex"
          >
            Book Appointment
            <ArrowUpRight size={17} />
          </a>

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
                <a
                  key={item.name}
                  href={item.link}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-semibold text-brand-dark hover:text-brand-primary"
                >
                  {item.name}
                </a>
              ))}

              <a
                href="/appointments"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-sm bg-brand-primary px-5 py-3 text-sm font-semibold text-white"
              >
                Book Appointment
                <ArrowUpRight size={17} />
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* ==========================================
          HERO SLIDER
      ========================================== */}

      <section className="relative isolate h-[100svh] min-h-[700px] max-h-[1000px] w-full min-w-0 overflow-hidden bg-brand-dark text-white">
        {/* SLIDE TRACK */}

        <div
          className="flex h-full w-full min-w-0 transition-transform duration-700 ease-in-out"
          style={{
            transform: `translate3d(-${activeSlide * 100}%, 0, 0)`,
          }}
        >
          {heroSlides.map((slide) => (
            <article
              key={slide.id}
              className="relative box-border h-full w-full min-w-0 flex-[0_0_100%] overflow-hidden bg-cover bg-center"
              style={{
                backgroundImage: `url(${slide.image})`,
              }}
            >
              {/* DARK OVERLAY */}
              <div className="absolute inset-0 bg-brand-dark/75" />

              {/* SLIDE CONTENT */}
              <div className="relative z-10 mx-auto flex h-full w-full max-w-[1600px] items-center px-6 pb-24 pt-28 sm:px-8 md:px-12 lg:px-16">
                <div className="w-full max-w-[850px]">
                  {/* BADGE */}
                  <div className="mb-6 inline-flex max-w-full border border-brand-primary/40 bg-brand-dark-secondary/80 px-3 py-2 sm:mb-8 sm:px-4 sm:py-2.5">
                    <span className="text-[10px] font-bold tracking-[0.14em] text-brand-primary-light sm:text-xs md:text-sm">
                      {slide.badge}
                    </span>
                  </div>

                  {/* HEADLINE */}
                  <h1 className="texy-font-oswald mb-6 max-w-[850px] text-[40px] font-bold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[76px]">
                    <span className="block">{slide.title}</span>

                    <span className="block">{slide.highlight}</span>
                  </h1>

                  {/* DESCRIPTION */}
                  <p className="mb-7 max-w-[650px] text-[15px] font-normal leading-7 text-slate-300 sm:text-base sm:leading-8 md:text-lg md:leading-9">
                    {slide.description}
                  </p>

                  {/* COMPANY STATISTICS */}
                  <div className="mb-8 flex flex-wrap items-center gap-x-7 gap-y-3 sm:gap-x-9">
                    {companyStatistics.map((stat) => (
                      <span
                        key={stat}
                        className="text-[10px] font-bold tracking-[0.12em] text-slate-300 sm:text-xs md:text-sm"
                      >
                        {stat}
                      </span>
                    ))}
                  </div>

                  {/* CALL TO ACTION */}
                  <a
                    href={slide.buttonLink}
                    className="inline-flex items-center gap-4 rounded-sm bg-brand-primary px-5 py-3.5 text-xs font-semibold text-white hover:bg-brand-primary-dark sm:px-6 sm:py-4 sm:text-sm"
                  >
                    {slide.buttonText}
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* ==========================================
            SLIDE NAVIGATION ARROWS
        ========================================== */}

        {/* PREVIOUS */}
        <button
          type="button"
          onClick={previousSlide}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-brand-dark/60 text-white transition-colors hover:border-brand-primary hover:bg-brand-primary sm:left-5 sm:h-12 sm:w-12 md:left-10 md:h-14 md:w-14"
        >
          <ArrowLeft size={20} />
        </button>

        {/* NEXT */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-brand-dark/60 text-white transition-colors hover:border-brand-primary hover:bg-brand-primary sm:right-5 sm:h-12 sm:w-12 md:right-10 md:h-14 md:w-14"
        >
          <ArrowRight size={20} />
        </button>

        <div className="absolute bottom-8 left-6 z-30 flex items-center gap-4 sm:left-8 md:bottom-10 md:left-12 lg:left-16">
          {/* CURRENT SLIDE */}
          <span className="text-xs font-bold text-brand-primary-light sm:text-sm">
            {String(activeSlide + 1).padStart(2, "0")}
          </span>

          {/* DOTS */}
          <div className="flex items-center gap-2.5">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={activeSlide === index ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeSlide === index
                    ? "w-10 bg-brand-primary"
                    : "w-2 bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>

          {/* TOTAL SLIDES */}
          <span className="text-xs font-semibold text-slate-400 sm:text-sm">
            {String(heroSlides.length).padStart(2, "0")}
          </span>
        </div>
      </section>
    </>
  );
}

export default HeroSlider;
