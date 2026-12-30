import React from "react";
import { Link } from "react-router-dom";
import QuantumHero from "../components/QuantumHero";
import "../components/QuantumHero.css";
import Equipments from "./Equipments";
import Subjects from "./Subjects";
import Contact from "./Contact";
import Collaborations from "./Collaborations";

export default function Home() {
  return (
    <div className="w-full relative overflow-x-hidden">
      <QuantumHero />
      <div className="relative z-20">
        <section className="quantum-intro">
          <div className="quantum-intro-copy">
            <div className="quantum-section-label">01 / THE LAB</div>
            <h2>Where information<br /><span>becomes quantum.</span></h2>
            <p>Quantum Communication Lab explores secure quantum information transfer, quantum cryptography, quantum random processes and emerging quantum-network technologies.</p>
            <Link to="/about" className="quantum-text-link">Discover the laboratory ↗</Link>
          </div>
          <div className="intro-quantum-visual" aria-label="Decorative quantum particle illustration" role="img">
            <div className="intro-orbit intro-orbit-one"><i /></div>
            <div className="intro-orbit intro-orbit-two"><i /></div>
            <div className="intro-orbit intro-orbit-three"><i /></div>
            <div className="intro-atom"><span>Q</span></div>
            <div className="intro-visual-caption">QUANTUM INFORMATION<br /><b>RESEARCH & COMMUNICATION</b></div>
          </div>
        </section>
        <section className="home-section home-collaborations"><Collaborations /></section>
        <section className="home-section home-equipment"><Equipments /></section>
        <section className="home-section home-curriculum"><Subjects /></section>
        <section className="home-section home-contact"><Contact /></section>
      </div>
    </div>
  );
}
