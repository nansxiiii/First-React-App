import { Link } from "react-router";

type NavLink = {
  to: string;
  label: string;
};

type NavbarProps = {
  links?: NavLink[];
};

export function Navbar({ links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/work", label: "Work" },
  { to: "/contact", label: "Contact" },
] }: NavbarProps) {
  return (
    <nav className="mx-auto mb-6 flex w-full max-w-7xl items-center justify-between rounded-full border border-slate-200 bg-white/90 px-4 py-3 shadow-sm backdrop-blur sm:px-6">
      <Link to="/" className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-900">
        Nanang Bee
      </Link>
      <div className="flex items-center gap-2">
        {links
          .filter((link) => link.to !== "/")
          .map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              {link.label}
            </Link>
          ))}
      </div>
    </nav>
  );
}
