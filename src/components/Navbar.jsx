import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";

const primaryLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Research" },
  { to: "/quantum-lab", label: "Quantum Lab" },
  { to: "/equipments", label: "Infrastructure" },
  { to: "/events", label: "Events" },
  { to: "/gallery", label: "Gallery" },
  { to: "/faculty", label: "People" },
];
const moreLinks = [
  { to: "/subjects", label: "Subjects & Curriculum" },
  { to: "/achievements", label: "Achievements" },
  { to: "/industrial-visits", label: "Industrial Visits" },
  { to: "/mous", label: "MoUs" },
  { to: "/collaborations", label: "Collaborations" },
  { to: "/quantumclub", label: "Quantum Club" },
];
const linkClass = ({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`;

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const closeOnEscape = (event) => { if (event.key === "Escape") setIsMenuOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50">
      <div className="hidden md:flex h-7 items-center justify-between bg-[#082b57] px-6 text-[10px] font-semibold tracking-wide text-white lg:px-10">
        <span>SRM INSTITUTE OF SCIENCE AND TECHNOLOGY · KATTANKULATHUR</span>
        <span className="text-[#e4c66e]">SCHOOL OF COMPUTING · DEPARTMENT OF COMPUTING TECHNOLOGIES</span>
      </div>
      <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="Quantum Communication Lab home">
          <img className="h-14 w-auto max-w-[76px] object-contain sm:h-16 sm:max-w-[88px]" src={`${import.meta.env.BASE_URL}logo/qcl_logo.svg`} alt="Quantum Communication Lab (QCL), SRMIST" />
          <span className="hidden border-l border-slate-200 pl-3 leading-tight sm:block min-w-[190px]">
            <strong className="block text-base font-extrabold tracking-tight text-[#123b72] md:text-lg">Quantum Communication Lab</strong>
            <small className="text-xs font-semibold text-slate-500">SRMIST · School of Computing</small>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
          {primaryLinks.map((link) => <NavLink key={link.to} to={link.to} end={link.end} className={linkClass} onClick={() => setIsMenuOpen(false)}>{link.label}</NavLink>)}
          <details className="nav-more relative">
            <summary className="nav-link cursor-pointer list-none">Explore <span aria-hidden="true">⌄</span></summary>
            <div className="nav-dropdown absolute right-0 top-full mt-4 min-w-56 rounded-2xl border border-slate-200 p-2 shadow-2xl">
              {moreLinks.map((link) => <NavLink key={link.to} to={link.to} className={linkClass}>{link.label}</NavLink>)}
            </div>
          </details>
        </nav>
        <div className="hidden xl:block"><NavLink to="/contact" className="contact-nav-link">Contact us <span aria-hidden="true">↗</span></NavLink></div>
        <button type="button" className="menu-toggle inline-flex h-11 w-11 items-center justify-center rounded-xl border xl:hidden" aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isMenuOpen} aria-controls="mobile-navigation" onClick={() => setIsMenuOpen((open) => !open)}>
          {isMenuOpen ? <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg> : <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>}
        </button>
      </div>
      {isMenuOpen && <nav id="mobile-navigation" className="mobile-navigation border-t border-slate-200 px-5 pb-6 pt-3 xl:hidden" aria-label="Mobile navigation"><div className="mx-auto grid max-w-2xl grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3">{[...primaryLinks, ...moreLinks, { to: "/contact", label: "Contact us" }].map((link) => <NavLink key={link.to} to={link.to} end={link.end} className={linkClass} onClick={() => setIsMenuOpen(false)}>{link.label}</NavLink>)}</div></nav>}
    </header>
  );
}