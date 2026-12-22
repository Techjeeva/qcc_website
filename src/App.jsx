import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import QuantumBackground from "./components/QuantumBackground";

import Home from "./pages/Home";
import About from "./pages/About";
import MoUs from "./pages/MoUs";
import Subjects from "./pages/Subjects";
import Equipments from "./pages/Equipments";
import Projects from "./pages/Projects";
import IndustrialVisits from "./pages/IndustrialVisits";
import Gallery from "./pages/Gallery";
import Achievements from "./pages/Achievements";
import Events from "./pages/Events";
import Faculty from "./pages/Faculty";
import Contact from "./pages/Contact";
import QuantumClub from "./pages/QuantumClub";
import Collaborations from "./pages/Collaborations";
import QuantumLab from "./pages/QuantumLab";
import "./App.css";

function NotFound() {
  return (
    <section className="min-h-[65vh] grid place-items-center px-6 py-24 text-center">
      <div className="max-w-xl">
        <p className="text-cyan-300 font-mono text-xs tracking-[0.3em] mb-4">ERROR 404 / SIGNAL LOST</p>
        <h1 className="text-5xl sm:text-7xl font-black text-white mb-5">Page not found</h1>
        <p className="text-slate-400 leading-relaxed mb-8">
          The requested destination is not available. Return to the laboratory homepage to continue exploring.
        </p>
        <a className="inline-flex rounded-full bg-cyan-300 px-6 py-3 font-bold text-slate-950 hover:bg-cyan-200 transition-colors" href={import.meta.env.BASE_URL}>
          Return to home
        </a>
      </div>
    </section>
  );
}

export default function App() {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

  return (
    <BrowserRouter basename={basename}>
      <div className="app-shell relative flex min-h-screen flex-col overflow-x-clip">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <ScrollToTop />
        <QuantumBackground />
        <Navbar />
        <main id="main-content" className="relative z-20 flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/mous" element={<MoUs />} />
            <Route path="/quantumclub" element={<QuantumClub />} />
            <Route path="/subjects" element={<Subjects />} />
            <Route path="/equipments" element={<Equipments />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/quantum-lab" element={<QuantumLab />} />
            <Route path="/industrial-visits" element={<IndustrialVisits />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/events" element={<Events />} />
            <Route path="/faculty" element={<Faculty />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/collaborations" element={<Collaborations />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
