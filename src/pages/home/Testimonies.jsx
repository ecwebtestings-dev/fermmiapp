
import Images from "../../assets/images";

const testimonials = [
  {
    id: 1,
    name: "Robert Mugisha",
    role: "Kampala",
    rating: 5,
    message:
      " 'Fermi Electrotech installed our office security system... Two years later, everything still works perfectly.",
    
  },
  {
    id: 2,
    name: "Ocakala Joshus",
    role: "Micro Finance Officer, Lugogo",
    rating: 4,
    message:
      "Their 24/7 emergency service saved us when our main power line failed at midnight. Highly recommended!",
  },
  {
    id: 3,
    name: "Kisamba Geofrey",
    role: "Factory Owner, Kawempe",
    rating: 5,
    message:
      "The team handled our factory's complete electrical overhaul with minimal downtime.",
  },
];

function TestimonialCard({ testimonial }) {
  return (
    <article className="group relative flex min-h-[280px] flex-col rounded-xl bg-white p-6 shadow-sm ring-1 ring-brand-border transition-all duration-300 hover:shadow-lg md:p-7">
      

      {/* Testimonial */}
      <div className="relative mb-7 flex-1 pl-5">
        <p className="relative pt-5 text-sm leading-7 text-brand-gray md:text-base">
          {testimonial.message}
        </p>
      </div>

      {/* Author */}
      <div className="flex items-center gap-4 pt-5">
        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-brand-primary-soft p-0.5">
          <img
            src={Images.user_profile_icon}
            alt={testimonial.name}
            className="h-full w-full rounded-full object-cover"
            loading="lazy"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-bold text-brand-dark md:text-base">
            {testimonial.name}
          </h3>

          <p className="mt-1 truncate text-sm font-medium text-brand-primary">
            {testimonial.role}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">
      {/* Decorative Background Elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-brand-primary/5 blur-3xl" />

        <div className="absolute -bottom-24 -left-24 h-[500px] w-[500px] rounded-full bg-brand-primary/5 blur-3xl" />

        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-primary/[0.02] blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 text-center md:mb-16">
          

          <h2 className="mb-3 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
            What Our <span className="text-brand-primary">Clients Say</span>
          </h2>

    
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-brand-gray md:text-base">
            Trusted by businesses and homeowners across Uganda.
          </p>
        </div>

        {/* Testimonials Grid / Mobile Slider */}
        <div
          id="testCarousel"
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 scrollbar-none md:grid md:grid-cols-3 md:gap-7 md:overflow-visible md:pb-0"
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="min-w-[85%] snap-center sm:min-w-[65%] md:min-w-0"
            >
              <TestimonialCard testimonial={testimonial} />
            </div>
          ))}
        </div>

        {/* Mobile Scroll Hint */}
        <div className="mt-4 flex items-center justify-center gap-3 text-xs font-medium text-brand-gray md:hidden">
          <span>Swipe to explore</span>
          <span className="text-brand-primary">← →</span>
        </div>
      </div>
    </section>
  );
}
