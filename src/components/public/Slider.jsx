
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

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
    title: "Building Connections,",
    highlight: "Enabling Possibilities.",
    description:
      "Reliable networking, structured cabling and IT infrastructure solutions that keep your systems connected and working efficiently.",
    buttonText: "Discover IT Solutions",
    buttonLink: "/services",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=2000&q=90",
  },
];

// COMPANY STATISTICS
const companyStatistics = ["5+ YEARS", "10+ CITIES", "1,000+ MODELS"];

function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  };

  const previousSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + heroSlides.length) % heroSlides.length
    );
  };

  // AUTOMATIC SLIDE ROTATION
  useEffect(() => {
    const sliderInterval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 7000);

    return () => clearInterval(sliderInterval);
  }, []);

  return (
    <section className="relative isolate h-[620px] min-h-[560px] max-h-[760px] w-full min-w-0 overflow-hidden bg-brand-dark text-white sm:h-[680px] lg:h-[720px]">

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
            <div className="relative z-10 mx-auto flex h-full w-full max-w-[1200px] items-center px-6 pb-14 pt-10 sm:px-8 md:px-10 lg:px-10">
              <div className="w-full max-w-[800px]">

                {/* BADGE */}
                <div className="mb-6 inline-flex max-w-full border border-brand-primary/40 bg-brand-dark-secondary/80 px-3 py-1.5 sm:mb-6 sm:px-4">
                  <span className="text-[10px] font-semibold tracking-[0.12em] text-brand-primary-light sm:text-xs">
                    {slide.badge}
                  </span>
                </div>

                {/* HEADLINE */}
                <h1 className="mb-6 max-w-[800px] font-arial text-[36px] font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[60px]">
                  <span className="block">{slide.title}</span>
                  <span className="block font-light">{slide.highlight}</span>
                </h1>

                {/* DESCRIPTION */}
                <p className="mb-6 max-w-[600px] text-sm font-normal leading-5 text-white sm:text-base sm:leading-6 md:text-lg">
                  {slide.description}
                </p>

                {/* COMPANY STATISTICS */}
                <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-7">
                  {companyStatistics.map((stat) => (
                    <span
                      key={stat}
                      className="text-[10px] font-semibold tracking-[0.1em] text-slate-300 sm:text-xs"
                    >
                      {stat}
                    </span>
                  ))}
                </div>

                {/* CALL TO ACTION */}
                <a
                  href={slide.buttonLink}
                  className="inline-flex items-center gap-2.5 rounded-sm bg-brand-primary px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-brand-primary-dark sm:px-5 sm:py-3.5 sm:text-sm"
                >
                  {slide.buttonText}
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* PREVIOUS */}
      <button
        type="button"
        onClick={previousSlide}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-brand-dark/60 text-white transition-colors hover:border-brand-primary hover:bg-brand-primary sm:left-5 sm:h-11 sm:w-11 md:left-8 md:h-12 md:w-12"
      >
        <ArrowLeft size={19} />
      </button>

      {/* NEXT */}
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-brand-dark/60 text-white transition-colors hover:border-brand-primary hover:bg-brand-primary sm:right-5 sm:h-11 sm:w-11 md:right-8 md:h-12 md:w-12"
      >
        <ArrowRight size={19} />
      </button>

      {/* SLIDE INDICATORS */}
      <div className="absolute bottom-7 left-6 z-30 flex items-center gap-3 sm:left-8 md:left-12 lg:left-16">

        <span className="text-xs font-bold text-brand-primary-light">
          {String(activeSlide + 1).padStart(2, "0")}
        </span>

        {/* DOTS */}
        <div className="flex items-center gap-2">
          {heroSlides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeSlide === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeSlide === index
                  ? "w-8 bg-brand-primary"
                  : "w-2 bg-white/50 hover:bg-white"
              }`}
            />
          ))}
        </div>

        <span className="text-xs font-semibold text-slate-400">
          {String(heroSlides.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}

export default HeroSlider;
