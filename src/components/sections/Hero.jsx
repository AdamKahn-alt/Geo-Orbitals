function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-brand-950 text-white"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-800 via-brand-950 to-slate-950"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_right,black,transparent)]"
      />

      <div className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8 lg:py-24">
        <div className="relative z-10 max-w-2xl">
          <p className="mb-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-200 sm:text-sm">
            <span className="h-px w-8 bg-accent-gold" aria-hidden="true" />
            Geo-Orbitals Global Resources Limited
          </p>

          <h1
            id="hero-title"
            className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Engineering progress,{" "}
            <span className="text-brand-300">built on solid ground.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-7 text-blue-100 sm:text-lg sm:leading-8">
            We handle construction, civil engineering, surveying and
            geotechnical work. Our focus is on understanding each project and
            delivering practical, quality solutions.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#services"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-accent-gold px-6 py-3 text-sm font-bold text-brand-950 transition-colors hover:bg-yellow-300"
            >
              Explore our services
              <span className="ml-3 text-lg" aria-hidden="true">
                &rarr;
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/35 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Talk to our team
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3 border-t border-white/15 pt-5 text-sm text-blue-100">
            <svg
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-accent-gold"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            Port Harcourt, Rivers State, Nigeria
            <span className="mx-1 h-1 w-1 rounded-full bg-accent-gold" />
            Established 2022
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-5 rounded-full bg-brand-500/15 blur-3xl"
          />
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-brand-900/70 p-3 shadow-2xl shadow-black/30 sm:p-5">
            <div className="flex items-center justify-between border-b border-white/15 px-2 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-200">
                  Survey · Design · Build
                </p>
                <p className="mt-1 text-sm text-white/70">
                  Grounded in insight
                </p>
              </div>
              <span className="rounded-full border border-accent-gold/50 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-accent-gold">
                Engineering
              </span>
            </div>

            <svg
              aria-hidden="true"
              viewBox="0 0 600 440"
              role="presentation"
              className="mt-3 h-auto w-full"
              fill="none"
            >
              <defs>
                <linearGradient id="hero-panel" x1="0" y1="0" x2="600" y2="440">
                  <stop stopColor="#0b3b78" />
                  <stop offset="1" stopColor="#071b3a" />
                </linearGradient>
                <linearGradient id="hero-building" x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor="#60a5fa" stopOpacity=".48" />
                  <stop offset="1" stopColor="#1689f5" stopOpacity=".08" />
                </linearGradient>
                <pattern
                  id="hero-grid"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M40 0H0V40"
                    stroke="#bfdbfe"
                    strokeOpacity=".12"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>

              <rect
                x="1"
                y="1"
                width="598"
                height="438"
                rx="16"
                fill="url(#hero-panel)"
              />
              <rect
                x="1"
                y="1"
                width="598"
                height="438"
                rx="16"
                fill="url(#hero-grid)"
              />

              <g stroke="#93c5fd" strokeOpacity=".3" strokeWidth="1.2">
                <path d="M34 344c95-42 156-37 241-10 91 29 167 20 291-31" />
                <path d="M34 365c95-42 156-37 241-10 91 29 167 20 291-31" />
                <path d="M34 386c95-42 156-37 241-10 91 29 167 20 291-31" />
                <path d="M34 407c95-42 156-37 241-10 91 29 167 20 291-31" />
              </g>

              <g stroke="#bfdbfe" strokeOpacity=".75" strokeWidth="1.5">
                <path d="M72 302h456" strokeDasharray="5 8" />
                <path d="M300 64v260" strokeDasharray="5 8" />
                <circle cx="300" cy="226" r="112" />
                <circle cx="300" cy="226" r="78" />
                <circle cx="300" cy="226" r="43" />
              </g>

              <g stroke="#f2b51b" strokeWidth="2">
                <path d="M300 85v282" strokeDasharray="3 8" />
                <circle cx="300" cy="226" r="7" fill="#f2b51b" />
                <path d="M286 226h28M300 212v28" />
              </g>

              <g>
                <path
                  d="M151 302V192h69v110M220 302V143h77v159M297 302V176h61v126M358 302V117h90v185M448 302V213h39v89"
                  fill="url(#hero-building)"
                  stroke="#bfdbfe"
                  strokeWidth="2"
                />
                <path
                  d="M170 212h13m18 0h8m-39 24h13m18 0h8m-39 24h13m18 0h8m5-99h14m18 0h14m-46 24h14m18 0h14m-46 24h14m18 0h14m-27 24h14m18 0h14m-8-45h12m18 0h12m-42 24h12m18 0h12m-42 24h12m18 0h12m-24-87h14m21 0h14m-49 24h14m21 0h14m-49 24h14m21 0h14m-28 24h14m-142 48h336"
                  stroke="#dbeafe"
                  strokeOpacity=".8"
                  strokeWidth="2"
                />
              </g>

              <g stroke="#f2b51b" strokeWidth="2">
                <path d="M450 116V65h-82" />
                <path d="M368 65h132m-14-12 14 12-14 12" />
                <path d="M434 65v-24" />
              </g>

              <g fill="#f2b51b">
                <circle cx="72" cy="302" r="4" />
                <circle cx="528" cy="302" r="4" />
                <circle cx="300" cy="64" r="4" />
              </g>

              <g fill="#dbeafe" fontFamily="sans-serif" fontSize="11">
                <text x="34" y="52">GEOORBITALS / FIELD NOTES</text>
                <text x="34" y="425">SURVEY GRID  ·  04°N  07°E</text>
                <text x="443" y="93" fill="#f2b51b">BUILD WITH PURPOSE</text>
              </g>
            </svg>
          </div>
          <div className="absolute -bottom-5 left-5 rounded-lg border border-white/15 bg-brand-900 px-4 py-3 shadow-xl sm:left-8 sm:px-5">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-brand-200">
              Core capabilities
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              Construction · Surveying · Geotechnical
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
