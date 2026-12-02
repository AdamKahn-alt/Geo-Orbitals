import { IoCompassOutline, IoLocationOutline } from "react-icons/io5";

function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-20 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <p className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-700 sm:text-sm">
              <span className="h-px w-8 bg-accent-gold" aria-hidden="true" />
              About Geo-Orbitals
            </p>
            <h2
              id="about-title"
              className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-brand-950 sm:text-4xl lg:text-5xl"
            >
              Insight and expertise for work that moves communities forward.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Established in 2022 and based in Port Harcourt, Geo-Orbitals
              Global Resources Limited brings together services across
              construction, civil engineering, surveying, geospatial
              information, soil investigation, procurement and logistics.
            </p>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted">
              The company profile describes an approach grounded in creative
              ideas, evolving technologies and proven methodologies—supporting
              project needs from understanding the site to delivering the work.
            </p>

            <a
              href="#services"
              className="mt-8 inline-flex items-center gap-3 rounded-sm text-sm font-bold text-brand-800 transition-colors hover:text-brand-600"
            >
              Discover our services
              <span aria-hidden="true" className="text-lg">
                &rarr;
              </span>
            </a>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-3xl bg-brand-100/70 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-2xl bg-brand-950 p-6 text-white shadow-xl shadow-brand-950/10 sm:p-8">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:40px_40px]"
              />
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-200">
                      Grounded in understanding
                    </p>
                    <p className="mt-2 text-lg font-semibold sm:text-xl">
                      From site insight to practical solutions
                    </p>
                  </div>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-accent-gold">
                    <IoCompassOutline
                      aria-hidden="true"
                      className="h-6 w-6"
                    />
                  </span>
                </div>

                <svg
                  aria-hidden="true"
                  viewBox="0 0 560 280"
                  className="mt-5 h-auto w-full"
                  fill="none"
                >
                  <g stroke="#93c5fd" strokeOpacity=".42" strokeWidth="1.5">
                    <path d="M25 201c65-83 111-80 166-24 47 48 90 44 131-25 46-77 108-91 213-31" />
                    <path d="M23 221c67-83 112-78 167-22 48 49 91 45 132-24 45-77 108-91 211-32" />
                    <path d="M22 241c68-82 113-78 168-21 48 49 91 45 132-24 46-77 109-91 211-32" />
                    <path d="M20 261c69-82 114-78 169-20 48 49 91 44 132-25 46-76 109-90 211-31" />
                  </g>
                  <g stroke="#dbeafe" strokeOpacity=".55" strokeWidth="1.5">
                    <path d="M87 73h386M87 73v119M473 73v119" />
                    <path d="M111 97h97v95h-97zM208 97h97v95h-97zM305 97h97v95h-97zM402 97h47v95h-47z" />
                    <path d="M159 73v24m97-24v24m97-24v24m73-24v24" />
                    <path d="M135 121h49m-49 23h49m-49 23h49m48-46h49m-49 23h49m-49 23h49m48-46h49m-49 23h49m-49 23h49m-25-46h23m-23 23h23m-23 23h23" />
                  </g>
                  <g stroke="#f2b51b" strokeWidth="2">
                    <path d="M280 48v187M73 144h414" strokeDasharray="4 7" />
                    <circle cx="280" cy="144" r="8" fill="#f2b51b" />
                    <circle cx="280" cy="144" r="19" strokeOpacity=".7" />
                  </g>
                  <g fill="#f2b51b">
                    <circle cx="87" cy="73" r="4" />
                    <circle cx="473" cy="73" r="4" />
                    <circle cx="87" cy="192" r="4" />
                    <circle cx="473" cy="192" r="4" />
                  </g>
                  <g fill="#dbeafe" fontFamily="sans-serif" fontSize="10">
                    <text x="25" y="34">FIELD STUDY / 01</text>
                    <text x="379" y="263">SITE • SURVEY • BUILD</text>
                  </g>
                </svg>

                <div className="mt-2 flex flex-col gap-3 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2 text-sm text-blue-100">
                    <IoLocationOutline
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 text-accent-gold"
                    />
                    Port Harcourt, Nigeria
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-200">
                    Established 2022
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-5 border-t border-border pt-10 md:grid-cols-3 lg:mt-20 lg:gap-6">
          <article className="rounded-xl bg-surface-alt p-6 sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
              Our mission
            </p>
            <p className="mt-4 text-base leading-7 text-body">
              To deliver innovative and sustainable construction and
              engineering solutions that enhance quality of life and create
              value for clients and communities.
            </p>
          </article>

          <article className="rounded-xl bg-brand-950 p-6 text-white sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-200">
              Our vision
            </p>
            <p className="mt-4 text-base leading-7 text-blue-100">
              To be a global resource company recognized for excellence in
              building and engineering, with a commitment to safety,
              environmental stewardship and technological advancement.
            </p>
          </article>

          <article className="rounded-xl border border-border bg-white p-6 sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
              Our values
            </p>
            <div className="mt-4 space-y-4">
              <div>
                <h3 className="font-semibold text-brand-950">Integrity</h3>
                <p className="mt-1 text-sm leading-6 text-muted">
                  Honesty and transparency in every engagement.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-brand-950">Quality</h3>
                <p className="mt-1 text-sm leading-6 text-muted">
                  A commitment to dependable service and results.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default About;
