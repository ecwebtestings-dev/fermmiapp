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
    <section className="relative overflow-hidden bg-brand-light px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-[1500px]">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-[800px] text-center sm:mb-16">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-brand-primary">
            Project Workflow
          </p>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-[48px]">
            From Planning to Reliable Installation
          </h2>


          <p className="mx-auto mt-6 max-w-[750px] text-sm leading-7 text-brand-gray sm:text-base">
            A structured approach ensures every project is properly planned,
            professionally installed and thoroughly tested.
          </p>
        </div>

        {/* Workflow Cards */}
        <div className="relative">
          
          <div className="absolute left-[12.5%] right-[12.5%] top-[48px] hidden h-px bg-brand-primary/30 lg:block" />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {workflowSteps.map((step) => (
              <article
                key={step.number}
                className="relative min-h-[265px] rounded-lg border border-brand-border bg-white px-6 pb-7 pt-6 shadow-sm transition-shadow duration-300 hover:shadow-md sm:px-7"
              >
                {/* Step Number */}
                <div className="relative z-10 mb-9 flex h-[66px] w-[66px] items-center justify-center rounded-full border-[4px] border-white bg-brand-primary text-lg font-bold text-white">
                  {step.number}
                </div>

                {/* Step Content */}
                <h3 className="mb-3 text-lg font-bold leading-snug text-brand-dark sm:text-xl">
                  {step.title}
                </h3>

                <p className="text-sm leading-6 text-brand-gray">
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
