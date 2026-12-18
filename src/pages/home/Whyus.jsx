import {
  ShieldCheck,
  Settings2,
  Clock3,
  Headset,
  Shield,
  Workflow,
  Wrench,
} from "lucide-react";

const reasons = [
  {
    title: "Quality Workmanship",
    description:
      "Careful installations, proper system configuration and thorough testing to deliver dependable results.",
    icon: ShieldCheck,
  },
  {
    title: "Application-Led Solutions",
    description:
      "We assess your requirements and recommend systems suited to your property, environment and needs.",
    icon: Settings2,
  },
  {
    title: "Reliable Project Delivery",
    description:
      "A structured approach to planning, installation and system handover, with attention to detail.",
    icon: Clock3,
  },
  {
    title: "Ongoing Technical Support",
    description:
      "Technical assistance, maintenance and troubleshooting to help keep your installed systems working.",
    icon: Headset,
  },
];

const strengths = [
  {
    label: "Safety-focused work",
    icon: Shield,
  },
  {
    label: "Connected systems",
    icon: Workflow,
  },
  {
    label: "Customer assistance",
    icon: Wrench,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-brand-dark px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8 lg:py-28">
      {/* Background Accent */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-brand-primary/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* Left Content */}
        <div>
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-primary-light sm:mb-5 sm:text-xs sm:tracking-[0.22em] sm:text-sm">
            Why Choose Fermi
          </p>

          <h2 className="max-w-[650px] text-2xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[50px]">
            Engineering solutions built around your needs.
          </h2>

          <p className="mt-4 max-w-[560px] text-[13px] leading-5 text-slate-400 sm:mt-7 sm:text-base sm:leading-6">
            Successful installations require more than equipment. They require
            proper planning, technical expertise and attention to detail. Fermi
            brings these solutions together.
          </p>

          {/* Strengths with Icons */}
          <div className="mt-7 grid grid-cols-3 border-y border-white/10 py-5 sm:mt-10 sm:py-7">
            {strengths.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className={`flex flex-col items-center px-1.5 text-center sm:px-4 ${
                    index !== 2 ? "border-r border-white/10" : ""
                  }`}
                >
                  <Icon
                    size={24}
                    strokeWidth={1.7}
                    className="text-brand-primary-light sm:h-[30px] sm:w-[30px]"
                  />

                  <p className="mt-2 text-[8px] font-medium uppercase tracking-[0.06em] text-slate-400 sm:mt-3 sm:text-[10px] sm:tracking-[0.12em]">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Feature Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:gap-5">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <article
                key={reason.title}
                className="min-h-0 rounded-md bg-brand-dark-secondary p-4 transition-colors duration-300 hover:bg-brand-dark-tertiary sm:min-h-[215px] sm:p-5 lg:min-h-[230px] lg:rounded-lg lg:p-7"
              >
                {/* Icon */}
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-brand-primary text-white sm:mb-5 sm:h-11 sm:w-11 lg:mb-6 lg:h-12 lg:w-12">
                  <Icon
                    size={19}
                    strokeWidth={1.8}
                    className="sm:w-[21px] sm:h-[21px] lg:w-[23px] lg:h-[23px]"
                  />
                </div>

                {/* Title */}
                <h3 className="mb-1.5 text-base font-bold leading-snug text-white sm:mb-2.5 sm:text-lg">
                  {reason.title}
                </h3>

                {/* Description */}
                <p className="text-[12px] leading-[1.6] text-slate-400 sm:text-sm sm:leading-5">
                  {reason.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
