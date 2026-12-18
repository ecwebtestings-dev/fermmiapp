
import { ArrowRight } from "lucide-react";

const ServicesCTA = () => {
  return (
    <section className="bg-[#002B5B] py-7">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center lg:px-8">
        {/* TEXT CONTENT */}
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold leading-tight text-white">
            Need help selecting the right solution?
          </h2>

          <p className="mt-1 text-xs leading-4 text-slate-400 sm:text-base">
            Our engineers are here to help you find the best fit for your
            problem.
          </p>
        </div>

        {/* CALL TO ACTION */}
        <a
          href="/contact"
          className="inline-flex w-full items-center justify-center gap-8 rounded-sm bg-brand-primary px-3 py-3 text-sm  text-white transition-colors hover:bg-brand-primary-dark sm:w-auto sm:min-w-[200px]"
        >
          Talk to An Engineer
          <ArrowRight size={19} />
        </a>
      </div>
    </section>
  );
};

export default ServicesCTA;
