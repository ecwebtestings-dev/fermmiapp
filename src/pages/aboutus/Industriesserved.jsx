

const industries = [
  {
    id: 1,
    title: "Property Management",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 2,
    title: "Petrol Stations",
  
    image:
      "https://images.unsplash.com/photo-1545262810-77515befe149?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    title: "Places of Worship",
    image:
      "https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    title: "Parking Yards",
    image:
      "https://images.unsplash.com/photo-1506520016164-5c7b3f7f8e9e?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 5,
    title: "Construction Sites",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 6,
    title: "Manufacturing Sites",

    image:
      "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 7,
    title: "Office & Workplace Environments",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 8,
    title: "Educational Institutions",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 9,
    title: "Healthcare Facilities",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 10,
    title: "Retail & Shopping Centres",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=85",
  },
];

const IndustriesWeServe = () => {
  return (
    <section className="bg-brand-primary-soft py-5 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-8 md:px-12 lg:px-16">
        {/* SECTION INTRODUCTION */}
        <div className="mx-auto max-w-[900px] text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.2em] text-brand-primary sm:text-sm">
            INDUSTRIES WE SERVE
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl lg:text-[45px]">
            Reliable solutions across diverse environments
          </h2>

          <p className="mx-auto mt-6 max-w-[800px] text-sm leading-6 text-brand-gray sm:text-base">
            We provide professional security, electrical and IT installations
            for properties, institutions, businesses and specialised facilities.
          </p>
        </div>

        {/* INDUSTRY CARDS */}
        <div className="mt-12 grid grid-cols-1 gap-0 overflow-hidden sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <div
                key={industry.id}
                className="group relative flex min-h-[200px] flex-col justify-end overflow-hidden bg-cover bg-center px-4 py-4 sm:px-7 sm:py-7"
                style={{
                  backgroundImage: `url("${industry.image}")`,
                }}
              >
                {/* DARK IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-brand-dark/65" />

                {/* CARD CONTENT */}
                <div className="relative z-10">
                  {/* TITLE */}
                  <h3 className="text-md font-semibold tracking-tight text-white sm:text-lg">
                    {industry.title}
                  </h3>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default IndustriesWeServe;
