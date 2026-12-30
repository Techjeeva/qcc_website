import React from "react";

const availableEquipment = [
  { name: "Quantum Cryptography Analogy Kit", image: "qcr.png", description: "A hands-on demonstration kit designed to introduce the fundamental principles of Quantum Key Distribution (QKD).", features: ["Demonstrates the BB84 protocol using polarized-light configurations", "Illustrates photon polarization states across an optical setup", "Includes sender (Alice), receiver (Bob) and eavesdropper (Eve) modules"] },
  { name: "Quantum Eraser Demonstration Kit", image: "qek.png", description: "An interactive teaching kit for exploring the quantum eraser phenomenon, measurement and the role of which-path information.", features: ["Demonstrates wave-particle behaviour using a double-slit setup", "Explores the role of which-path information", "Supports demonstrations of foundational quantum optics"] },
  { name: "Quantum Random Number Generator (QRNG) Kit", image: "qrng.png", description: "A laboratory kit for exploring quantum random-number generation and the extraction of entropy from optical measurements.", features: ["Introduces optical approaches to quantum randomness", "Includes beam-splitter-based measurement concepts", "Supports study of random-bit generation and statistical testing"] },
  { name: "Armos QKD Research Platform", image: "qkd.jpg", description: "A quantum key distribution research platform for studying secure key exchange and quantum communication systems.", features: ["Supports practical study of quantum key distribution", "Provides a platform for investigating optical communication", "Can be used for protocol and system demonstrations"] },
  { name: "Trops (QRNG)", image: "tropos.webp", description: "An optical research and prototyping setup for exploring spatial light modulation and structured optical states.", features: ["Supports experiments with spatial light modulation", "Enables exploration of optical vortices and orbital angular momentum", "Provides a platform for quantum optics demonstrations"] },
];

export default function Equipments() {
  return (
    <section id="equipments" className="equipment-section py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <header className="section-header">
          <p className="section-eyebrow">LABORATORY INFRASTRUCTURE</p>
          <h2>Our Lab Equipment</h2><div className="section-rule" />
          <p>Explore the demonstration kits and research equipment available in the laboratory.</p>
        </header>
        <div className="equipment-list">
          {availableEquipment.map((equipment, index) => (
            <article className="equipment-card" key={equipment.name}>
              <div className={`equipment-photo ${index % 2 ? "equipment-photo-reverse" : ""}`}>
                <img src={`${import.meta.env.BASE_URL}equipments/${equipment.image}`} alt={equipment.name} loading="lazy" />
              </div>
              <div className="equipment-copy">
                <span className="equipment-index">EQUIPMENT {String(index + 1).padStart(2, "0")}</span>
                <h3>{equipment.name}</h3><p>{equipment.description}</p>
                <h4>Key features</h4>
                <ul>{equipment.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
