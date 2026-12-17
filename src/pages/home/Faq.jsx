import { useState } from "react";
import {
  ChevronDown,
  ShieldCheck,
  CheckCircle2,
  Network,
  Server,
  Headset,
  Home,
  Building2,
  ArrowRight,
  Phone,
  HelpCircle,
  Lock,
  RefreshCw,
  Eye,
} from "lucide-react";

const faqItems = [
  {
    question: "What types of security systems do you install?",
    answer: (
      <>
        We install and integrate a range of security systems to help protect
        homes, businesses and industrial premises, including:
        <ul className="mt-3 space-y-2">
          {[
            "High-definition CCTV cameras with remote monitoring.",
            "Biometric and card-based access control systems.",
            "Intruder alarms and perimeter security systems.",
            "Fire detection and alarm systems.",
            "Integrated security and smart building solutions.",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2
                size={17}
                className="mt-0.5 shrink-0 text-brand-primary"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    question: "Do you offer domestic, commercial and industrial services?",
    answer: (
      <>
        Yes. We provide services tailored to different environments and project
        requirements.
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              title: "Domestic",
              icon: Home,
              items: [
                "Home electrical installations",
                "CCTV and home security",
                "Fire alarm installation",
                "Smart home solutions",
              ],
            },
            {
              title: "Commercial",
              icon: Building2,
              items: [
                "Office security systems",
                "Access control installations",
                "Fire safety systems",
                "Network infrastructure",
              ],
            },
            {
              title: "Industrial",
              icon: Network,
              items: [
                "Industrial electrical systems",
                "Surveillance installations",
                "Fire detection systems",
                "Network infrastructure",
              ],
            },
          ].map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.title}
                className="rounded-md bg-brand-primary-soft p-4"
              >
                <div className="mb-3 flex items-center gap-2 text-brand-primary">
                  <Icon size={19} />
                  <h4 className="text-sm font-bold text-brand-dark">
                    {category.title}
                  </h4>
                </div>

                <ul className="space-y-2 text-xs leading-5 text-brand-gray">
                  {category.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </>
    ),
  },
  {
    question: "How do you protect customer data and connected systems?",
    answer: (
      <>
        We consider security during system planning, installation and
        configuration. Depending on the project, our approach may include:
        <ul className="mt-3 space-y-2">
          {[
            {
              icon: ShieldCheck,
              text: "Appropriate security configurations and access permissions.",
            },
            {
              icon: Lock,
              text: "Secure credentials and protected system access.",
            },
            {
              icon: RefreshCw,
              text: "Software updates and security maintenance where applicable.",
            },
            {
              icon: Eye,
              text: "Guidance on monitoring and responsible system use.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <li key={item.text} className="flex items-start gap-2">
                <Icon
                  size={17}
                  className="mt-0.5 shrink-0 text-brand-primary"
                />
                <span>{item.text}</span>
              </li>
            );
          })}
        </ul>
      </>
    ),
  },
  {
    question: "What IT support services do you provide?",
    answer: (
      <>
        We provide practical IT and networking services to help clients maintain
        reliable and efficient technology infrastructure.
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              icon: Network,
              title: "Network Setup",
              description:
                "Network installation, configuration and troubleshooting.",
            },
            {
              icon: Server,
              title: "IT Infrastructure",
              description:
                "Computer systems, equipment and infrastructure support.",
            },
            {
              icon: Headset,
              title: "Technical Support",
              description:
                "Technical assistance, maintenance and troubleshooting.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-md bg-brand-primary-soft p-4"
              >
                <Icon size={23} className="mb-3 text-brand-primary" />
                <h4 className="text-sm font-bold text-brand-dark">
                  {item.title}
                </h4>
                <p className="mt-1 text-xs leading-5 text-brand-gray">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </>
    ),
  },
  {
    question: "What is the process for starting a new installation project?",
    answer: (
      <>
        We follow a structured process to understand your needs and deliver an
        appropriate solution.
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            {
              number: "01",
              title: "Consultation",
              description: "Understand your requirements.",
            },
            {
              number: "02",
              title: "Assessment",
              description: "Evaluate the installation site.",
            },
            {
              number: "03",
              title: "Installation",
              description: "Install and configure the system.",
            },
            {
              number: "04",
              title: "Testing & Support",
              description: "Test operation and provide guidance.",
            },
          ].map((step) => (
            <div
              key={step.number}
              className="rounded-md bg-brand-primary-soft p-3"
            >
              <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-white">
                {step.number}
              </span>

              <h4 className="text-xs font-bold text-brand-dark">
                {step.title}
              </h4>

              <p className="mt-1 text-xs leading-5 text-brand-gray">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    question: "Do you provide maintenance after installation?",
    answer: (
      <>
        Yes. We can provide maintenance, troubleshooting and technical
        assistance for installed systems. The support arrangements and
        maintenance schedule depend on the type of system and the agreement made
        for your project.
      </>
    ),
  },
  {
    question: "How can I request a quotation or book your services?",
    answer: (
      <>
        You can contact us through our website inquiry form, call our team or
        request an appointment. Share your location, the service you need and a
        brief description of your requirements. We will review your request and
        guide you on the next steps.
      </>
    ),
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex((currentIndex) => (currentIndex === index ? null : index));
  };

  return (
    <section className="relative overflow-hidden bg-brand-light px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      {/* Background Accent */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-brand-primary/5 blur-3xl" />

      <div className="relative mx-auto max-w-[1000px]">
        {/* Section Heading */}
        <div className="mb-10 text-center sm:mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-sm bg-brand-primary-soft px-4 py-2 text-brand-primary">
            <HelpCircle size={15} />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em]">
              Frequently Asked Questions
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl lg:text-[42px]">
            Questions? We Have Answers.
          </h2>

          <div className="mx-auto mt-4 h-[3px] w-12 bg-brand-primary" />

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-brand-gray sm:text-base">
            Find answers to common questions about our electrical, security and
            IT installation services.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqItems.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <article
                key={faq.question}
                className={`overflow-hidden rounded-md border bg-white transition-shadow duration-300 ${
                  isOpen
                    ? "border-brand-border shadow-md"
                    : "border-brand-border shadow-sm hover:shadow-md"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="flex w-full items-center justify-between gap-4 px-4 py-5 text-left sm:px-6"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-xs font-bold transition-colors duration-300 ${
                        isOpen
                          ? "bg-brand-primary text-white"
                          : "bg-brand-primary-soft text-brand-primary"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`text-sm font-semibold leading-6 sm:text-base ${
                        isOpen ? "text-brand-primary" : "text-brand-dark"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </span>

                  <ChevronDown
                    size={19}
                    className={`shrink-0 text-brand-primary transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  id={`faq-answer-${index}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-brand-border px-4 pb-5 pt-4 text-sm leading-7 text-brand-gray sm:px-6 sm:pl-[4.25rem]">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Contact Area */}
        <div className="mt-10 border-t border-brand-border pt-8 text-center sm:mt-12">
          <p className="mb-5 text-sm text-brand-gray sm:text-base">
            Still have questions? Our team is ready to assist you.
          </p>

          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="tel:+256760271098"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-primary-dark"
            >
              <Phone size={16} />
              Contact Our Team
              <ArrowRight size={16} />
            </a>

            <a
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-brand-border bg-white px-6 py-3 text-sm font-semibold text-brand-dark transition-colors duration-300 hover:border-brand-primary hover:text-brand-primary"
            >
              Explore Our Services
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
