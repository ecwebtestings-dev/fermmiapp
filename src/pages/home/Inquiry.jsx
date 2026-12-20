import { ArrowRight, Clock3, Settings2, Headset } from "lucide-react";

const inquirySubjects = [
  "Domestic Services",
  "Industrial Services",
  "Commercial Services",
  "Electrical Installations",
  "CCTV & Security Systems",
  "Fire Detection & Alarm Systems",
  "Networking & IT Solutions",
  "Maintenance & Technical Support",
];

const inquiryHighlights = [
  {
    description: "INITIAL RESPONSE",
    icon: Clock3,
  },
  {
    description: "TAILORED SOLUTIONS",
    icon: Settings2,
  },
  {
    description: "TECHNICAL SUPPORT",
    icon: Headset,
  },
];

export default function InquirySection() {
  const handleSubmit = (event) => {
    event.preventDefault();

    // Connect this form to your backend API or email service.
  };

  const inputClass =
    "w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm text-slate-400 outline-none transition-colors placeholder:text-slate-400 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10";

  const labelClass =
    "mb-1.5 block text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500";

  return (
    <section id="inquiry" className="relative overflow-hidden bg-brand-dark px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Background Accent */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-brand-primary/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-9 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
        {/* Left: Inquiry Information */}
        <div className="py-2">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-brand-primary-light">
            Engineering Inquiry
          </p>

          <h2 className="max-w-[550px] text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]">
            Need a custom security solution?
          </h2>

          <p className="mt-5 max-w-[540px] text-sm leading-6 text-slate-400">
            Tell us about your project, requirements or technical needs. Our
            team is ready to help you find the right electrical, security or IT
            solution.
          </p>

          {/* Inquiry Highlights with Icons */}
          <div className="mt-8 hidden grid-cols-3 gap-2.5 sm:grid lg:mt-10 sm:gap-3">
            {inquiryHighlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.description}
                  className="flex flex-col items-center rounded-md border border-white/10 bg-white/[0.05] px-3 py-4 text-center sm:px-4"
                >
                  <Icon
                    size={30}
                    strokeWidth={1.7}
                    className="text-brand-primary-light"
                  />

                  <p className="mt-3 text-[9px] leading-4 tracking-[0.08em] text-slate-400 sm:text-[10px]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Inquiry Form */}
        <div className="w-full rounded-sm bg-white p-6 shadow-sm sm:p-6 lg:justify-self-end lg:p-9">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name & Company */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className={labelClass}>
                  Full Name
                </label>

                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="company" className={labelClass}>
                  Company
                </label>

                <input
                  type="text"
                  id="company"
                  name="company"
                  placeholder="Company name (optional)"
                  autoComplete="organization"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email Address
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="name@example.com"
                  autoComplete="email"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="phone" className={labelClass}>
                  Phone Number
                </label>

                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="+256 712345678"
                  autoComplete="tel"
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="subject" className={labelClass}>
                Service Interested In
              </label>

              <select
                id="subject"
                name="subject"
                defaultValue=""
                required
                className={`${inputClass} cursor-pointer`}
              >
                <option value="" disabled>
                  Select an inquiry subject
                </option>

                {inquirySubjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className={labelClass}>
                Detailed Message
              </label>

              <textarea
                id="message"
                name="message"
                rows={3}
                placeholder="Tell us about your project or requirements..."
                required
                className={`${inputClass} min-h-[95px] resize-y`}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 rounded-sm bg-brand-primary px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-primary-dark"
            >
              Send Inquiry
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <p className="text-center text-[11px] leading-5 text-brand-gray">
              Your inquiry details will be used to respond to your request.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
