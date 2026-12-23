import { useState } from "react";
import {
  ChevronDown,
  CheckCircle2,
  Network,
  Server,
  Headset,
  Home,
  Building2,
  ArrowRight,
  Phone,
} from "lucide-react";

const faqItems = [
  {
    question: "What security and safety systems do you install?",
    answer: (
      <>
        We install a range of security and safety systems for homes, businesses
        and industrial premises, including:
        <ul className="mt-3 space-y-2">
          {[
            "CCTV camera installation and remote monitoring.",
            "Electric fence and perimeter security installation.",
            "Intruder alarm and motion detection systems.",
            "Fingerprint access control and intercom installation.",
            "Automatic gate installation.",
            "Fire detection and alarm systems.",
            "GPS tracking installation.",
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
        Yes. We provide installation services suited to different environments
        and project requirements.
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              title: "Domestic",
              icon: Home,
              items: [
                "Home CCTV and security systems",
                "Electric fence and automatic gates",
                "Electrical and lighting installation",
                "Air conditioning and water heaters",
                "Solar panel installation",
              ],
            },
            {
              title: "Commercial",
              icon: Building2,
              items: [
                "Office CCTV and access control",
                "Fire alarms and intruder alarms",
                "Intercom and automatic gates",
                "Network and POS installation",
                "Office lighting and AC installation",
              ],
            },
            {
              title: "Industrial",
              icon: Network,
              items: [
                "Industrial CCTV and perimeter security",
                "Fire detection and alarm systems",
                "Electrical installations",
                "LAN and WAN network setup",
                "Elevator and escalator installation",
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
    question: "What electrical and installation services do you provide?",
    answer: (
      <>
        We provide electrical and equipment installation services for different
        types of properties, including:
        <ul className="mt-3 space-y-2">
          {[
            "Electrical installation and wiring.",
            "Office and compound lighting installation.",
            "Air conditioning and refrigeration installation.",
            "Water heater installation.",
            "Elevator and escalator installation.",
            "Solar panel installation and solar system sizing.",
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
    question: "What IT and networking services do you provide?",
    answer: (
      <>
        We install and support technology infrastructure that helps businesses
        and organisations stay connected and operate efficiently.
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              icon: Network,
              title: "Network Setup",
              description:
                "LAN and WAN network installation and configuration.",
            },
            {
              icon: Server,
              title: "POS Systems",
              description: "Point-of-sale system installation and setup.",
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
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex((currentIndex) => (currentIndex === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-brand-light px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="relative mx-auto max-w-[1000px]">
        {/* Section Heading */}
        <div className="mb-10 text-center sm:mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-sm px-4 py-2 text-brand-primary">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em]">
              Frequently Asked Questions
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl lg:text-[42px]">
            Questions? We Have Answers.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-brand-gray sm:text-base">
            Find answers to common questions about our security, electrical and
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
                className="overflow-hidden rounded-md border border-brand-border bg-white"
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
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-xs font-bold ${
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
              Talk to an Engineer
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
