import { Link } from "react-router";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-slate-200 bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
          {/* Brand Section */}
          <div className="flex flex-col gap-2">
            <Link
              to="/"
              className="text-lg font-semibold uppercase tracking-[0.2em] text-slate-900 transition hover:text-slate-700"
            >
              Nanang Bee
            </Link>
            <p className="text-sm text-slate-600">
              Building beautiful digital experiences
            
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-900">
              Navigation
            </h3>
            <nav className="flex flex-col gap-2">
              {[
                { to: "/", label: "Home" },
                { to: "/about", label: "About" },
                { to: "/work", label: "Work" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm text-slate-600 transition hover:text-slate-900"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
<div className="flex flex-col gap-3">
  <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-900">
    Contact
  </h3>

  <div className="flex flex-col gap-2">
    <a
      href="mailto:info.fayetajanlangit@gmail.com"
      className="text-sm text-slate-600 transition hover:text-slate-900"
    >
      fayetajanlangit@gmail.com
    </a>

    <a
      href="https://wa.me/639674214639"
      target="_blank"
      rel="noopener noreferrer"
      className="text-sm text-slate-600 transition hover:text-slate-900"
    >
      WhatsApp → +63 993 771 5756
    </a>

    <a
      href="tel:+639937715756"
      className="text-sm text-slate-600 transition hover:text-slate-900"
    >
      +63 993 771 5756
    </a>

    <p className="text-sm text-slate-600">
      Cebu City, Philippines
    </p>
  </div>
</div>

          

          {/* Social/Contact */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-900">
              Socials
            </h3>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:contact@example.com"
                className="text-sm text-slate-600 transition hover:text-slate-900"
              >
                Email
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-slate-600 transition hover:text-slate-900"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-slate-600 transition hover:text-slate-900"
              >
                LinkedIn
              </a>

                <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-slate-600 transition hover:text-slate-900"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        

        {/* Divider */}
        <div className="my-8 border-t border-slate-200" />

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-slate-600 md:flex-row">
          <p>
            &copy; {currentYear} Nanang Bee. All rights reserved.

          <img src="https://img.shields.io/badge/Website%20by-Fayetajanlangit-blue?style=flat-square&logo=react" alt="Website by Fayetajanlangit" className="h-4" />
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="transition hover:text-slate-900"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="transition hover:text-slate-900"
            >
              Terms of Service
            </a>
          </div>

          

        
        </div>
      </div>
    </footer>
  );
}
