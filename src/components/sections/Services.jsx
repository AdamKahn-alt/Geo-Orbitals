import {
  IoBoatOutline,
  IoConstructOutline,
  IoCubeOutline,
  IoEarthOutline,
  IoFlaskOutline,
  IoMapOutline,
} from "react-icons/io5";

const services = [
  {
    number: "01",
    title: "Building & Civil Construction",
    description:
      "We handle building construction, structural works, maintenance and civil works.",
    icon: IoConstructOutline,
  },
  {
    number: "02",
    title: "Surveying & Geospatial",
    description:
      "We carry out site surveys, positioning and Geographical Information System (GIS) work.",
    icon: IoMapOutline,
  },
  {
    number: "03",
    title: "Soil & Geotechnical",
    description:
      "We investigate and test soil to assess ground conditions for construction projects.",
    icon: IoEarthOutline,
  },
  {
    number: "04",
    title: "Oil, Gas & Marine",
    description:
      "We supply oil and gas materials and equipment, and provide marine-related services.",
    icon: IoBoatOutline,
  },
  {
    number: "05",
    title: "Procurement & Logistics",
    description:
      "We provide general contracting, procurement and supplies, including oil tools and equipment.",
    icon: IoCubeOutline,
  },
  {
    number: "06",
    title: "Testing & Environmental",
    description:
      "Our work includes testing, waste disposal and related environmental services.",
    icon: IoFlaskOutline,
  },
];

function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="scroll-mt-20 bg-surface-alt py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-700 sm:text-sm">
            <span className="h-px w-8 bg-accent-gold" aria-hidden="true" />
            What we do
            <span className="h-px w-8 bg-accent-gold" aria-hidden="true" />
          </p>
          <h2
            id="services-title"
            className="text-3xl font-bold leading-tight tracking-tight text-brand-950 sm:text-4xl lg:text-5xl"
          >
            Services to support your project
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            We work across construction, surveying, soil investigation and
            supply. Explore our services and find the right place to start.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {services.map(({ number, title, description, icon: Icon }) => (
            <article
              key={number}
              className="group rounded-xl border border-border bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-950/5 motion-reduce:transition-none sm:p-7"
            >
              <div className="flex items-start justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-brand-50 text-brand-800 transition-colors group-hover:bg-brand-800 group-hover:text-white">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <span className="text-sm font-semibold tracking-wider text-brand-300">
                  {number}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-bold tracking-tight text-brand-950">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted sm:text-base sm:leading-7">
                {description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-xl bg-brand-950 px-6 py-7 text-white sm:flex-row sm:items-center sm:px-8 lg:mt-12">
          <div>
            <p className="text-lg font-semibold">Need help with a project?</p>
            <p className="mt-1 text-sm text-blue-100">
              Tell us what you need and we’ll discuss the next step.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent-gold px-5 py-3 text-sm font-bold text-brand-950 transition-colors hover:bg-yellow-300"
          >
            Contact our team
            <span className="ml-3 text-lg" aria-hidden="true">
              &rarr;
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Services;
