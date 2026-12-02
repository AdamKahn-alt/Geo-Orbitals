import logo from "../../../assets/Geo-orbitals_logo.png";

function AppLogo({ setMenuOpen, light = false }) {
  return (
    <a
      href="#home"
      className="flex shrink-0 items-center gap-3 rounded-sm"
      aria-label="Geo-Orbitals home"
      onClick={setMenuOpen ? () => setMenuOpen(false) : undefined}
    >
      <span className="h-14 w-14 overflow-hidden rounded-xl sm:h-16 sm:w-16">
        <img
          src={logo}
          alt="Geo-Orbitals globe logo"
          loading="eager"
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`text-base font-bold tracking-tight sm:text-lg ${
            light ? "text-white" : "text-brand-950"
          }`}
        >
          Geo-Orbitals
        </span>
        <span
          className={`mt-1 text-[0.6rem] font-semibold tracking-[0.14em] sm:text-[0.65rem] ${
            light ? "text-brand-200" : "text-muted"
          }`}
        >
          GLOBAL RESOURCES LIMITED
        </span>
      </span>
    </a>
  );
}

export default AppLogo;
