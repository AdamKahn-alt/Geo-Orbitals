import { IoArrowForward, IoLocationOutline } from "react-icons/io5";
import AppLogo from "./navbar/AppLogo";

const pageLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Support", href: "#support" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  return (
    <footer className="bg-brand-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:gap-16">
          <div>
            <AppLogo light />
            <p className="mt-5 max-w-sm text-sm leading-6 text-blue-100">
              We provide construction, engineering, surveying and geospatial
              services for a range of project needs.
            </p>
            <p className="mt-5 flex items-center gap-2 text-sm text-blue-100">
              <IoLocationOutline
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-accent-gold"
              />
              Port Harcourt, Rivers State, Nigeria
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-brand-200">
              Navigate
            </h2>
            <ul className="mt-3">
              {pageLinks.map(({ label, href }) => (
                <li key={href} className="border-b border-white/10 last:border-b-0">
                  <a
                    href={href}
                    className="group flex items-center justify-between gap-3 py-2.5 text-sm text-blue-100 transition-colors hover:text-accent-gold"
                  >
                    {label}
                    <span
                      aria-hidden="true"
                      className="text-brand-200 transition-transform group-hover:translate-x-1 group-hover:text-accent-gold"
                    >
                      &rarr;
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="rounded-xl border border-white/15 bg-white/5 p-5 sm:p-6">
            <p className="text-lg font-semibold">Need a quote?</p>
            <p className="mt-2 text-sm leading-6 text-blue-100">
              Tell us about the work. We’ll prepare a WhatsApp message for you
              to review and send.
            </p>
            <a
              href="#contact"
              className="mt-5 inline-flex min-h-11 items-center gap-3 rounded-md bg-accent-gold px-4 py-3 text-sm font-bold text-brand-950 transition-colors hover:bg-yellow-300"
            >
              Request a quote
              <IoArrowForward aria-hidden="true" className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-5 text-xs text-blue-200 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} Geo-Orbitals Global Resources
            Limited.
          </p>
          <a
            href="#home"
            className="w-fit font-medium transition-colors hover:text-white"
          >
            Back to top <span aria-hidden="true">&uarr;</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
