import { useState } from "react";

import {
  Phone,
  CheckCircle2,
  ArrowRight,
  Mail,
  Headset,
} from "lucide-react";

const Appointment = () => {
  const initialFormData = {
    fullname: "",
    phone: "",
    preferredDate: "",
    location: "",
    projectDetails: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [submitted, setSubmitted] = useState(false);

  // Prevent visitors from selecting a past appointment date.
  const today = new Date().toLocaleDateString("en-CA");

  // Contact information displayed in the left column.
  const informationCards = [
    {
      id: 1,
      icon: Mail,
      title: "Email",
      description: "info@fermi.co.ug",
    },
    {
      id: 2,
      icon: Headset,
      title: "Technical Support",
      description:
        "Get assistance with CCTV, electrical installations, access control, networking and other technical services.",
    },
    {
      id: 3,
      icon: Phone,
      title: "Phone Number",
      description: "+256 7XX XXX XXX",
    },
  ];

  // Shared form styling.
  const inputClass =
    "w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-dark outline-none transition-colors placeholder:text-slate-400 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10";

  const labelClass =
    "mb-1.5 block text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500";

  // Handle form input changes.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle appointment form submission.
  const handleSubmit = (event) => {
    event.preventDefault();

    // Connect the appointment form to the backend here.
    setSubmitted(true);
  };

  // Allow visitors to submit another appointment request.
  const handleNewAppointment = () => {
    setFormData(initialFormData);
    setSubmitted(false);
  };

  return (
    <main className="bg-brand-light">
      {/* ================= HERO SECTION ================= */}
      <section className="relative isolate flex min-h-[320px] items-center overflow-hidden bg-brand-dark text-white sm:min-h-[400px] lg:min-h-[440px]">
        {/* BACKGROUND IMAGE */}
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=90"
          alt="Modern commercial building"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-brand-dark/80" />

        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/90 to-brand-dark/50" />

        {/* HERO CONTENT */}
        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-8 lg:px-5 lg:py-20">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-brand-primary-light sm:text-sm">
            BOOK AN APPOINTMENT
          </p>

          <h1 className="max-w-5xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[58px]">
            Let's discuss your project.
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
            Tell us about your installation requirements and our team will help
            you plan the right electrical, security or IT solution for your
            property or facility.
          </p>
        </div>
      </section>

      {/* ================= APPOINTMENT SECTION ================= */}
      <section className="bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          {/* ================= LEFT INFORMATION COLUMN ================= */}
          <div className="space-y-3">
            {informationCards.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.id}
                  className="flex items-start gap-4 rounded-sm border border-brand-border bg-white px-4 py-4 sm:px-5"
                >
                  <Icon
                    size={25}
                    strokeWidth={1.8}
                    className="mt-0.5 shrink-0 text-brand-primary"
                  />

                  <div className="min-w-0">
                    <h2 className="text-sm font-bold text-brand-dark sm:text-base">
                      {card.title}
                    </h2>

                    <p className="mt-1 text-sm leading-6 text-brand-gray">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ================= RIGHT FORM COLUMN ================= */}
          <div className="w-full rounded-sm border border-brand-border bg-white p-5 shadow-sm sm:p-6 lg:p-8">
            {submitted ? (
              /* ================= SUCCESS MESSAGE ================= */
              <div className="flex min-h-[420px] flex-col items-center justify-center px-3 text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
                  <CheckCircle2
                    size={36}
                    strokeWidth={1.8}
                    className="text-green-600"
                  />
                </div>

                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.15em] text-green-600">
                  REQUEST RECEIVED
                </p>

                <h2 className="max-w-md text-2xl font-bold text-brand-dark sm:text-3xl">
                  Thank you for choosing Fermi!
                </h2>

                <p className="mt-4 max-w-md text-sm leading-6 text-brand-gray">
                  Your appointment request has been received. Our team will
                  contact you very soon using the phone number you provided to
                  discuss your preferred date and the next steps.
                </p>

                <button
                  type="button"
                  onClick={handleNewAppointment}
                  className="group mt-7 inline-flex items-center justify-center gap-3 rounded-sm bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-primary-dark"
                >
                  Schedule Another Appointment
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
              </div>
            ) : (
              /* ================= APPOINTMENT FORM ================= */
              <>
                {/* FORM HEADING */}
                <div className="mb-6">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-brand-primary">
                    APPOINTMENT REQUEST
                  </p>

                  <h2 className="text-2xl font-bold text-brand-dark sm:text-3xl">
                    Schedule an Appointment
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-brand-gray">
                    Complete the form below and our team will get in touch with
                    you.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* FULL NAME AND PHONE */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullname" className={labelClass}>
                        Full Name
                      </label>

                      <input
                        id="fullname"
                        name="fullname"
                        type="text"
                        autoComplete="name"
                        value={formData.fullname}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className={labelClass}>
                        Phone Number
                      </label>

                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+256 7XX XXX XXX"
                        required
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* PREFERRED DATE AND LOCATION */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="preferredDate" className={labelClass}>
                        Preferred Appointment Date
                      </label>

                      <input
                        id="preferredDate"
                        name="preferredDate"
                        type="date"
                        min={today}
                        value={formData.preferredDate}
                        onChange={handleChange}
                        required
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="location" className={labelClass}>
                        Project Location
                      </label>

                      <input
                        id="location"
                        name="location"
                        type="text"
                        autoComplete="street-address"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="Enter project location"
                        required
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* PROJECT DETAILS */}
                  <div>
                    <label htmlFor="projectDetails" className={labelClass}>
                      Project Details
                    </label>

                    <textarea
                      id="projectDetails"
                      name="projectDetails"
                      rows={4}
                      value={formData.projectDetails}
                      onChange={handleChange}
                      placeholder="Describe the installation or service you need, including any relevant project requirements..."
                      required
                      className={`${inputClass} min-h-[110px] resize-y leading-6`}
                    />
                  </div>

                  {/* SUBMIT BUTTON */}
                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-3 rounded-sm bg-brand-primary px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-primary-dark"
                  >
                    Schedule Appointment
                    <ArrowRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>

                  {/* FORM FOOTNOTE */}
                  <p className="text-center text-[11px] leading-5 text-brand-gray">
                    After submitting your request, our team will contact you
                    soon to discuss your appointment.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Appointment;
