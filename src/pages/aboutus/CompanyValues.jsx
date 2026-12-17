import { ShieldCheck, Settings, UsersRound } from "lucide-react";

const companyValues = [
  {
    id: 1,
    title: "Reliability First",
    description:
      "We prioritize safety, dependable installations and consistent system performance to deliver solutions our clients can rely on.",
    icon: ShieldCheck,
  },
  {
    id: 2,
    title: "Engineering with Purpose",
    description:
      "Every project begins with understanding the application, assessing requirements and selecting practical solutions that work.",
    icon: Settings,
  },
  {
    id: 3,
    title: "Partnership in Practice",
    description:
      "We work closely with our clients from initial consultation and planning through installation, testing and ongoing support.",
    icon: UsersRound,
  },
];

const CompanyValuesSection = () => {
  return (
    <section className="bg-brand-light py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-8 md:px-12 lg:px-16">
        {/* SECTION HEADING */}
        <div className="mx-auto max-w-[900px] text-center">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary sm:text-sm">
            WHAT GUIDES US
          </p>

          <h2 className="text-3xl font-bold leading-[1.15] tracking-tight text-brand-dark sm:text-4xl lg:text-[56px]">
            Driven by precision, guided by purpose.
          </h2>

          <p className="mx-auto mt-6 max-w-[800px] text-sm leading-7 text-brand-gray sm:text-base sm:leading-8">
            Our commitment is to deliver dependable electrical, security and IT
            solutions through professional workmanship, practical engineering
            and lasting client relationships.
          </p>
        </div>

        {/* COMPANY VALUES */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
          {companyValues.map((value, index) => {
            const Icon = value.icon;

            return (
              <div
                key={value.id}
                className="min-h-[320px] rounded-lg border border-brand-border bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-9"
              >
                {/* ICON */}
                <div
                  className={`mb-9 flex h-16 w-16 items-center justify-center rounded-full ${
                    index === 1
                      ? "bg-brand-primary text-white"
                      : "bg-brand-primary-soft text-brand-primary"
                  }`}
                >
                  <Icon size={29} strokeWidth={1.9} />
                </div>

                {/* TITLE */}
                <h3 className="text-xl font-bold tracking-tight text-brand-dark sm:text-2xl">
                  {value.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-5 text-sm leading-7 text-brand-gray sm:text-base sm:leading-[1.9]">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CompanyValuesSection;
