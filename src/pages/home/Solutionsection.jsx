
import { ShieldCheck, Clock3, Sun, Headset, ArrowRight } from "lucide-react";

import Images from "../../assets/images";


const solutions = [
  {
    id: 1,
    title: "CCTV camera installation",
    description: "Professional camera installation for property surveillance.",
    image: Images.cctvinstall,
    alt: "CCTV surveillance camera",
  },
  {
    id: 2,
    title: "Electric fence installation",
    description: "Perimeter electric fencing for property protection.",
    image: Images.FenceAndLights,
    alt: "Electric perimeter security",
  },
  {
    id: 3,
    title: "Intrusion & alarm systems",
    description: "Alarm systems for detecting unauthorized access.",
    image: Images.Intruderalarms,
    alt: "Intrusion alarm system",
  },
  {
    id: 4,
    title: "Motion setection sensors",
    description: "Motion sensors for security monitoring and detection.",
    image: Images.motionsensor,
    alt: "Motion detection sensor",
  },
  {
    id: 5,
    title: "Access control installation",
    description: "Biometric and electronic access control systems.",
    image: Images.AutomatedSmartDoor,
    alt: "Fingerprint access control system",
  },
  {
    id: 6,
    title: "Intercom installation",
    description: "Intercom systems for convenient communication and entry.",
    image: Images.intercom,
    alt: "Intercom installation",
  },
  {
    id: 7,
    title: "Automatic gate installation",
    description: "Automated gate systems for controlled property access.",
    image: Images.autogate,
    alt: "Automatic gate system",
  },
  {
    id: 8,
    title: "GPS tracking installation",
    description: "Vehicle GPS tracking and monitoring solutions.",
    image: Images.gps,
    alt: "GPS tracking installation",
  },
  {
    id: 9,
    title: "POS system installation",
    description: "Point-of-sale systems for business operations.",
    image: Images.WorkingRank,
    alt: "Point of sale system",
  },
  {
    id: 10,
    title: "Fire alarm systems",
    description: "Fire detection and alarm systems for building safety.",
    image: Images.controlpanel,
    alt: "Fire alarm control panel",
  },
  {
    id: 11,
    title: "Electrical installation",
    description: "Electrical installation for homes and businesses.",
    image: Images.Technician,
    alt: "Electrical installation",
  },
  {
    id: 12,
    title: "Office & compound lighting",
    description: "Indoor and outdoor lighting installation.",
    image: Images.SmartLights,
    alt: "Office and compound lighting",
  },
  {
    id: 13,
    title: "Air conditioning & refrigeration",
    description: "Air conditioning and refrigeration installation.",
    image: Images.Ac,
    alt: "Air conditioning installation",
  },
  {
    id: 14,
    title: "Elevator installation",
    description:
      "Elevator installation for residential and commercial buildings.",
    image: Images.elevator,
    alt: "Elevator installation",
  },
  {
    id: 15,
    title: "Escalator installation",
    description: "Escalator installation for buildings and facilities.",
    image: Images.Lifts,
    alt: "Escalator installation",
  },
  {
    id: 16,
    title: "Water heater installation",
    description: "Water heater installation for reliable hot water.",
    image: Images.heater,
    alt: "Water heater installation",
  },
  {
    id: 17,
    title: "Solar panel Installation",
    description: "Solar panel installation and system integration.",
    image: Images.solarresizing,
    alt: "Solar panel installation",
  },
  
  {
    id: 19,
    title: "Network (Wifi) Setup",
    description: "Network infrastructure and connectivity installation.",
    image: Images.WorkingRank,
    alt: "Network infrastructure installation",
  },
];


const benefits = [
  {
    title: "Professional Installation",
    description:
      "Careful system installation & configuration for dependable performance.",
    icon: ShieldCheck,
  },
  {
    title: "Reliable Performance",
    description:
      "Quality components and proper setup for consistent, long-term operation.",
    icon: Clock3,
  },
  {
    title: "Tailored Solutions",
    description:
      "Systems designed around your property, requirements and security needs.",
    icon: Sun,
  },
  {
    title: "Ongoing Support",
    description:
      "Technical assistance, maintenance and support whenever you need it.",
    icon: Headset,
  },
];

export default function SolutionsSection() {
  const marqueeSolutions = [...solutions, ...solutions];

  return (
    <section className="overflow-hidden bg-brand-light px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-[1600px]">

        {/* SECTION HEADING */}
        <div className="mb-10 text-center sm:mb-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary sm:text-sm">
            Our Solutions
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl lg:text-[42px]">
            Integrated Systems for Every Environment
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-brand-gray">
            From security and fire protection to networking and automation, we
            install and integrate reliable technology systems that help protect
            people, property and operations.
          </p>
        </div>

        {/* VIEW ALL SERVICES - LEFT ALIGNED */}
        <div className="mb-5 flex justify-start">
          <a
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary transition-colors duration-300 hover:text-brand-primary-dark"
          >
            View All Services
            <ArrowRight size={18} />
          </a>
        </div>

        {/* MOVING SOLUTIONS MARQUEE */}
        <div className="solutions-marquee relative w-full overflow-hidden">
          <div className="solutions-track flex w-max gap-5">
            {marqueeSolutions.map((solution, index) => (
              <article
                key={`${solution.id}-${index}`}
                aria-hidden={index >= solutions.length}
                className="group w-[260px] shrink-0 overflow-hidden rounded-sm bg-white sm:w-[220px] lg:w-[250px]"
              >
                <div className="h-40 overflow-hidden bg-brand-border">
                  <img
                    src={solution.image}
                    alt={solution.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500"
                  />
                </div>

                <div className="px-4 py-4 text-center">
                  <h3 className="mb-2 text-base font-semibold leading-snug text-brand-dark text-left">
                    {solution.title}
                  </h3>

                  <p className="text-sm leading-5 text-brand-gray text-left">
                    {solution.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* BENEFITS STRIP */}
        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-lg bg-brand-primary sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className={`flex min-h-[130px] items-center gap-5 px-6 py-7 sm:px-7 ${
                  index !== 3
                    ? "border-b border-white/15 lg:border-b-0 lg:border-r"
                    : ""
                } ${
                  index === 0 || index === 1
                    ? "sm:border-r sm:border-white/15 lg:border-r"
                    : ""
                }`}
              >
                <div className="shrink-0 text-white">
                  <Icon size={48} strokeWidth={1.8} />
                </div>

                <div>
                  <h3 className="mb-1 text-base font-bold text-white">
                    {benefit.title}
                  </h3>

                  <p className="text-sm leading-[1.6] text-white/80">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
