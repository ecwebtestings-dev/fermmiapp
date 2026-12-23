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
} from "lucide-react";

import Images from "../../assets/images";

// SERVICE CATEGORIES


const serviceCategories = [
  {
    id: "security",
    title: "Security Systems",
    icon: Camera,
    description:
      "Reliable security and surveillance systems for your property.",
    services: [
      "CCTV Camera Installation",
      "Intrusion Alarm Installation",
      "Alarm System Installation",
      "Motion Detection Sensor Installation",
      "Electric Fence Installation",
      "GPS Tracking Installation",
    ],
    features: [
      "CCTV surveillance systems",
      "Intrusion detection",
      "Motion detection sensors",
      "GPS vehicle tracking",
    ],
    image: Images.securitycameras,
  },
  {
    id: "access",
    title: "Access Control",
    icon: Fingerprint,
    description:
      "Reliable access control, intercom and automated gate systems.",
    services: [
      "Fingerprint Access Control Installation",
      "Access Control Installation",
      "Intercom Installation",
      "Automatic Gate Installation",
    ],
    features: [
      "Biometric access systems",
      "Intercom communication",
      "Automated gate systems",
      "Controlled entry solutions",
    ],
    image: Images.AutomatedSmartDoor,
  },
  {
    id: "fire",
    title: "Fire Detection",
    icon: Flame,
    description: "Fire detection and alarm systems for building safety.",
    services: [
      "Fire Alarm System Installation",
      "Fire Detection System Installation",
    ],
    features: [
      "Fire detection systems",
      "Fire alarm installation",
      "Building safety systems",
    ],
    image: Images.Firesmokesensor,
  },
  {
    id: "electrical",
    title: "Electrical Installation",
    icon: Lightbulb,
    description: "Professional electrical and lighting installations.",
    services: [
      "Electrical Installation",
      "Office Lighting Installation",
      "Compound Lighting Installation",
    ],
    features: [
      "Electrical installations",
      "Office lighting",
      "Outdoor and compound lighting",
    ],
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: "climate",
    title: "Air Conditioning",
    icon: ThermometerSun,
    description: "Air conditioning and refrigeration installation services.",
    services: ["Air Conditioning Installation", "Refrigeration Services"],
    features: [
      "Air conditioning systems",
      "Refrigeration solutions",
      "Indoor climate comfort",
    ],
    image: Images.Ac,
  },
  {
    id: "networking",
    title: "Networking & POS",
    icon: Network,
    description: "Network infrastructure and point-of-sale installations.",
    services: ["LAN and WAN Setup", "Point of Sale (POS) System Installation"],
    features: [
      "LAN and WAN networking",
      "Network infrastructure",
      "POS system installation",
    ],
    image: Images.Technician,
  },
  {
    id: "transport",
    title: "Elevators & Escalators",
    icon: Building2,
    description: "Professional elevator and escalator installation services.",
    services: ["Elevator Installation", "Escalator Installation"],
    features: [
      "Elevator installation",
      "Escalator installation",
      "Building transportation systems",
    ],
    image: Images.Lifts,
  },
  {
    id: "energy",
    title: "Solar & Water Heating",
    icon: Sun,
    description: "Solar installations and water heating solutions.",
    services: [
      "Solar Panel Installation",
      "Solar System Sizing and Installation",
      "Solar Water Heater Installation",
    ],
    features: [
      "Solar panel installation",
      "Solar system sizing",
      "Solar water heating",
    ],
    image: Images.Technician,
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
    <section className="bg-white py-10 sm:py-12 lg:py-14">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* SECTION LABEL */}
        <div className="mb-6 text-center sm:mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
            Explore by Service
          </p>
        </div>

        {/* CATEGORY TABS */}
        <div className="mb-5 overflow-x-auto border-b border-brand-border hide-scrollbar">
          <div className="flex min-w-max items-stretch justify-between gap-1">
            {serviceCategories.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isActive}
                  className={`group relative flex min-w-[110px] flex-1 flex-col items-center justify-center gap-2 px-3 pb-3 pt-2 text-center transition-colors sm:min-w-[125px] ${
                    isActive
                      ? "text-brand-primary"
                      : "text-slate-600 hover:text-brand-primary"
                  }`}
                >
                  <Icon
                    size={24}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5"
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
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
          {/* FEATURED SERVICE */}
          <div className="relative flex min-h-[400px] flex-col justify-end overflow-hidden bg-brand-dark sm:min-h-[460px] lg:min-h-[540px]">
            {/* FEATURED IMAGE */}
            <img
              key={activeService.id}
              src={activeService.image}
              alt={activeService.title}
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* IMAGE OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/75 to-brand-dark/10" />

            {/* FEATURED CONTENT */}
            <div className="relative z-10 p-5 text-white sm:p-7 lg:p-8">
              {/* SERVICE ICON */}
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md border border-white/20 bg-white/10">
                <ActiveIcon size={21} strokeWidth={1.8} />
              </div>

              <h2 className="max-w-lg text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                {activeService.title}
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                {activeService.description}
              </p>

              {/* FEATURE TAGS */}
              <div className="mt-5 flex flex-wrap gap-2">
                {activeService.features.map((feature) => (
                  <span
                    key={feature}
                    className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3 py-2 text-[11px] font-medium text-slate-100 sm:text-xs"
                  >
                    <ShieldCheck
                      size={14}
                      className="shrink-0 text-brand-primary-light"
                    />
                    {feature}
                  </span>
                ))}
              </div>

              {/* EXPLORE BUTTON */}
              <a
                href="/appointments"
                className="mt-6 inline-flex items-center gap-2.5 rounded-md bg-brand-primary px-4 py-3 text-sm font-bold text-white transition-colors duration-300 hover:bg-brand-primary-dark"
              >
                Explore Solution
                <ArrowRight size={17} />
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
                aria-pressed={false}
                className="group flex min-h-[90px] w-full flex-1 items-stretch border-b border-brand-border text-left transition-colors duration-300 hover:bg-brand-light sm:min-h-[100px]"
              >
                {/* FIXED THUMBNAIL SIZE */}
                <div className="h-[90px] w-[105px] shrink-0 overflow-hidden bg-brand-light sm:h-[100px] sm:w-[135px] lg:w-[145px]">
                  <img
                    src={category.image}
                    alt={category.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* SERVICE INFORMATION */}
                <div className="flex min-w-0 flex-1 items-center justify-between gap-2 px-3 py-3 sm:px-4">
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold leading-snug text-brand-dark sm:text-base">
                      {category.title}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-xs leading-3 text-brand-gray sm:text-sm">
                      {category.description}
                    </p>
                  </div>

                  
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
