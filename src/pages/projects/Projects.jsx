import Images from "../../assets/images";

const projects = [
  {
    id: 1,
    image: `${Images.SmartCameraAndLight}`,
    alt: "CCTV camera installation project",
  },
  {
    id: 2,
   
    image: `${Images.Compound}`,
    alt: "Fire alarm system installation project",
  },
  {
    id: 3,
    
    image: `${Images.Compound}`,
    alt: "Biometric access control installation",
  },
  {
    id: 4,
   
    image: `${Images.footageCCTV}`,
    alt: "Network infrastructure installation project",
  },
  {
    id: 5,
    
    image: `${Images.fire_sensor}`,
    alt: "Electric fence installation project",
  },
  {
    id: 6,
    
    image: `${Images.AutomaticGates}`,
    alt: "Electrical installation project",
  },
  {
    id: 7,
    
    image: `${Images.smartdoor}`,
    alt: "Electrical installation project",
  },
  {
    id: 8,
   
    image: `${Images.FenceAndLights}`,
    alt: "Electrical installation project",
  },
  {
    id: 9,
  
    image: `${Images.home_surveillance_cameras}`,
    alt: "Electrical installation project",
  },
  {
    id: 10,
    image: `${Images.wallcameras}`,
    alt: "Electrical installation project",
  },
  {
    id: 11,
    image: `${Images.WorkingRank}`,
    alt: "Electrical installation project",
  },
  {
    id: 12,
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
      <section className="relative isolate flex min-h-[500px] items-center overflow-hidden bg-brand-dark text-white sm:min-h-[500px]">
        <img
          src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1920&q=85"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-brand-dark/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/65 via-brand-dark/45 to-brand-dark/10" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 py-20 sm:px-8 lg:px-8 lg:py-20">
          <p className="mb-5 text-xs uppercase tracking-[0.22em] text-brand-primary-light sm:text-sm">
            OUR PROJECTS
          </p>

          <h1 className="max-w-4xl text-4xl font-arial font-bold leading-13 tracking-tight text-white sm:text-5xl lg:text-[50px]">
            Works that reflects our <br />
            Expertise.
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-5 text-white sm:text-base sm:leading-5">
            Explore our completed installation projects across security,
            electrical systems and IT infrastructure.
          </p>
        </div>
      </section>

      {/*PROJECTS GALLERY */}
      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-8 sm:mb-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              PROJECT PORTFOLIO
            </p>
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
