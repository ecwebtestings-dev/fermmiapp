import {
  Factory,
  Building2,
  House,
  GraduationCap,
  Hospital,
  Store,
  Fuel,
  Church,
  ParkingSquare,
  HardHat,
  Building,
  Hotel,
} from "lucide-react";

const industries = [
  {
    id: 1,
    title: "Property Management",
    description:
      "Integrated CCTV, access control, fire detection and electrical installations for managed properties and estates.",
    icon: Building2,
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 2,
    title: "Petrol Stations",
    description:
      "Surveillance, perimeter security, fire detection, lighting and access control for fuel stations.",
    icon: Fuel,
    image:
      "https://images.unsplash.com/photo-1545262810-77515befe149?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    title: "Places of Worship",
    description:
      "Security cameras, public-area lighting, fire alarm systems and electrical installations for religious facilities.",
    icon: Church,
    image:
      "https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    title: "Parking Yards",
    description:
      "CCTV surveillance, automatic gates, access control and perimeter protection for parking facilities.",
    icon: ParkingSquare,
    image:
      "https://images.unsplash.com/photo-1506520016164-5c7b3f7f8e9e?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 5,
    title: "Construction Sites",
    description:
      "Temporary security systems, surveillance, perimeter protection and electrical installations for construction projects.",
    icon: HardHat,
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 6,
    title: "Manufacturing Sites",
    description:
      "Industrial security, fire detection, electrical infrastructure and networking for manufacturing operations.",
    icon: Factory,
    image:
      "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 7,
    title: "Office & Workplace Environments",
    description:
      "Access control, CCTV, networking, electrical installations and fire safety systems for workplaces.",
    icon: Building,
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 8,
    title: "Residential Properties",
    description:
      "Home CCTV, electric fencing, automatic gates, lighting and reliable electrical installations.",
    icon: House,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 9,
    title: "Educational Institutions",
    description:
      "Surveillance, access control, fire alarms, networking and electrical installations for schools and universities.",
    icon: GraduationCap,
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 10,
    title: "Healthcare Facilities",
    description:
      "Dependable electrical infrastructure, surveillance, access control and networking for healthcare environments.",
    icon: Hospital,
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 11,
    title: "Retail & Shopping Centres",
    description:
      "Security surveillance, access control, fire detection and electrical solutions for shops and shopping complexes.",
    icon: Store,
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 12,
    title: "Hotels & Hospitality",
    description:
      "Integrated security, fire safety, networking, lighting and electrical installations for hospitality facilities.",
    icon: Hotel,
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85",
  },
];

const IndustriesWeServe = () => {
  return (
    <section className="bg-brand-primary-soft py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-8 md:px-12 lg:px-16">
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
                className="group relative flex min-h-[270px] flex-col justify-end overflow-hidden bg-cover bg-center px-6 py-8 sm:px-8 sm:py-9"
                style={{
                  backgroundImage: `url("${industry.image}")`,
                }}
              >
                {/* DARK IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-brand-dark/65" />

                {/* CARD CONTENT */}
                <div className="relative z-10">
                  {/* ICON */}
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>

                  {/* TITLE */}
                  <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                    {industry.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="mt-3 max-w-[320px] text-sm leading-6 text-white/85">
                    {industry.description}
                  </p>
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
