import { NavLink } from "react-router-dom";

const partnerLogos = [
  { src: "./logo/srm_logo.png", alt: "SRMIST Logo", href: "https://www.srmist.edu.in/" },
  { src: "./logo/soc_logo.png", alt: "School of Computing Logo", href: "https://www.srmist.edu.in/college/college-of-engineering-technology/" },
  { src: "./logo/ctech_logo.png", alt: "Department of Computing Technologies Logo", href: "https://www.srmist.edu.in/department/department-of-computing-technologies/" },
];
const linkGroups = [
  { title: "Explore", links: [["/about","About the Lab"],["/faculty","Faculty"],["/gallery","Gallery"],["/contact","Contact"]] },
  { title: "Research", links: [["/subjects","Subjects & Curriculum"],["/equipments","Infrastructure"],["/projects","Research Projects"],["/quantum-lab","Quantum Lab"]] },
  { title: "Activities", links: [["/events","Events"],["/achievements","Achievements"],["/industrial-visits","Industrial Visits"],["/collaborations","Collaborations & MoUs"]] },
];

export default function Footer() {
  return (
    <footer id="footer" className="relative z-30 border-t-4 border-[#c5a044] bg-[#082b57] text-white">
      <div className="container mx-auto px-6 py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <NavLink to="/" className="mb-5 flex items-center">
              <img className="h-14 w-auto object-contain" src="./logo/qcl_logo.svg" alt="Quantum Communication Lab logo" />
              <span className="ml-4 border-l border-white/20 pl-4 text-lg font-black leading-tight text-white">QUANTUM<br/><span className="text-[#e4c66e]">COMMUNICATION LAB</span></span>
            </NavLink>
            <p className="mb-7 max-w-sm text-sm leading-relaxed text-blue-100/80">Research, experimentation and innovation in quantum communication at SRM Institute of Science and Technology, Kattankulathur, Tamil Nadu – 603203.</p>
            <div className="flex items-center gap-5">{partnerLogos.map((logo) => <a key={logo.alt} href={logo.href} target="_blank" rel="noopener noreferrer" className="rounded bg-white p-2 opacity-90 transition hover:opacity-100"><img src={logo.src} alt={logo.alt} className="h-8 w-auto object-contain"/></a>)}</div>
          </div>
          {linkGroups.map((group) => <div key={group.title} className="lg:col-span-2"><h3 className="mb-5 text-xs font-extrabold uppercase tracking-[.18em] text-[#e4c66e]">{group.title}</h3><ul className="space-y-3 text-sm text-blue-100/80">{group.links.map(([to,label]) => <li key={to}><NavLink to={to} className="transition-colors hover:text-[#e4c66e]">{label}</NavLink></li>)}</ul></div>)}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-center text-xs tracking-wide text-blue-100/65 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Quantum Communication Lab (QCL) – SRMIST.</p>
          <p className="font-bold tracking-[.14em] text-[#e4c66e]">ADVANCING THE FUTURE</p>
        </div>
      </div>
    </footer>
  );
}