import React, { useState } from "react";

const curriculumSections = [
 { groupName:"Foundation Modules", items:[
  {id:"f1",title:"Quantum Computation",description:"Explore qubits, superposition and entanglement, and learn how quantum circuits and quantum gates are used in computation."},
  {id:"f2",title:"Quantum Machine Learning",description:"Study how quantum circuits and quantum kernels can be combined with machine-learning methods for pattern recognition and data analysis."},
  {id:"f3",title:"Quantum Cryptography",description:"Learn about secure communication protocols such as Quantum Key Distribution (QKD) and the principles behind quantum-safe communication."},
  {id:"f4",title:"Basic Programming Lab",description:"Gain practical experience with programming tools, quantum simulation libraries and quantum assembly concepts."}
 ]},
 {groupName:"Professional Electives - A",items:[
  {id:"ea1",title:"Introduction to Quantum Computation",description:"An introduction to multi-qubit systems, density matrices, quantum search and foundational quantum algorithms."},
  {id:"ea2",title:"Introduction to Quantum Communication",description:"Explore quantum teleportation, entanglement and secure information exchange across quantum communication networks."},
  {id:"ea3",title:"Introduction to Quantum Sensing",description:"Study quantum sensing principles, atomic systems, spin resonance and precision measurement."},
  {id:"ea4",title:"Introduction to Quantum Materials",description:"Explore topological insulators, correlated systems and material platforms relevant to quantum technologies."}
 ]},
 {groupName:"Professional Electives - B",items:[
  {id:"eb1",title:"Basic Laboratory Course for Quantum Technologies",description:"A practical introduction to laboratory apparatus, experimental alignment and testing quantum components."},
  {id:"eb2",title:"Engineering Foundations of Quantum Technologies",description:"Study control instrumentation, signal processing, system design and engineering considerations in quantum technologies."},
  {id:"eb3",title:"Solid State Physics for Quantum Technologies",description:"Explore energy bands, semiconductor physics, Josephson junctions and superconducting systems."},
  {id:"eb4",title:"Quantum Optics",description:"Study quantized electromagnetic fields, single-photon sources, coherent states and optical quantum systems."}
 ]}
];

export default function Subjects() {
 const [openSubjectId,setOpenSubjectId]=useState("f1");
 return <section id="subjects" className="curriculum-section py-16 px-4">
  <div className="container mx-auto max-w-4xl">
   <header className="section-header"><p className="section-eyebrow">LEARNING PATHWAYS</p><h2>Curriculum Structure</h2><div className="section-rule"/><p>Explore the foundation modules and professional electives related to quantum technologies.</p></header>
   <div className="curriculum-groups">{curriculumSections.map(section=><section className="curriculum-group" key={section.groupName}>
    <h3>{section.groupName}</h3><div className="curriculum-list">{section.items.map(subject=>{const isOpen=openSubjectId===subject.id;return <article className={`curriculum-item ${isOpen?"is-open":""}`} key={subject.id}>
     <button type="button" aria-expanded={isOpen} onClick={()=>setOpenSubjectId(isOpen?null:subject.id)}><span>{subject.title}</span><span className="curriculum-chevron" aria-hidden="true">⌄</span></button>
     {isOpen&&<div className="curriculum-answer"><p>{subject.description}</p></div>}
    </article>})}</div>
   </section>)}</div>
   <p className="curriculum-note">For official credit values and elective-selection requirements, please refer to the approved curriculum document.</p>
  </div>
 </section>;
}
