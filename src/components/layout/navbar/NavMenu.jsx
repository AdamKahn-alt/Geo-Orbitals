function NavMenu({ menuOpen, children }) {
  return (
    <div
      id="primary-navigation"
      aria-hidden={!menuOpen}
      inert={!menuOpen}
      className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none lg:hidden ${
        menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <div className="min-h-0 overflow-hidden">
        <div className="grid gap-1 border-t border-border py-3">{children}</div>
      </div>
    </div>
  );
}

export default NavMenu;
