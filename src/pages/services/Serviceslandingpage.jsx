const ServicesHero = () => {
  return (
    <section className="relative isolate flex min-h-[480px] w-full items-center overflow-hidden bg-brand-dark text-white sm:min-h-[550px] lg:min-h-[500px]">
      {/* BACKGROUND IMAGE */}
      <img
        src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=2000&q=90"
        alt="Professional electrical and technical installation work"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* DARK OVERLAYS */}
      <div className="absolute inset-0 bg-brand-dark/65" />

      <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/95 to-brand-dark/30" />

      {/* HERO CONTENT */}
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 pb-12 pt-32 sm:px-8 sm:pb-16 md:px-12 lg:px-5 lg:py-20">
        <div className="w-full max-w-[720px]">
          {/* SECTION LABEL */}
          <p className="mb-3 text-[10px] tracking-[0.22em] text-brand-primary-light sm:text-xs md:text-sm">
            OUR SERVICES
          </p>

          {/* HEADING */}
          <h1 className="mt-4 max-w-[650px] text-[32px] font-bold leading-[1.15] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[50px]">
            Integrated Solutions For
            <span className="block">Modern Electrical,</span>
            <span className="block">Security & IT Systems.</span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-5 max-w-[600px] text-[13px] leading-6 text-slate-300 sm:mt-7 sm:text-base sm:leading-7 md:text-lg">
            FERMI helps homeowners, businesses, institutions and industrial
            operators improve safety, strengthen security and maintain reliable
            services.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ServicesHero;
