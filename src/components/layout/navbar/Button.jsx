function Button({ setMenuOpen, text = "Request a quote" }) {
  return (
    <a
      href="#contact"
      className="mt-2 rounded-md bg-brand-800 px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-900"
      onClick={() => setMenuOpen(false)}
    >
      {text}
    </a>
  );
}

export default Button;
