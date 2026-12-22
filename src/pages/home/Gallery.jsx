import Images from "../../assets/images";

const projects = [
  {
    id: 1,

    image: `${Images.SmartDoor2}`,
    position: "project-one",
  },
  {
    id: 2,

    image: `${Images.wallcameras}`,
    position: "project-two",
  },
  {
    id: 3,
    image: `${Images.cctvMonitor}`,
    position: "project-three",
  },
  {
    id: 4,

    image: `${Images.FenceAndLights}`,
    position: "project-four",
  },
  {
    id: 5,
    image: `${Images.smartdoor}`,
    position: "project-five",
  },
  {
    id: 6,
    image: `${Images.AutomaticGates}`,
    position: "project-six",
  },
  {
    id: 7,
    image: `${Images.Firesmokesensor}`,
    position: "project-seven",
  },
  {
    id: 8,
    image: `${Images.alarm_control_panel}`,
    position: "project-eight",
  },
];

export default function ProjectsGallery() {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-[1200px]">
        {/* Section Heading */}
        <div className="mb-9 max-w-2xl sm:mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
            Our works
          </p>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-[44px]">
            Our work speaks for itself.
          </h2>

          <p className="mt-4 text-sm leading-6 text-brand-gray sm:text-base sm:leading-7">
            Explore some of our installation and integration work across
            industries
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
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </article>
          ))}
        </div>

        {/* View All Projects */}
        <div className="mt-8 flex justify-start sm:justify-end sm:mt-10">
          <a
            href="/projects"
            className="inline-flex items-center gap-2 rounded-sm bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-primary-dark"
          >
            Explore more
          </a>
        </div>
      </div>
    </section>
  );
}
