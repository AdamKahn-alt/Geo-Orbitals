function NavLink({ links, closeMenu = false, setMenuOpen }) {
  return links.map(({ label, href }) => (
    <a
      key={href}
      href={href}
      className="block rounded-md px-3 py-3 text-sm font-medium text-body transition-colors hover:bg-surface-alt hover:text-brand-800 focus-visible:text-brand-700 lg:rounded-sm lg:px-0 lg:py-0 lg:hover:bg-transparent lg:hover:text-brand-700"
      onClick={
        closeMenu
          ? () => {
              setMenuOpen(false);
            }
          : undefined
      }
    >
      {label}
    </a>
  ));
}

export default NavLink;
