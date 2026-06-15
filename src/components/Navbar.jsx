function Navbar() {
  const navLinks = ['Home', 'About', 'Contact', 'Sign In']

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 shadow-[0_2px_14px_rgba(15,23,42,0.06)] backdrop-blur">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-10"
      >
        <a
          href="#"
          className="flex items-center gap-2 text-base font-bold text-green-600 lg:text-lg"
          aria-label="Lumina Academy home"
        >
          <span className="flex h-5 w-5 items-center justify-center text-green-600">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-current"
            >
              <path d="M13.7 2 5 13.1h6.15L9.85 22 19 10.15h-6.35L13.7 2Z" />
            </svg>
          </span>
          <span>Lumina Academy</span>
        </a>

        <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className={`transition hover:text-green-600 ${
                link === 'Home'
                  ? 'border-b-2 border-green-600 pb-1 text-green-600'
                  : ''
              }`}
            >
              {link}
            </a>
          ))}
        </div>

        <a
          href="#"
          className="rounded-md bg-green-600 px-4 py-2 text-sm font-bold text-white shadow-[0_8px_18px_rgba(22,163,74,0.25)] transition hover:bg-green-700 sm:px-5"
        >
          Join Now
        </a>
      </nav>
    </header>
  )
}

export default Navbar
