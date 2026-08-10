import logo from "../../assets/logo.png";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-sm">
      <div className="w-full px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 transition hover:opacity-80">
            <img src={logo} alt="Nanang Bee Logo" className="h-10 w-10" />
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-900">Nanang Bee</span>
          </a>
          <nav className="flex items-center gap-2">
            {[
              { to: "/", label: "Home" },
              { to: "/about", label: "About" },
              { to: "/work", label: "Work" },
              { to: "/contact", label: "Contact" },
            ]
              .slice(1)
              .map((link) => (
                <a
                  key={link.to}
                  href={link.to}
                  className="rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                >
                  {link.label}
                </a>
              ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
