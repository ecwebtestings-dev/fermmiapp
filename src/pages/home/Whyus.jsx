import { ShieldCheck, Settings2, Clock3, Headset } from "lucide-react";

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
    value: "SAFETY",
    label: "Safety-focused work",
  },
  {
    value: "INTEGRATION",
    label: "Connected systems",
  },
  {
    value: "SUPPORT",
    label: "Customer assistance",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-brand-dark px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28">
      {/* Background Accent */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-brand-primary/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* Left Content */}
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-brand-primary-light sm:text-sm">
            Why Choose Fermi
          </p>

          <h2 className="max-w-[650px] text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[58px]">
            Engineering solutions built around your needs.
          </h2>

          <p className="mt-7 max-w-[560px] text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
            Successful installations require more than equipment. They require
            proper planning, technical expertise and attention to detail. Fermi
            brings electrical, security and IT solutions together through
            carefully planned installation and support.
          </p>

          {/* Strengths */}
          <div className="mt-10 grid grid-cols-3 border-y border-white/10 py-7">
            {strengths.map((item, index) => (
              <div
                key={item.value}
                className={`px-2 text-center sm:px-4 ${
                  index !== 2 ? "border-r border-white/10" : ""
                }`}
              >
                <h3 className="text-lg font-bold tracking-tight text-white sm:text-2xl lg:text-3xl">
                  {item.value}
                </h3>

                <p className="mt-2 text-[9px] font-medium uppercase tracking-[0.12em] text-slate-400 sm:text-[10px]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Feature Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <article
                key={reason.title}
                className="min-h-[230px] rounded-lg bg-brand-dark-secondary p-6 transition-colors duration-300 hover:bg-brand-dark-tertiary sm:p-7"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary text-white">
                  <Icon size={23} strokeWidth={1.8} />
                </div>

                <h3 className="mb-3 text-lg font-bold leading-snug text-white sm:text-xl">
                  {reason.title}
                </h3>

                <p className="text-sm leading-6 text-slate-300">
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
