import { useState } from "react";

import {
  Camera,
  Fingerprint,
  Flame,
  Lightbulb,
  ThermometerSun,
  Network,
  Building2,
  Sun,
  ShieldCheck,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

// SERVICE CATEGORIES
const serviceCategories = [
  {
    id: "security",
    title: "Security",
    icon: Camera,
    description: "Improve property security with artificial eyes.",
    services: [
      "CCTV Camera Installation",
      "Electric Fence Installation",
      "GPS Tracker Installation",
      "Motion Sensor Installation",
    ],
    features: [
      "CCTV surveillance systems",
      "Perimeter security",
      "Vehicle tracking",
    ],
    image:
      "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: "access",
    title: "Access Control",
    icon: Fingerprint,
    description:
      "Control entry to buildings and properties through our systems.",
    services: ["Fingerprint Access Control", "Automatic Gate Installation"],
    features: [
      "Biometric access systems",
      "Automated gate systems",
      "Controlled entry solutions",
    ],
    image:
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: "fire",
    title: "Fire Detection",
    icon: Flame,
    description: "Protect property with fire detection and alarm systems.",
    services: ["Fire Alarm System Installation"],
    features: [
      "Fire alarm installation",
      "Fire detection systems",
      "Building safety systems",
    ],
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: "electrical",
    title: "Electrical",
    icon: Lightbulb,
    description:
      "Provide practical lighting installations for workspaces and homes.",
    services: [
      "Office Lighting Installation",
      "Compound Lighting Installation",
    ],
    features: ["Office lighting", "Outdoor lighting", "Compound illumination"],
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: "climate",
    title: "Climate/Water",
    icon: ThermometerSun,
    description: "Improve indoor comfort through AC and water heaters.",
    services: ["Air Conditioning Installation", "Water Heater Installation"],
    features: [
      "Air conditioning systems",
      "Water heater installation",
      "Indoor comfort solutions",
    ],
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: "networking",
    title: "Networking SetUp",
    icon: Network,
    description:
      "Connect offices and facilities through structured network installations.",
    services: ["Network Setup"],
    features: [
      "Network infrastructure",
      "Structured connectivity",
      "Office networking",
    ],
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: "transport",
    title: "Elevators/Escalators",
    icon: Building2,
    description: "Installation services for vertical transportation systems.",
    services: ["Elevator Installation", "Escalator Installation"],
    features: [
      "Elevator installation",
      "Escalator installation",
      "Building transportation systems",
    ],
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: "energy",
    title: "Energy Solutions",
    icon: Sun,
    description:
      "Make use of solar energy through installed solar panel systems.",
    services: ["Solar Panel Installation"],
    features: [
      "Solar panel installation",
      "Solar energy systems",
      "Solar system integration",
    ],
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=90",
  },
];

const ServicesShowcase = () => {
  const [activeCategory, setActiveCategory] = useState("security");

  const activeService = serviceCategories.find(
    (category) => category.id === activeCategory,
  );

  const ActiveIcon = activeService.icon;

  const otherServices = serviceCategories.filter(
    (category) => category.id !== activeCategory,
  );

  return (
    <section className="bg-white py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* SECTION LABEL */}
        <div className="mb-5 text-center">
          <p className="text-[11px] uppercase tracking-[0.22em] text-brand-primary sm:text-xs font-bold">
            Explore by Service
          </p>
        </div>

        {/* CATEGORY TABS */}
        <div className="mb-4 overflow-x-auto hide-scrollbar border-b border-brand-border">
          <div className="flex min-w-max items-stretch justify-between gap-1">
            {serviceCategories.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`group relative flex min-w-[115px] flex-1 flex-col items-center justify-center gap-1.5 px-2 pb-3 pt-1.5 text-center transition-colors sm:min-w-[130px] ${
                    isActive
                      ? "text-brand-primary"
                      : "text-slate-700 hover:text-brand-primary"
                  }`}
                >
                  <Icon
                    size={25}
                    strokeWidth={1.8}
                    className="transition-transform"
                  />

                  <span className="text-xs font-semibold sm:text-sm">
                    {category.title}
                  </span>

                  {isActive && (
                    <span className="absolute bottom-0 left-0 h-[3px] w-full bg-brand-primary" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* MAIN SHOWCASE */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {/* FEATURED SERVICE */}
          <div className="relative flex min-h-[440px] flex-col justify-end overflow-hidden bg-brand-dark sm:min-h-[480px] lg:min-h-[520px]">
            {/* BACKGROUND IMAGE */}
            <img
              key={activeService.id}
              src={activeService.image}
              alt={activeService.title}
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* IMAGE OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-transparent" />

            {/* FEATURED CONTENT */}
            <div className="relative z-10 p-5 text-white sm:p-6 lg:p-7">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md border border-white/20 bg-white/10">
                <ActiveIcon size={19} />
              </div>

              <h2 className="max-w-lg text-2xl font-bold leading-tight sm:text-3xl">
                {activeService.title}
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
                {activeService.description}
              </p>

              {/* FEATURE TAGS */}
              <div className="mt-4 flex flex-wrap gap-2">
                {activeService.features.map((feature) => (
                  <span
                    key={feature}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/10 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 sm:text-xs"
                  >
                    <ShieldCheck
                      size={13}
                      className="shrink-0 text-brand-primary-light"
                    />
                    {feature}
                  </span>
                ))}
              </div>

              {/* EXPLORE BUTTON */}
              <a
                href="/contact"
                className="mt-5 inline-flex items-center gap-2.5 rounded-md bg-brand-primary px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-primary-dark"
              >
                Explore Solution
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* OTHER SERVICE CATEGORIES */}
          <div className="flex min-w-0 flex-col border-t border-brand-border lg:border-t-0">
            {otherServices.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className="group flex min-h-[82px] w-full flex-1 items-stretch border-b border-brand-border text-left transition-colors hover:bg-brand-light sm:min-h-[88px]"
              >
                {/* THUMBNAIL */}
                <div className="w-[100px] shrink-0 overflow-hidden sm:w-[130px] lg:w-[150px]">
                  <img
                    src={category.image}
                    alt={category.title}
                    loading="lazy"
                    className="h-full min-h-[82px] w-full object-cover transition-transform duration-300 group-hover:scale-105 sm:min-h-[88px]"
                  />
                </div>

                {/* SERVICE INFORMATION */}
                <div className="flex min-w-0 flex-1 items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-brand-dark sm:text-base">
                      {category.title}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-brand-gray sm:text-sm">
                      {category.description}
                    </p>
                  </div>

                  <ChevronRight
                    size={17}
                    className="shrink-0 text-brand-muted transition-transform group-hover:translate-x-1 group-hover:text-brand-primary"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesShowcase;
