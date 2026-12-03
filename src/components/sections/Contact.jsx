import { useState } from "react";
import { IoArrowForward, IoLocationOutline } from "react-icons/io5";

// Temporary recipient provided for development; replace before launch.
const WHATSAPP_NUMBER = "2347052090742";

const serviceOptions = [
  "Building & Civil Construction",
  "Surveying & Geospatial",
  "Soil & Geotechnical",
  "Oil, Gas & Marine",
  "Procurement & Logistics",
  "Testing & Environmental",
  "Other",
];

function Contact() {
  const [whatsAppUrl, setWhatsAppUrl] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const organization = formData.get("organization");
    const message = [
      "Hello Geo-Orbitals, I would like to request a quotation.",
      "",
      `Full name: ${formData.get("name")}`,
      ...(organization ? [`Company / organization: ${organization}`] : []),
      `Email: ${formData.get("email")}`,
      `Phone / WhatsApp: ${formData.get("phone")}`,
      `Service requested: ${formData.get("service")}`,
      `Project location: ${formData.get("location")}`,
      "",
      "Project details:",
      formData.get("details"),
    ].join("\n");

    setWhatsAppUrl(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    );
  }

  function clearPreparedMessage() {
    setWhatsAppUrl("");
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-20 bg-surface-alt py-20 sm:py-24 lg:py-25"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-700 sm:text-sm">
            <span className="h-px w-8 bg-accent-gold" aria-hidden="true" />
            Start a conversation
            <span className="h-px w-8 bg-accent-gold" aria-hidden="true" />
          </p>
          <h2
            id="contact-title"
            className="text-3xl font-bold leading-tight tracking-tight text-brand-950 sm:text-4xl lg:text-5xl"
          >
            Tell us what you’re working on
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            Fill in the details below and we’ll put them into a WhatsApp
            message for you to review before sending.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
          <aside className="relative isolate flex flex-col overflow-hidden rounded-2xl bg-brand-950 p-7 text-white sm:p-9">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-800 via-brand-950 to-slate-950"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:40px_40px]"
            />
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-200">
              Request a quotation
            </p>
            <h3 className="mt-4 max-w-sm text-2xl font-bold leading-snug sm:text-3xl">
              Let’s start with what you need.
            </h3>
            <p className="mt-4 max-w-md text-sm leading-6 text-blue-100 sm:text-base sm:leading-7">
              Tell us which service you need, where the project is, and what
              you’d like us to do. We’ll prepare your details as a WhatsApp
              message that you can check before sending.
            </p>

            <div className="mt-8 rounded-xl border border-white/15 bg-white/5 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-200">
                What happens next
              </p>
              <ol className="mt-4 space-y-4">
                <li className="flex items-start gap-3 text-sm text-blue-50">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-gold text-xs font-bold text-brand-950">
                    1
                  </span>
                  Complete the project details.
                </li>
                <li className="flex items-start gap-3 text-sm text-blue-50">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-gold text-xs font-bold text-brand-950">
                    2
                  </span>
                  Review the prepared message in WhatsApp.
                </li>
                <li className="flex items-start gap-3 text-sm text-blue-50">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-gold text-xs font-bold text-brand-950">
                    3
                  </span>
                  Press Send in WhatsApp to submit your request.
                </li>
              </ol>
            </div>

            <div className="mt-auto flex items-center gap-3 border-t border-white/15 pt-6 sm:mt-10">
              <IoLocationOutline
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-accent-gold"
              />
              <span className="text-sm text-blue-100">
                Port Harcourt, Rivers State, Nigeria
              </span>
            </div>
          </aside>

          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8 lg:p-9">
            <form className="grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="quote-name"
                  className="mb-2 block text-sm font-semibold text-brand-950"
                >
                  Full name <span className="text-accent-red">*</span>
                </label>
                <input
                  id="quote-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  maxLength={100}
                  onChange={clearPreparedMessage}
                  className="min-h-12 w-full rounded-md border border-border bg-white px-4 py-3 text-sm text-brand-950 placeholder:text-muted focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              </div>

              <div>
                <label
                  htmlFor="quote-organization"
                  className="mb-2 block text-sm font-semibold text-brand-950"
                >
                  Company or organization{" "}
                  <span className="font-normal text-muted">(optional)</span>
                </label>
                <input
                  id="quote-organization"
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  placeholder="Organization name"
                  maxLength={120}
                  onChange={clearPreparedMessage}
                  className="min-h-12 w-full rounded-md border border-border bg-white px-4 py-3 text-sm text-brand-950 placeholder:text-muted focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              </div>

              <div>
                <label
                  htmlFor="quote-email"
                  className="mb-2 block text-sm font-semibold text-brand-950"
                >
                  Email address <span className="text-accent-red">*</span>
                </label>
                <input
                  id="quote-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  maxLength={254}
                  onChange={clearPreparedMessage}
                  className="min-h-12 w-full rounded-md border border-border bg-white px-4 py-3 text-sm text-brand-950 placeholder:text-muted focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              </div>

              <div>
                <label
                  htmlFor="quote-phone"
                  className="mb-2 block text-sm font-semibold text-brand-950"
                >
                  Phone or WhatsApp number{" "}
                  <span className="text-accent-red">*</span>
                </label>
                <input
                  id="quote-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+234..."
                  required
                  maxLength={30}
                  onChange={clearPreparedMessage}
                  className="min-h-12 w-full rounded-md border border-border bg-white px-4 py-3 text-sm text-brand-950 placeholder:text-muted focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              </div>

              <div>
                <label
                  htmlFor="quote-service"
                  className="mb-2 block text-sm font-semibold text-brand-950"
                >
                  Service required <span className="text-accent-red">*</span>
                </label>
                <select
                  id="quote-service"
                  name="service"
                  required
                  defaultValue=""
                  onChange={clearPreparedMessage}
                  className="min-h-12 w-full rounded-md border border-border bg-white px-4 py-3 text-sm text-brand-950 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {serviceOptions.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="quote-location"
                  className="mb-2 block text-sm font-semibold text-brand-950"
                >
                  Project location <span className="text-accent-red">*</span>
                </label>
                <input
                  id="quote-location"
                  name="location"
                  type="text"
                  autoComplete="address-level2"
                  placeholder="City, state, or site location"
                  required
                  maxLength={160}
                  onChange={clearPreparedMessage}
                  className="min-h-12 w-full rounded-md border border-border bg-white px-4 py-3 text-sm text-brand-950 placeholder:text-muted focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="quote-details"
                  className="mb-2 block text-sm font-semibold text-brand-950"
                >
                  Tell us about the project{" "}
                  <span className="text-accent-red">*</span>
                </label>
                <textarea
                  id="quote-details"
                  name="details"
                  rows="5"
                  placeholder="What work do you need done? Include any useful requirements or details."
                  required
                  maxLength={3000}
                  onChange={clearPreparedMessage}
                  className="w-full resize-y rounded-md border border-border bg-white px-4 py-3 text-sm text-brand-950 placeholder:text-muted focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
                <p className="mt-2 text-xs leading-5 text-muted">
                  Please avoid including sensitive personal or financial
                  information.
                </p>
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-md bg-brand-800 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-900 focus-visible:outline-offset-2 sm:w-auto"
                >
                  Prepare WhatsApp request
                  <IoArrowForward aria-hidden="true" className="h-5 w-5" />
                </button>
                <p
                  className="mt-3 text-sm text-muted"
                  aria-live="polite"
                  role="status"
                >
                  {whatsAppUrl
                    ? "Your message is ready. Open WhatsApp to review it and press Send."
                    : "Your information is not stored or sent by this website."}
                </p>
                {whatsAppUrl && (
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-md bg-[#128c4a] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0f743d] focus-visible:outline-offset-2 sm:w-auto"
                  >
                    Open WhatsApp to review &amp; send
                    <IoArrowForward aria-hidden="true" className="h-5 w-5" />
                  </a>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
