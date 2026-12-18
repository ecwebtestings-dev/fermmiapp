const workflowSteps = [
  {
    number: "01",
    title: "Requirements Assessment",
    description:
      "Understand your needs, inspect the site and identify project requirements.",
  },
  {
    number: "02",
    title: "Solution Planning",
    description:
      "Develop a suitable solution, select components and plan the installation.",
  },
  {
    number: "03",
    title: "Installation & Configuration",
    description:
      "Professionally install, configure and integrate the required systems.",
  },
  {
    number: "04",
    title: "Testing & Handover",
    description:
      "Test system performance, demonstrate operation and provide technical guidance.",
  },
];

export default function ProjectWorkflow() {
  return (
    <section className="relative overflow-hidden bg-brand-light px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-[1500px]">
        {/* Section Heading */}
        <div className="mx-auto mb-8 max-w-[900px] text-center sm:mb-12 lg:mb-16">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-primary sm:mb-4 sm:text-xs sm:tracking-[0.22em]">
            Project Workflow
          </p>

          <h2 className="text-2xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-[48px]">
            From Planning to Reliable Installation
          </h2>

          <p className="mx-auto mt-3 max-w-[700px] text-sm leading-6 text-brand-gray sm:mt-5 sm:text-base sm:leading-7">
            A structured approach ensures every project is properly planned,
            professionally installed and thoroughly tested.
          </p>
        </div>

        {/* Workflow Cards */}
        <div className="relative">
          {/* Desktop Connecting Line */}
          <div className="absolute left-[12.5%] right-[12.5%] top-[40px] hidden h-px bg-brand-primary/30 lg:block" />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-6">
            {workflowSteps.map((step) => (
              <article
                key={step.number}
                className="relative min-h-0 rounded-md border border-brand-border bg-white px-4 py-4 transition-shadow duration-300 hover:shadow-md sm:min-h-[235px] sm:px-5 sm:py-5 lg:min-h-[265px] lg:px-6 lg:py-6"
              >
                {/* Step Number */}
                <div className="relative z-10 mb-4 flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-white bg-brand-primary text-sm font-bold text-white sm:mb-6 sm:h-14 sm:w-14 sm:text-base lg:mb-8 lg:h-[66px] lg:w-[66px] lg:border-[4px] lg:text-lg">
                  {step.number}
                </div>

                {/* Step Content */}
                <h3 className="mb-2 text-base font-bold leading-snug text-brand-dark sm:mb-3 sm:text-lg lg:text-xl">
                  {step.title}
                </h3>

                <p className="text-[13px] leading-5 text-brand-gray sm:text-sm sm:leading-6">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
