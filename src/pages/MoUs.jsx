import React from "react";

const partnersData = [
  { name: "Artificial Brain", logo: "1.png" },
  { name: "C-DAC", logo: "5.png" },
  { name: "BosonQ Psi", logo: "4.png" },
  { name: "Bhumi ITech", logo: "3.png" },
  { name: "QNu Labs", logo: "7.png" },
  { name: "Qrace", logo: "2.png" },
];

export default function MoUs() {
  return (
    <section id="mous" className="mou-section py-16 px-4">
      <div className="container mx-auto max-w-5xl">
        <header className="text-center max-w-2xl mx-auto mb-12">
          <p className="section-eyebrow">INDUSTRY & RESEARCH NETWORK</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Strategic Partnerships & MoUs</h2>
          <div className="section-rule" />
          <p className="section-description">Our industry and research partnerships support collaboration, knowledge exchange and the development of quantum technologies.</p>
        </header>
        <div className="mou-logo-grid">
          {partnersData.map((partner) => (
            <div className="mou-logo-card" key={partner.name}>
              <img src={`${import.meta.env.BASE_URL}mou/${partner.logo}`} alt={`${partner.name} logo`} loading="lazy" />
              <span>{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
