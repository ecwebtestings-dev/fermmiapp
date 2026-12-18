import { ShieldCheck, Clock3, Sun, Headset, ArrowRight } from "lucide-react";

import Images from "../../assets/images";

const solutions = [
  {
    id: 1,
    title: "CCTV Surveillance",
    description: "Camera installation for property monitoring and protection.",
    image: Images.cctvcamera,
    alt: "Installed CCTV surveillance camera",
  },
  {
    id: 2,
    title: "Fire Detection & Alarms",
    description: "Early fire detection and emergency warning systems.",
    image: Images.firealarm,
    alt: "Fire detection and alarm installation",
  },
  {
    id: 3,
    title: "Access Control Systems",
    description: "Secure entry using biometric and electronic technologies.",
    image: Images.smartdoor,
    alt: "Electronic access control installation",
  },
  {
    id: 4,
    title: "Intruder Alarm Systems",
    description: "Intrusion detection systems for improved property security.",
    image: Images.firealarm,
    alt: "Intruder alarm system",
  },
  {
    id: 5,
    title: "Network Infrastructure",
    description:
      "Structured cabling and reliable network connectivity installations.",
    image: Images.netrag,
    alt: "Network infrastructure installation",
  },
  {
    id: 6,
    title: "Smart Building Systems",
    description: "Integrated automation for convenient building management.",
    image: Images.cctvcamera,
    alt: "Smart building automation system",
  },
];

const benefits = [
  {
    title: "Professional Installation",
    description:
      "Careful system installation, configuration and testing for dependable performance.",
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
  // Duplicate the cards to create a seamless marquee loop.
  const marqueeSolutions = [...solutions, ...solutions];

  return (
    <section className="overflow-hidden bg-brand-light px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-[1600px]">
        {/* Section Heading */}
        <div className="mb-12 text-center sm:mb-14">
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

        {/* Moving Solutions Marquee */}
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
                  <h3 className="mb-2 text-base font-semibold leading-snug text-brand-dark">
                    {solution.title}
                  </h3>

                  <p className="text-sm leading-5 text-brand-gray">
                    {solution.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* View All Services */}
        <div className="mt-9 flex justify-center">
          <a
            href="/services"
            className="inline-flex items-center gap-3 rounded-sm bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-primary-dark"
          >
            View All Services
            <ArrowRight size={18} />
          </a>
        </div>

        {/* Benefits Strip */}
        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-lg bg-brand-primary sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className={`flex min-h-[180px] items-center gap-5 px-6 py-8 sm:px-7 ${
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
                  <h3 className="mb-2 text-base font-bold text-white">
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
