import Images from "../../assets/images";

const projects = [
  {
    id: 1,
    title: "CCTV Camera Installation",
    image: `${Images.cctvcamera}`,
    position: "project-one",
  },
  {
    id: 2,
    title: "Fire Alarm System Installation",
    image: `${Images.firealarm}`,
    position: "project-two",
  },
  {
    id: 3,
    title: "Biometric Access Control",
    image: `${Images.smartdoor}`,
    position: "project-three",
  },
  {
    id: 4,
    title: "Network Infrastructure Installation",
    image: `${Images.netrag}`,
    position: "project-four",
  },
  {
    id: 5,
    title: "Electric Fence Installation",
    image: `${Images.smartdoor}`,
    position: "project-five",
  },
  {
    id: 6,
    title: "Electrical Installation",
    image: "/images/projects/electrical-installation.jpg",
    position: "project-six",
  },
];

export default function ProjectsGallery() {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-[1400px]">
        {/* Section Heading */}
        <div className="mb-9 max-w-2xl sm:mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
            Our Projects
          </p>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-[44px]">
            Our Work Speaks for Itself.
          </h2>

          <p className="mt-4 text-sm leading-6 text-brand-gray sm:text-base sm:leading-7">
            Explore some of our installation and integration work across
            security, electrical and IT systems.
          </p>
        </div>

        {/* Asymmetrical Projects Gallery */}
        <div className="projects-gallery">
          {projects.map((project) => (
            <article
              key={project.id}
              className={`project-item ${project.position} group`}
            >
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Hover Overlay */}
              <div className="project-overlay">
                <div className="translate-y-3 transition-transform duration-500 group-hover:translate-y-0">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-primary-light sm:text-xs">
                    Fermi Projects
                  </p>

                  <h3 className="text-base font-bold text-white sm:text-lg lg:text-xl">
                    {project.title}
                  </h3>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All Projects */}
        <div className="mt-8 flex justify-center sm:mt-10">
          <a
            href="/projects"
            className="inline-flex items-center justify-center rounded-sm bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-colors"
          >
            Explore Our Projects
          </a>
        </div>
      </div>
    </section>
  );
}
