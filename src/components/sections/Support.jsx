import { IoArrowForward } from "react-icons/io5";

const questions = [
  {
    question: "What services can I ask about?",
    answer:
      "Geo-Orbitals lists building and civil construction, surveying and geospatial services, soil and geotechnical services, oil, gas and marine, procurement and logistics, and testing and environmental services. Use the service selector in the quote form to choose the closest match, or select Other.",
  },
  {
    question: "What should I include in a quote request?",
    answer:
      "Include your name and contact details, the service you need, the project location, and a clear description of the work. You can also add your company or organization if applicable.",
  },
  {
    question: "Does the website send my request automatically?",
    answer:
      "No. The form prepares a message in WhatsApp for you to review. You need to press Send in WhatsApp to submit your request. The website does not store or send the form data.",
  },
  {
    question: "Can I ask about a service that is not listed?",
    answer:
      "Yes. Choose Other in the service selector and describe what you need in the project details field. The team can review your enquiry when you send the WhatsApp message.",
  },
  {
    question: "Where is Geo-Orbitals based?",
    answer:
      "The company profile lists its headquarters in Port Harcourt, Rivers State, Nigeria. Include your project location in the enquiry so the team has the context needed to respond.",
  },
];

function Support() {
  return (
    <section
      id="support"
      aria-labelledby="support-title"
      className="scroll-mt-20 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-700 sm:text-sm">
              <span className="h-px w-8 bg-accent-gold" aria-hidden="true" />
              Helpful information
            </p>
            <h2
              id="support-title"
              className="max-w-lg text-3xl font-bold leading-tight tracking-tight text-brand-950 sm:text-4xl lg:text-5xl"
            >
              Here to help you get started.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted sm:text-lg">
              Find answers about our services and what to expect when you send
              a project enquiry.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-brand-800 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-900"
            >
              Ask about your project
              <IoArrowForward aria-hidden="true" className="h-5 w-5" />
            </a>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {questions.map(({ question, answer }) => (
              <details key={question} className="group py-5 sm:py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-sm text-left text-base font-semibold text-brand-950 marker:hidden focus-visible:outline-offset-4 sm:text-lg [&::-webkit-details-marker]:hidden">
                  {question}
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-brand-800 transition-transform group-open:rotate-45"
                  >
                    <span className="text-xl leading-none">+</span>
                  </span>
                </summary>
                <p className="max-w-3xl pr-12 pt-4 text-sm leading-7 text-muted sm:text-base">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Support;
