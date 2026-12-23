import { useEffect, useState } from "react";

import { Phone, CheckCircle2, Mail, Headset } from "lucide-react";

import { createAppointment } from "../../api/appointment";
import { getServices } from "../../api/services";
import { getFieldErrors } from "../../api/apiClient";

const Appointment = () => {
  const initialFormData = {
    full_name: "",
    phone: "",
    service_id: "",
    preferred_date: "",
    location: "",
    project_details: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [services, setServices] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [servicesError, setServicesError] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  // PREVENT PAST APPOINTMENT DATES
  const today = new Date().toLocaleDateString("en-CA");

  // FETCH AVAILABLE SERVICES
  useEffect(() => {
    const fetchServices = async () => {
      try {
        setServicesLoading(true);
        setServicesError("");

        const response = await getServices();

        const responseData = response.data;

        const servicesList = Array.isArray(responseData)
          ? responseData
          : (responseData?.data ?? responseData?.services ?? []);

        setServices(Array.isArray(servicesList) ? servicesList : []);
      } catch (error) {
        setServicesError(
          error.response?.data?.message ||
            "Unable to load services. Please try again.",
        );
      } finally {
        setServicesLoading(false);
      }
    };

    fetchServices();
  }, []);

  // CONTACT INFORMATION
  const informationCards = [
    {
      id: 1,
      icon: Mail,
      title: "Email",
      description: "fermielectrictech@gmail.com",
    },
    {
      id: 2,
      icon: Headset,
      title: "Technical Support",
      description: "Get assistance with our services.",
    },
    {
      id: 3,
      icon: Phone,
      title: "Phone Number",
      description: "0760271098 / 0754130885",
    },
  ];

  // SHARED FORM STYLING
  const inputClass =
    "w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-dark outline-none transition-colors placeholder:text-slate-400 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10";

  const labelClass =
    "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500";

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

    if (errorMessage) setErrorMessage("");
  };

  // VALIDATE FORM INPUTS
  const isValid = () => {
    const newErrors = {};

    if (!formData.full_name.trim()) {
      newErrors.full_name = "Full name required";
    } else if (formData.full_name.trim().length < 2) {
      newErrors.full_name = "At least 2 characters required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number required";
    } else if (!/^\+?[0-9\s()-]{9,15}$/.test(formData.phone.trim())) {
      newErrors.phone = "Enter a valid phone number";
    }

    if (!formData.service_id) {
      newErrors.service_id = "Please select a service";
    }

    if (!formData.preferred_date) {
      newErrors.preferred_date = "Select appointment date";
    } else if (formData.preferred_date < today) {
      newErrors.preferred_date = "Select a valid appointment date";
    }

    if (!formData.location.trim()) {
      newErrors.location = "Project location required";
    }

    if (!formData.project_details.trim()) {
      newErrors.project_details = "Project details required";
    }

    setFieldErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // HANDLE APPOINTMENT SUBMISSION
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!isValid()) return;

    setLoading(true);
    setErrorMessage("");

    try {
      const appointmentData = {
        ...formData,
        service_id: Number(formData.service_id),
      };

      await createAppointment(appointmentData);

      setSubmitted(true);
      setFormData(initialFormData);
      setFieldErrors({});
    } catch (error) {
      setFieldErrors(getFieldErrors(error));

      setErrorMessage(
        error.response?.data?.message ||
          "Unable to submit your appointment. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // ALLOW VISITORS TO SUBMIT ANOTHER APPOINTMENT
  const handleNewAppointment = () => {
    setFormData(initialFormData);
    setSubmitted(false);
    setErrorMessage("");
    setFieldErrors({});
  };

  return (
    <main className="bg-brand-light">
      {/* HERO SECTION */}
      <section className="relative isolate flex min-h-[320px] items-center overflow-hidden bg-brand-dark text-white sm:min-h-[400px] lg:min-h-[440px]">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=90"
          alt="Modern commercial building"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-brand-dark/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/50 to-brand-dark/20" />

        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-8 lg:px-5 lg:py-20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-brand-primary-light sm:text-sm">
            BOOK AN APPOINTMENT
          </p>

          <h1 className="max-w-5xl text-3xl font-arial font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[58px]">
            Start an engineering inquiry.
          </h1>

          <p className="mt-3 max-w-2xl text-sm font-arial leading-7 text-slate-300 sm:text-base sm:leading-8">
            Send your appointment requirements and our team will help contact
            you and discuss more about your needs.
          </p>
        </div>
      </section>

      {/* APPOINTMENT SECTION */}
      <section className="bg-blue-50 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          {/* CONTACT INFORMATION */}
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

          {/* FORM COLUMN */}
          <div className="w-full rounded-sm border border-brand-border bg-white p-5 shadow-sm sm:p-6 lg:p-8">
            {submitted ? (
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
                  contact you very soon.
                </p>

                <button
                  type="button"
                  onClick={handleNewAppointment}
                  className="group mt-7 inline-flex items-center justify-center text-sm font-semibold text-brand-primary cursor-pointer"
                >
                  Book another appointment
                </button>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-brand-primary">
                    APPOINTMENT REQUEST
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* GENERAL ERROR MESSAGE */}
                  {errorMessage && (
                    <div
                      role="alert"
                      className="rounded-sm border border-red-200 bg-red-50 p-3 text-xs text-red-600"
                    >
                      {errorMessage}
                    </div>
                  )}

                  {/* FULL NAME AND PHONE */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="full_name" className={labelClass}>
                        Full Name
                      </label>

                      <input
                        id="full_name"
                        name="full_name"
                        type="text"
                        autoComplete="name"
                        value={formData.full_name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        className={`${inputClass} ${
                          fieldErrors.full_name ? "border-red-400" : ""
                        }`}
                      />

                      <p className="mt-0.5 min-h-3.5 text-[11px] text-red-400">
                        {fieldErrors.full_name || ""}
                      </p>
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
                        placeholder="+256 712345678"
                        required
                        className={`${inputClass} ${
                          fieldErrors.phone ? "border-red-400" : ""
                        }`}
                      />

                      <p className="mt-0.5 min-h-3.5 text-[11px] text-red-400">
                        {fieldErrors.phone || ""}
                      </p>
                    </div>
                  </div>

                  {/* SERVICE SELECTION */}
                  <div>
                    <label htmlFor="service_id" className={labelClass}>
                      Service Required
                    </label>

                    <select
                      id="service_id"
                      name="service_id"
                      value={formData.service_id}
                      onChange={handleChange}
                      disabled={servicesLoading || services.length === 0}
                      required
                      className={`${inputClass} ${
                        fieldErrors.service_id ? "border-red-400" : ""
                      }`}
                    >
                      <option value="" className="text-slate-400">
                        {servicesLoading
                          ? "Loading services..."
                          : "Select the service you want"}
                      </option>

                      {services.map((service) => (
                        <option
                          key={service.id}
                          value={service.id}
                          className="bg-white text-brand-dark"
                        >
                          {service.name}
                        </option>
                      ))}
                    </select>

                    {servicesError && (
                      <p className="mt-1 text-[11px] text-red-500">
                        {servicesError}
                      </p>
                    )}

                    {!servicesLoading &&
                      !servicesError &&
                      services.length === 0 && (
                        <p className="mt-1 text-[11px] text-red-500">
                          No services are currently available.
                        </p>
                      )}

                    <p className="mt-0.5 min-h-3.5 text-[11px] text-red-400">
                      {fieldErrors.service_id || ""}
                    </p>
                  </div>

                  {/* DATE AND LOCATION */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="preferred_date" className={labelClass}>
                        Preferred appointment Date
                      </label>

                      <input
                        id="preferred_date"
                        name="preferred_date"
                        type="date"
                        min={today}
                        value={formData.preferred_date}
                        onChange={handleChange}
                        required
                        className={`${inputClass} ${
                          fieldErrors.preferred_date ? "border-red-400" : ""
                        }`}
                      />

                      <p className="mt-0.5 min-h-3.5 text-[11px] text-red-400">
                        {fieldErrors.preferred_date || ""}
                      </p>
                    </div>

                    <div>
                      <label htmlFor="location" className={labelClass}>
                        Your Location
                      </label>

                      <input
                        id="location"
                        name="location"
                        type="text"
                        autoComplete="street-address"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="Tell us your project location"
                        required
                        className={`${inputClass} ${
                          fieldErrors.location ? "border-red-400" : ""
                        }`}
                      />

                      <p className="mt-0.5 min-h-3.5 text-[11px] text-red-400">
                        {fieldErrors.location || ""}
                      </p>
                    </div>
                  </div>

                  {/* PROJECT DETAILS */}
                  <div>
                    <label htmlFor="project_details" className={labelClass}>
                      Project details
                    </label>

                    <textarea
                      id="project_details"
                      name="project_details"
                      rows={4}
                      value={formData.project_details}
                      onChange={handleChange}
                      placeholder="Tell us more about your project"
                      required
                      className={`${inputClass} min-h-[110px] resize-none leading-6 ${
                        fieldErrors.project_details ? "border-red-400" : ""
                      }`}
                    />

                    <p className="mt-0.5 min-h-3.5 text-[11px] text-red-400">
                      {fieldErrors.project_details || ""}
                    </p>
                  </div>

                  {/* SUBMIT BUTTON */}
                  <button
                    type="submit"
                    disabled={
                      loading || servicesLoading || services.length === 0
                    }
                    className="group flex w-full items-center justify-center gap-3 rounded-sm bg-brand-primary px-5 py-3 text-sm font-semibold text-white hover:bg-brand-primary-dark disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                  >
                    {loading ? "Sending Request..." : "Book appointment"}
                  </button>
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
