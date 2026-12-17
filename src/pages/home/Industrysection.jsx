import { ArrowRight } from "lucide-react";

const industries = [
  {
    id: "commercial",
    title: "Commercial Services",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=90",
    position: "center",
  },
  {
    id: "industrial",
    title: "Industrial Services",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=90",
    position: "center",
  },
  {
    id: "healthcare",
    title: "Domestic Services",
    image:
      "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1400&q=90",
    position: "center",
  },
  {
    id: "retail",
    title: "Custome Solutions",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=90",
    position: "center",
  },
];

export default function IndustriesSection() {
  return (
    <section className="w-full pt-5 pb-5 overflow-hidden bg-[#F7F9FC]">
      {/* Section Heading */}
      <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-6 px-5 py-12 sm:px-8 sm:py-14 lg:flex-row lg:items-end lg:px-14">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-primary">
            Industry Solutions
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl lg:text-[42px]">
            Solutions Across Industries
          </h2>

          <p className="mt-3 text-sm leading-6 text-brand-gray sm:text-base">
            Reliable electrical, security and IT systems for different
            environments.
          </p>
        </div>

        <a
          href="/services"
          className="group inline-flex w-fit shrink-0 items-center gap-3 text-sm font-bold text-brand-primary transition-colors hover:text-brand-primary-dark"
        >
          View All Services
          <ArrowRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>
      </div>

      {/* Industry Image Panels */}
      <div
        className="
          flex h-[420px] w-full gap-1 overflow-x-auto
          snap-x snap-mandatory scroll-smooth
          scrollbar-hide
          sm:h-[480px]
          lg:h-[520px] lg:overflow-hidden
        "
      >
        {industries.map((industry, index) => (
          <a
            key={industry.id}
            href={`/services#${industry.id}`}
            className={`
              group relative isolate block h-full shrink-0
              w-[82vw] snap-center overflow-hidden
              sm:w-[65vw]
              lg:w-0 lg:min-w-0 lg:flex-1
              lg:hover:flex-[1.12]
              transition-[flex] duration-500 ease-in-out
              ${index === 0 ? "lg:flex-[1.35]" : ""}
            `}
            aria-label={`Explore Fermi solutions for ${industry.title}`}
          >
            {/* Background Image */}
            <img
              src={industry.image}
              alt={industry.title}
              loading="lazy"
              className="
                absolute inset-0 h-full w-full
                object-cover
                transition-transform duration-700 ease-out
                group-hover:scale-105
              "
              style={{ objectPosition: industry.position }}
            />

            {/* Image Overlay */}
            <div
              className="
                absolute inset-0
                bg-gradient-to-t
                from-brand-dark/90 via-brand-dark/10 to-brand-dark/5
                transition-colors duration-500
                group-hover:from-brand-dark/95
              "
            />

            {/* Hover Highlight */}
            <div
              className="
                pointer-events-none absolute inset-0
                border-2 border-transparent
                transition-colors duration-300
              "
            />

            {/* Industry Title */}
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-5 sm:p-6">
              <h3 className="text-base font-bold leading-snug text-white sm:text-lg">
                {industry.title}
              </h3>

              <ArrowRight
                size={19}
                className="
                  shrink-0 text-white
                  transition-transform duration-300
                  group-hover:translate-x-1
                "
              />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
