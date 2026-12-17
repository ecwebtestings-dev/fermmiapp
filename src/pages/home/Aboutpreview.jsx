import {
  UsersRound,
  MapPin,
  ShieldCheck,
  Wrench,
  ArrowRight,
} from "lucide-react";

const companyStats = [
  {
    id: 1,
    value: "10+",
    label: "Years of Experience",
    icon: UsersRound,
  },
  {
    id: 2,
    value: "10+",
    label: "Cities Served",
    icon: MapPin,
  },
  {
    id: 3,
    value: "200+",
    label: "Quality Product Models",
    icon: ShieldCheck,
  },
  {
    id: 4,
    value: "350+",
    label: "Happy Clients",
    icon: Wrench,
  },
];

export default function AboutPreview() {
  return (
    <section className="mt-16 grid w-full grid-cols-1 overflow-hidden bg-white lg:mt-20 lg:grid-cols-[50%_45%]">
      {/* Left: About Content */}
      <div
        className="relative flex min-h-[480px] items-center bg-cover bg-center px-6 py-12 sm:px-9 lg:min-h-[550px] lg:px-10 lg:py-14 xl:px-12"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=90')",
        }}
      >
        {/* Image Overlay */}
        <div className="absolute inset-0 bg-brand-dark/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/75 to-brand-primary/10" />

        <div className="relative z-10 max-w-[550px]">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary-light">
            About Fermi
          </p>

          <h2 className="text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[45px]">
            Your Trusted Partner In Security Solutions
          </h2>

          <p className="mt-5 text-sm leading-[1.65] text-slate-200">
            With over 5+ years of experience in provifing security, FERMI is
            committed to delivering innovative, high-quality security,electrical
            and other IT solutions to customers countrywide.
          </p>

          <p className="mt-3 text-sm leading-[1.65] text-slate-200">
            We combine advanced technologies, rigorous quality control, and
            customer-focused service to help you stay ahead in a rapidly
            changing world. 
          </p>

          <a
            href="/about"
            className="group mt-6 inline-flex items-center gap-3 rounded-sm bg-brand-primary px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-primary-dark"
          >
            Learn More About Us
            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>

      {/* Right: Company Statistics */}
      <div className="flex items-center justify-center bg-white px-5 py-8 sm:px-8 lg:px-7 lg:py-10 xl:px-10">
        <div className="grid w-full max-w-[560px] grid-cols-2">
          {companyStats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.id}
                className={`
                  flex min-h-[175px] flex-col items-center justify-center
                  px-3 py-5 text-center sm:min-h-[190px] sm:px-5
                  ${index % 2 === 0 ? "border-r border-brand-border" : ""}
                  ${index < 2 ? "border-b border-brand-border" : ""}
                `}
              >
                <Icon
                  size={38}
                  strokeWidth={1.9}
                  className="mb-3 text-brand-primary"
                />

                <h3 className="text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
                  {stat.value}
                </h3>

                <p className="mt-1.5 text-xs leading-5 text-brand-gray sm:text-sm">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
