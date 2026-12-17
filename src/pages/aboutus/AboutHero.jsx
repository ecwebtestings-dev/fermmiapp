const AboutHero = () => {
  return (
    <section className="relative isolate flex min-h-[460px] w-full items-center overflow-hidden bg-brand-dark sm:min-h-[450px] lg:min-h-[500px]">
      {/* Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=2000&q=90')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-[#041B38]/85" />

      {/* Additional Gradient for Text Readability */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#041B38] via-[#041B38]/90 to-[#041B38]/45" />

      {/* Content */}
      <div className="mx-auto w-full max-w-[1600px] px-6 py-24 sm:px-10 lg:px-16 xl:px-20">
        <div className="max-w-[1200px]">
          {/* Eyebrow */}
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-brand-primary-light sm:text-sm">
            About Fermi
          </p>

          {/* Main Heading */}
          <h1 className="max-w-[800px] font-semibold text-4xl leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[56px]">
            A trusted partner in security technology.
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-[650px] text-sm leading-5 text-slate-300 sm:text-lg sm:leading-6">
            FERMI combines precision engineering, practical application
            knowledge and strict manufacturing discipline to support industrial
            ,commercial and domestic projects around the uganda.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
