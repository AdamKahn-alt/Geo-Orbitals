import { IoArrowForward, IoDocumentTextOutline } from "react-icons/io5";

function Projects() {
  // const projects = [
  //   {
  //     name: "Approved project name",
  //     description: "Approved summary of the work.",
  //     image: projectImage,
  //     location: "Approved location",
  //     service: "Relevant service",
  //   },
  // ];

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-20 overflow-hidden bg-brand-950 py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
        <div>
          <p className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-200 sm:text-sm">
            <span className="h-px w-8 bg-accent-gold" aria-hidden="true" />
            Project experience
          </p>
          <h2
            id="projects-title"
            className="max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
          >
            Experience built across project teams.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-blue-100 sm:text-lg sm:leading-8">
            Geo-Orbitals’ company profile notes that its professionals have
            contributed to teams delivering construction and other projects.
            We’re preparing approved case studies so the work featured here is
            specific, accurate, and properly represented.
          </p>

          <a
            href="#contact"
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-accent-gold px-6 py-3 text-sm font-bold text-brand-950 transition-colors hover:bg-yellow-300"
          >
            Discuss your project
            <IoArrowForward aria-hidden="true" className="h-5 w-5" />
          </a>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-8 rounded-full bg-brand-700/25 blur-3xl"
          />
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-brand-900/70 shadow-2xl shadow-black/20">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:44px_44px]"
            />
            <div className="relative p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-200">
                    Portfolio
                  </p>
                  <p className="mt-2 text-lg font-semibold text-white sm:text-xl">
                    Case studies
                  </p>
                </div>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-accent-gold">
                  <IoDocumentTextOutline
                    aria-hidden="true"
                    className="h-5 w-5"
                  />
                </span>
              </div>

              <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-brand-950/60 p-4 sm:p-5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 640 300"
                  className="h-auto w-full"
                  fill="none"
                >
                  <g stroke="#93c5fd" strokeOpacity=".38" strokeWidth="1.5">
                    <path d="M22 212c71-27 102-88 173-72 70 16 81 71 155 43 65-25 113-95 268-79" />
                    <path d="M22 233c71-27 102-88 173-72 70 16 81 71 155 43 65-25 113-95 268-79" />
                    <path d="M22 254c71-27 102-88 173-72 70 16 81 71 155 43 65-25 113-95 268-79" />
                    <path d="M22 275c71-27 102-88 173-72 70 16 81 71 155 43 65-25 113-95 268-79" />
                  </g>
                  <g stroke="#dbeafe" strokeOpacity=".75" strokeWidth="2">
                    <path d="M115 190V95h72v95M187 190V63h91v127M278 190V110h77v80M355 190V80h102v110M457 190v-57h64v57" />
                    <path d="M132 113h17m21 0h8m-46 22h17m21 0h8m-46 22h17m21 0h8m24-78h20m21 0h20m-61 25h20m21 0h20m-61 25h20m21 0h20m-61 25h20m21 0h20m-30-63h18m22 0h18m-58 24h18m22 0h18m-58 24h18m22 0h18m-25-49h20m24 0h20m-64 25h20m24 0h20m-64 25h20m24 0h20m-46 24h12m18 0h12m18 0h12m18 0h12" />
                    <path d="M66 190h508" />
                  </g>
                  <g stroke="#f2b51b" strokeWidth="2">
                    <path d="M320 38v199M67 143h507" strokeDasharray="4 8" />
                    <circle cx="320" cy="143" r="7" fill="#f2b51b" />
                    <circle cx="320" cy="143" r="18" strokeOpacity=".7" />
                  </g>
                  <g fill="#f2b51b">
                    <circle cx="115" cy="95" r="4" />
                    <circle cx="278" cy="63" r="4" />
                    <circle cx="457" cy="80" r="4" />
                    <circle cx="521" cy="133" r="4" />
                  </g>
                  <g fill="#dbeafe" fontFamily="sans-serif" fontSize="10">
                    <text x="22" y="31">
                      SITE PLAN / FIELD NOTES
                    </text>
                    <text x="465" y="286">
                      SURVEY • DESIGN • BUILD
                    </text>
                  </g>
                </svg>
              </div>

              <div className="mt-5 border-t border-white/15 pt-5">
                <p className="text-sm font-semibold text-white">
                  Approved project details are being prepared.
                </p>
                <p className="mt-2 text-sm leading-6 text-blue-100">
                  Project names, descriptions, and imagery will be added here
                  once supplied and approved for publication.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
