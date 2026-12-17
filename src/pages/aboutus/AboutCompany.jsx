import { UsersRound, Globe, Layers3, Building2 } from "lucide-react";

const companyFeatures = [
  {
    id: 1,
    value: "5+",
    title: "Years of Experience",
    icon: UsersRound,
  },
  {
    id: 2,
    value: "10+",
    title: "Cities Served",
    icon: Globe,
  },
  {
    id: 3,
    value: "1000+",
    title: "Product Models",
    icon: Layers3,
  },
  {
    id: 4,
    value: "1k+",
    title: "Customers Supported",
    icon: Building2,
  },
];

const AboutCompanySection = () => {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-10 px-6 sm:px-8 md:px-12 lg:grid-cols-2 lg:gap-12 lg:px-16">
        {/* LEFT: IMAGE PANEL */}
        <div className="relative min-h-[400px] overflow-hidden rounded-lg sm:min-h-[480px] lg:min-h-[500px]">
          {/* Background Image */}
          <img
            src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=90"
            alt="Electrical engineering and technical installation work"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/30 to-transparent" />

          {/* Image Content */}
          <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 lg:p-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-brand-primary-light sm:text-sm">
              QUALITY-FOCUSED INSTALLATIONS
            </p>

            <h3 className="max-w-[480px] text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
              Built for reliable performance and lasting confidence.
            </h3>
          </div>
        </div>

        {/* RIGHT: COMPANY INFORMATION */}
        <div className="flex flex-col">
          {/* Section Label */}
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-brand-primary sm:text-sm">
            OUR COMPANY
          </p>

          {/* Heading */}
          <h2 className="max-w-[550px] text-4xl font-bold leading-[1.15] tracking-tight text-brand-dark sm:text-4xl lg:text-[40px]">
            Focused On Reliable Electrical & Security Solutions
          </h2>

          {/* Description */}
          <div className="mt-6 space-y-4 text-sm leading-5 text-brand-gray sm:text-base sm:leading-6">
            <p>
              For over 5 years Fermi has been providing electrical, security and
              information technology services for residential, commercial and
              industrial environments.
            </p>

            <p>
              Our work brings together professional installation, system
              integration and technical expertise. We focus on practical
              solutions that improve safety, connectivity and operational
              reliability.
            </p>
          </div>

          {/* COMPANY STATISTICS */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-2">
            {companyFeatures.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.id}
                  className="flex min-h-[120px] flex-col items-center justify-center rounded-sm border border-brand-border bg-brand-light/70 px-4 py-5 text-center"
                >
                  {/* Icon */}
                  <div className="mb-3 text-brand-primary">
                    <Icon size={26} strokeWidth={1.8} />
                  </div>

                  {/* Statistic */}
                  <h3 className="text-3xl font-bold text-brand-dark">
                    {feature.value}
                  </h3>

                  {/* Label */}
                  <p className="mt-2 text-sm text-brand-gray sm:text-base">
                    {feature.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCompanySection;
