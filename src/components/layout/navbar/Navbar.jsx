import { useState } from "react";
import { IoClose, IoMenu } from "react-icons/io5";
import AppLogo from "./AppLogo";
import NavLink from "./NavLink";
import NavMenu from "./NavMenu";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Support", href: "#support" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      aria-label="Main navigation"
      className="sticky top-0 z-50 w-full border-b border-border bg-white"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-20 items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <AppLogo setMenuOpen={setMenuOpen} />

          <div className="hidden items-center justify-center gap-6 lg:flex">
            <NavLink links={links} />
          </div>

          <a
            href="#contact"
            className="hidden justify-self-end rounded-md bg-brand-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-900 lg:block"
          >
            Request a quote
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border text-brand-950 transition-colors hover:bg-surface-alt focus-visible:outline-offset-2 lg:hidden"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <IoClose aria-hidden="true" className="h-6 w-6" />
            ) : (
              <IoMenu aria-hidden="true" className="h-6 w-6" />
            )}
          </button>
        </div>

        <NavMenu menuOpen={menuOpen}>
          <NavLink
            links={links}
            closeMenu={true}
            setMenuOpen={setMenuOpen}
          />
          <a
            href="#contact"
            className="mt-2 rounded-md bg-brand-800 px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-900"
            onClick={() => setMenuOpen(false)}
          >
            Request a quote
          </a>
        </NavMenu>
      </div>
    </nav>
  );
}

export default Navbar;
