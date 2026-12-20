import {
  Factory,
  Building2,
  House,
  GraduationCap,
  Hospital,
  Store,
} from "lucide-react";

const industries = [
  {
    id: 1,
    title: "Industrial Facilities",
    description:
      "Electrical installations, CCTV surveillance, fire detection and network infrastructure for industrial operations.",
    icon: Factory,
  },
  {
    id: 2,
    title: "Commercial Buildings",
    description:
      "Integrated security, access control, electrical and IT solutions for offices and business premises.",
    icon: Building2,
  },
  {
    id: 3,
    title: "Residential Properties",
    description:
      "Reliable home electrical installations, CCTV cameras, alarm systems and smart security solutions.",
    icon: House,
  },
  {
    id: 4,
    title: "Educational Institutions",
    description:
      "Security systems, fire alarms, structured networking and electrical installations for learning environments.",
    icon: GraduationCap,
  },
  {
    id: 5,
    title: "Healthcare Facilities",
    description:
      "Dependable electrical infrastructure, surveillance, access control and network installations.",
    icon: Hospital,
  },
  {
    id: 6,
    title: "Retail & Hospitality",
    description:
      "Security, electrical and networking solutions for shops, hotels, restaurants and other customer-facing spaces.",
    icon: Store,
  },
];

const IndustriesWeServe = () => {
  return (
    <section className="bg--brand-primary-soft py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-8 md:px-12 lg:px-16">
        {/* SECTION INTRODUCTION */}
        <div className="mx-auto max-w-[900px] text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.2em] text-brand-primary sm:text-sm">
            INDUSTRIES WE SERVE
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl lg:text-[45px]">
            Reliable solutions across diverse environments
          </h2>

          <p className="mx-auto mt-6 max-w-[800px] text-sm leading-6 text-brand-gray sm:text-base sm:leading-6">
            We deliver tailored solutions designed to meet the unique needs of
            homes, businesses and industrial environments
          </p>
        </div>

        {/* INDUSTRY CARDS */}
        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-lg border border-brand-border sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {industries.map((industry, index) => {
            const Icon = industry.icon;

            return (
              <div
                key={industry.id}
                className={`group min-h-[100px] bg-white px-2 py-2 transition-colors duration-300 hover:bg-brand-light/70 sm:px-8 sm:py-9 ${
                  index % 3 !== 2 ? "lg:border-r lg:border-brand-border" : ""
                } ${index < 3 ? "lg:border-b lg:border-brand-border" : ""} ${
                  index % 2 === 0
                    ? "sm:border-r sm:border-brand-border lg:border-r"
                    : ""
                } ${
                  index < 4
                    ? "sm:border-b sm:border-brand-border lg:border-b-0"
                    : ""
                }`}
              >
                {/* ICON */}
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full text-brand-primary transition-colors duration-300 group-hover:bg-brand-primary group-hover:text-white">
                  <Icon size={20} strokeWidth={1.9} />
                </div>

                {/* TITLE */}
                <h3 className="text-lg font-bold tracking-tight text-brand-dark sm:text-xl">
                  {industry.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-4 max-w-[300px] text-sm leading-6 text-brand-gray">
                  {industry.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default IndustriesWeServe;
