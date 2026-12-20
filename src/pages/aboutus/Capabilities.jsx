import { Network, Wrench, ShieldCheck, Headset } from "lucide-react";

const capabilities = [
  {
    id: 1,
    number: "01",
    title: "Technical Planning",
    description:
      "Understanding project requirements, assessing site conditions and planning practical electrical, security and IT solutions.",
    icon: Network,
  },
  {
    id: 2,
    number: "02",
    title: "Professional Installation",
    description:
      "Structured installation of electrical systems, CCTV cameras, fire alarms, access control and network infrastructure.",
    icon: Wrench,
  },
  {
    id: 3,
    number: "03",
    title: "Integration & Testing",
    description:
      "Configuring connected devices, integrating system components and testing installations to ensure dependable operation.",
    icon: ShieldCheck,
  },
  {
    id: 4,
    number: "04",
    title: "Technical Support",
    description:
      "Providing maintenance, troubleshooting and technical assistance to help clients keep their systems operating reliably.",
    icon: Headset,
  },
];

const IntegratedCapabilities = () => {
  
  return (
    <section className="relative overflow-hidden bg-brand-dark py-20 sm:py-24 lg:py-28">
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-brand-primary/10 blur-[120px]" />

      <div className="relative mx-auto w-full max-w-[1600px] px-6 sm:px-8 md:px-12 lg:px-16">
        {/* SECTION INTRODUCTION */}
        <div className="mx-auto max-w-[800px] text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.2em] text-brand-primary-light sm:text-sm">
            INTEGRATED CAPABILITIES
          </p>

          <h2 className="text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[45px]">
            One team from engineering to field support
          </h2>

          <p className="mx-auto mt-6 max-w-[800px] text-sm leading-6 text-slate-300 sm:text-base sm:leading-6">
            The most reliable security solution comes from connecting product
            knowledge, production discipline and the customer's real operating
            conditions.
          </p>
        </div>

        {/* CAPABILITY CARDS */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-4">
          {capabilities.map((capability) => {
            const Icon = capability.icon;

            return (
              <div
                key={capability.id}
                className="group flex min-h-[120px] flex-col rounded-md border border-white/10 bg-white/[0.06] p-3 transition-all duration-300  hover:border-brand-primary/40 hover:bg-white/[0.09] sm:p-6"
              >
                {/* ICON AND NUMBER */}
                <div className="mb-5 flex items-center justify-between">
                  <div className="text-brand-primary-light transition-transform duration-300 group-hover:scale-110">
                    <Icon size={34} strokeWidth={1.8} />
                  </div>

                  <span className="text-xs font-bold tracking-[0.2em] text-slate-500">
                    {capability.number}
                  </span>
                </div>

                {/* TITLE */}
                <h3 className="text-md font-bold leading-snug text-white sm:text-lg">
                  {capability.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-3 text-sm leading-5 text-slate-300 sm:text-sm sm:leading-5">
                  {capability.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default IntegratedCapabilities;
