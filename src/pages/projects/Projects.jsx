import Images from "../../assets/images";

const projects = [
  {
    id: 1,
    title: "CCTV Camera Installation",
    image: `${Images.SmartCameraAndLight}`,
    alt: "CCTV camera installation project",
  },
  {
    id: 2,
    title: "Fire Alarm System Installation",
    image: `${Images.Compound}`,
    alt: "Fire alarm system installation project",
  },
  {
    id: 3,
    title: "Biometric Access Control",
    image: `${Images.Compound}`,
    alt: "Biometric access control installation",
  },
  {
    id: 4,
    title: "Network Infrastructure Installation",
    image: `${Images.footageCCTV}`,
    alt: "Network infrastructure installation project",
  },
  {
    id: 5,
    title: "Electric Fence Installation",
    image: `${Images.fire_sensor}`,
    alt: "Electric fence installation project",
  },
  {
    id: 6,
    title: "Electrical Installation",
    image: `${Images.AutomaticGates}`,
    alt: "Electrical installation project",
  },
  {
    id: 7,
    title: "Electrical Installation",
    image: `${Images.smartdoor}`,
    alt: "Electrical installation project",
  },
  {
    id: 8,
    title: "Electrical Installation",
    image: `${Images.FenceAndLights}`,
    alt: "Electrical installation project",
  },
  {
    id: 9,
    title: "Electrical Installation",
    image: `${Images.home_surveillance_cameras}`,
    alt: "Electrical installation project",
  },
  {
    id: 10,
    title: "Electrical Installation",
    image: `${Images.wallcameras}`,
    alt: "Electrical installation project",
  },
  {
    id: 11,
    title: "Electrical Installation",
    image: `${Images.WorkingRank}`,
    alt: "Electrical installation project",
  },
  {
    id: 12,
    title: "Electrical Installation",
    image: `${Images.InstallationSmartDoor2}`,
    alt: "Electrical installation project",
  },
  
  
];

// Divide projects into groups of six for the mosaic layout.
const projectGroups = [];

for (let i = 0; i < projects.length; i += 6) {
  projectGroups.push(projects.slice(i, i + 6));
}

const projectPositions = [
  "project-one",
  "project-two",
  "project-three",
  "project-four",
  "project-five",
  "project-six",
];

const Projects = () => {
  return (
    <main className="bg-white">
      
      <section className="relative isolate flex min-h-[500px] items-center overflow-hidden bg-brand-dark text-white sm:min-h-[500px] lg:min-h-[500px]">
        {/* Background Accents */}
        <div className="pointer-events-none absolute -right-32 -top-40 h-[450px] w-[450px] rounded-full bg-brand-primary/10 blur-[110px]" />

        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/95 to-brand-dark/80" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 py-20 sm:px-8 lg:px-8 lg:py-20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-brand-primary-light sm:text-sm">
            OUR PROJECTS
          </p>

          <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[45px]">
            Work That Reflects Our Expertise.
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-5 text-slate-400 sm:text-base sm:leading-5">
            Explore our completed installation projects across security,
            electrical systems and IT infrastructure. Each project reflects our
            commitment to careful planning and professional installation.
          </p>
        </div>
      </section>

      {/* ================= PROJECTS GALLERY ================= */}
      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-[1400px]">
          {/* Gallery Heading */}
          <div className="mb-8 sm:mb-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              PROJECT PORTFOLIO
            </p>

            <h2 className="text-2xl font-bold tracking-tight text-brand-dark sm:text-3xl lg:text-4xl">
              Our Installations
            </h2>

          </div>

          {/* Projects Mosaic Groups */}
          <div className="space-y-3 sm:space-y-4">
            {projectGroups.map((group, groupIndex) => (
              <div key={groupIndex} className="projects-gallery">
                {group.map((project, index) => (
                  <article
                    key={project.id}
                    className={`project-item ${projectPositions[index]} group`}
                  >
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Project Title Overlay */}
                    <div className="project-overlay">
                      <div className="transition-transform duration-500 group-hover:translate-y-0 sm:translate-y-3">
              
                        <h3 className="text-sm font-bold leading-snug text-white sm:text-lg">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Projects;
