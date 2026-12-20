import Images from "../../assets/images";

const AboutCompanySection = () => {
  return (
    <section className="bg-white py-10 sm:py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-10 px-6 sm:px-8 md:px-12 lg:grid-cols-2 lg:gap-12 lg:px-16">
        {/* IMAGE SECTION */}
        <div className="relative order-2 mx-auto h-[400px] w-full overflow-hidden rounded-lg sm:h-[480px] lg:order-1 lg:mx-0 lg:h-[500px] lg:w-full">
          <img
            src={Images.ManAtWork2}
            alt="Electrical engineering and technical installation work"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/30 to-transparent" />

          {/* Image Content */}
          <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 lg:p-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-brand-primary-light sm:text-sm">
              QUALITY-FOCUSED INSTALLATIONS
            </p>

            <h3 className="max-w-[480px] text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
              Built for reliable performance and lasting confidence.
            </h3>
          </div>
        </div>

        {/* COMPANY INFORMATION */}
        <div className="order-1 flex flex-col lg:order-2">
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-brand-primary sm:text-sm">
            OUR COMPANY
          </p>

          <h2 className="max-w-[550px] text-4xl font-bold leading-[1.15] tracking-tight text-brand-dark sm:text-4xl lg:text-[40px]">
            Focused On Reliable Electrical & Security Solutions
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-5 text-brand-gray sm:leading-6">
            <p>
              For over 5 years Fermi has been providing electrical, security and
              information technology services for residential, commercial and
              industrial environments.
            </p>

            <p>
              Our work brings together professional installation, system
              integration and technical expertise. We focus on practical
              solutions that improve safety, connectivity and operational
              reliability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCompanySection;
