import { useState } from "react";
import { ArrowRight, Clock3, Settings2, Headset } from "lucide-react";

import { createInquiry } from "../../api/inquiry";
import { getFieldErrors, getErrorMessage } from "../../api/apiClient";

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

const initialFormData = {
  full_name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export default function InquirySection() {
  const [formData, setFormData] = useState(initialFormData);
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const inputClass =
    "w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-dark outline-none transition-colors placeholder:text-slate-400 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10";

  const labelClass =
    "mb-1.5 block text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500";

  // HANDLE INPUT CHANGES
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setFieldErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setErrorMessage("");
    setSuccessMessage("");
  };

  // VALIDATE FORM
  const isValid = () => {
    const errors = {};

    if (!formData.full_name.trim()) {
      errors.full_name = "Full name is required.";
    } else if (formData.full_name.trim().length < 2) {
      errors.full_name = "Enter at least 2 characters.";
    }

    // Email is optional, but validate it when provided.
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      errors.email = "Enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required.";
    } else if (!/^\+?[0-9\s()-]{9,15}$/.test(formData.phone.trim())) {
      errors.phone = "Enter a valid phone number.";
    }

    if (!formData.subject.trim()) {
      errors.subject = "Please enter an inquiry subject.";
    }

    setFieldErrors(errors);

    return Object.keys(errors).length === 0;
  };

  // SUBMIT INQUIRY
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!isValid()) return;

    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    const inquiryData = {
      full_name: formData.full_name.trim(),
      email: formData.email.trim() || null,
      phone: formData.phone.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim() || null,
    };

    try {
      const response = await createInquiry(inquiryData);

      setSuccessMessage(
        response.data?.message ||
          "Your inquiry has been submitted successfully.",
      );

      setFormData(initialFormData);
      setFieldErrors({});
    } catch (error) {
      const errors = getFieldErrors(error);

      setFieldErrors(errors);

      setErrorMessage(
        getErrorMessage(error) ||
          error.response?.data?.message ||
          "Unable to submit your inquiry. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="inquiry"
      className="relative overflow-hidden bg-brand-dark px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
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

          {/* Inquiry Highlights */}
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
          {successMessage ? (
            <div className="py-10 text-center">
              <h3 className="text-xl font-bold text-brand-dark">
                Inquiry Submitted
              </h3>

              <p className="mt-3 text-sm leading-6 text-brand-gray">
                {successMessage}
              </p>

              <button
                type="button"
                onClick={() => setSuccessMessage("")}
                className="mt-6 rounded-sm bg-brand-primary px-5 py-3 text-sm font-semibold text-white"
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name & Email */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="full_name" className={labelClass}>
                    Full Name
                  </label>

                  <input
                    type="text"
                    id="full_name"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    className={`${inputClass} ${
                      fieldErrors.full_name ? "border-red-400" : ""
                    }`}
                  />

                  {fieldErrors.full_name && (
                    <p className="mt-1 text-xs text-red-500">
                      {fieldErrors.full_name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email address (Optional)
                  </label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@gmail.com"
                    autoComplete="email"
                    className={`${inputClass} ${
                      fieldErrors.email ? "border-red-400" : ""
                    }`}
                  />

                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-red-500">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className={labelClass}>
                  Phone Number
                </label>

                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+256712345678"
                  autoComplete="tel"
                  className={`${inputClass} ${
                    fieldErrors.phone ? "border-red-400" : ""
                  }`}
                />

                {fieldErrors.phone && (
                  <p className="mt-1 text-xs text-red-500">
                    {fieldErrors.phone}
                  </p>
                )}
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className={labelClass}>
                  Main subject
                </label>

                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is your inquiry about?"
                  className={`${inputClass} ${
                    fieldErrors.subject ? "border-red-400" : ""
                  }`}
                />

                {fieldErrors.subject && (
                  <p className="mt-1 text-xs text-red-500">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className={labelClass}>
                  Tell us about your needs (Optional)
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Tell us more about what you would like to know or understand"
                  className={`${inputClass} min-h-[95px] resize-y`}
                />

                {fieldErrors.message && (
                  <p className="mt-1 text-xs text-red-500">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {/* General Error */}
              {errorMessage && (
                <p className="rounded-sm bg-red-50 px-3 py-2 text-sm text-red-600">
                  {errorMessage}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-3 rounded-sm bg-brand-primary px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending Inquiry..." : "Send Inquiry"}

                {!loading && (
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                )}
              </button>

              <p className="text-center text-[11px] leading-5 text-brand-gray">
                Your inquiry details will be used to respond to your request.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
