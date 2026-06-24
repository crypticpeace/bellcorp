import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "./Logo.jsx";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/process", label: "Process" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition hover:text-brand-violet ${
      isActive ? "text-brand-violet" : "text-brand-ink"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-[#EFE9F5] bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="rounded-full bg-brand-violet px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
          >
            Get a Quote
          </Link>
        </nav>

        <button
          className="p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <div className="w-6 space-y-1.5">
            <span className="block h-0.5 rounded bg-brand-ink" />
            <span className="block h-0.5 rounded bg-brand-ink" />
            <span className="block h-0.5 rounded bg-brand-ink" />
          </div>
        </button>
      </div>

      {open && (
        <div className="space-y-3 border-t border-[#EFE9F5] px-5 py-4 md:hidden">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              onClick={() => setOpen(false)}
              className={linkClass}
            >
              <span className="block">{l.label}</span>
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="inline-block rounded-full bg-brand-violet px-4 py-2 text-sm font-semibold text-white"
          >
            Get a Quote
          </Link>
        </div>
      )}
    </header>
  );
}
