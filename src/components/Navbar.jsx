import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";

const primaryLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Research" },
  { to: "/equipments", label: "Equipment" },
  { to: "/events", label: "Events" },
  { to: "/gallery", label: "Gallery" },
  { to: "/faculty", label: "Faculty" },
];

const moreLinks = [
  { to: "/subjects", label: "Subjects & Curriculum" },
  { to: "/achievements", label: "Achievements" },
  { to: "/industrial-visits", label: "Industrial Visits" },
  { to: "/mous", label: "MoUs" },
  { to: "/collaborations", label: "Collaborations" },
  { to: "/quantumclub", label: "Quantum Club" },
];

const linkClass = ({ isActive }) =>
  `nav-link ${isActive ? "nav-link-active" : ""}`;

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-cyan-300/10">
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="CQCC home">
          <img
            className="h-11 w-auto object-contain sm:h-12"
            src={`${import.meta.env.BASE_URL}logo/cqcc_logo.png`}
            alt="Center for Quantum Communication and Computing logo"
          />
          <span className="hidden text-sm font-black uppercase tracking-[0.12em] text-white sm:block">
            C<span className="text-cyan-300">QCC</span>
            <span className="mt-0.5 block text-[9px] font-semibold tracking-[0.16em] text-slate-400">SRMIST · KTR</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
          {primaryLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
          <details className="nav-more relative">
            <summary className="nav-link cursor-pointer list-none">Explore <span aria-hidden="true">⌄</span></summary>
            <div className="nav-dropdown absolute right-0 top-full mt-4 min-w-56 rounded-2xl border border-cyan-300/15 p-2 shadow-2xl">
              {moreLinks.map((link) => (
                <NavLink key={link.to} to={link.to} className={linkClass}>
                  {link.label}
                </NavLink>
              ))}
            </div>
          </details>
        </nav>

        <div className="hidden xl:block">
          <NavLink to="/contact" className="contact-nav-link">Contact us <span aria-hidden="true">↗</span></NavLink>
        </div>

        <button
          type="button"
          className="menu-toggle inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-200/20 text-cyan-100 xl:hidden"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          )}
        </button>
      </div>

      {isMenuOpen && (
        <nav id="mobile-navigation" className="mobile-navigation border-t border-cyan-300/10 px-5 pb-6 pt-3 xl:hidden" aria-label="Mobile navigation">
          <div className="mx-auto grid max-w-2xl grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3">
            {[...primaryLinks, ...moreLinks, { to: "/contact", label: "Contact us" }].map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={linkClass} onClick={() => setIsMenuOpen(false)}>
                {link.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}