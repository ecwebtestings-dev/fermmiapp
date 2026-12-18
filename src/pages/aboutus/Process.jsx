const projectSteps = [
  {
    id: 1,
    number: "01",
    title: "Understand the Requirements",
    description:
      "We review the measurement target, operating range, environment, mounting space and control architecture.",
  },
  {
    id: 2,
    number: "02",
    title: "Plan the Right Solution",
    description:
      "We identify suitable equipment, define the system layout and prepare an installation approach based on your requirements.",
  },
  {
    id: 3,
    number: "03",
    title: "Install and Test",
    description:
      "Our team carries out professional installation, system configuration and testing to ensure everything works as expected.",
  },
  {
    id: 4,
    number: "04",
    title: "Handover and Support",
    description:
      "We complete the handover, explain system operation and provide maintenance and technical support when needed.",
  },
];

const AboutProcessSection = () => {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-8 md:px-12 lg:px-16">
        {/* SECTION INTRODUCTION */}
        <div className="mx-auto max-w-[1000px] text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.2em] text-brand-primary sm:text-sm">
            HOW WE WORK
          </p>

          <h2 className="text-3xl font-bold leading-[1.15] tracking-tight text-brand-dark sm:text-4xl lg:text-[45px]">
            A clear path from requirement to delivery
          </h2>

          <p className="mx-auto mt-6 max-w-[700px] text-sm leading-6 text-brand-gray sm:text-base">
            Our project process keeps every stage organised, transparent and
            aligned with your requirements, from initial consultation to final
            handover.
          </p>
        </div>

        {/* PROJECT PROCESS */}
        <div className="relative mt-16 lg:mt-20">
          {/* CONNECTING LINE - DESKTOP */}
          <div className="absolute left-[12.5%] right-[12.5%] top-[36px] hidden h-px bg-brand-border lg:block" />

          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {projectSteps.map((step) => (
              <div
                key={step.id}
                className="relative flex flex-col items-center text-center"
              >
                {/* STEP NUMBER */}
                <div className="relative z-10 mb-8 flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full border-[5px] border-white bg-brand-primary text-lg font-bold text-white shadow-[0_8px_25px_rgba(8,127,229,0.25)]">
                  {step.number}
                </div>

                {/* STEP TITLE */}
                <h3 className="max-w-[300px] text-lg font-bold leading-snug text-brand-dark sm:text-lg">
                  {step.title}
                </h3>

                {/* STEP DESCRIPTION */}
                <p className="mt-5 max-w-[340px] text-sm leading-5 text-brand-gray sm:text-base sm:leading-[1.5]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutProcessSection;
