import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./QuantumLab.css";
import QuantumChannel from "../components/QuantumChannel";
import "../components/QuantumChannel.css";

const normalise = (v) => {
  const length = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / length, y: v.y / length, z: v.z / length };
};

const initialVector = { x: 0, y: 0, z: 1 };

const gates = {
  X: (v) => ({ x: v.x, y: -v.y, z: -v.z }),
  Y: (v) => ({ x: -v.x, y: v.y, z: -v.z }),
  Z: (v) => ({ x: -v.x, y: -v.y, z: v.z }),
  H: (v) => ({ x: v.z, y: -v.y, z: v.x }),
  S: (v) => ({ x: -v.y, y: v.x, z: v.z }),
  T: (v) => {
    const angle = Math.PI / 4;
    return {
      x: v.x * Math.cos(angle) - v.y * Math.sin(angle),
      y: v.x * Math.sin(angle) + v.y * Math.cos(angle),
      z: v.z,
    };
  },
};

const gateDescriptions = {
  X: "Pauli-X flips |0⟩ and |1⟩ (a 180° rotation around X).",
  Y: "Pauli-Y rotates the Bloch vector by 180° around the Y axis.",
  Z: "Pauli-Z changes the relative phase of the |1⟩ component.",
  H: "Hadamard creates or removes equal superpositions from computational basis states.",
  S: "S adds a quarter-turn phase around the Z axis.",
  T: "T adds an eighth-turn phase around the Z axis.",
};

function BlochSphere({ vector }) {
  const point = {
    x: 200 + vector.x * 88 + vector.z * 43,
    y: 155 - vector.y * 88 + vector.z * 23,
  };
  return (
    <svg className="bloch-svg" viewBox="0 0 400 315" role="img" aria-label={`Bloch sphere state vector x ${vector.x.toFixed(2)}, y ${vector.y.toFixed(2)}, z ${vector.z.toFixed(2)}`}>
      <defs>
        <radialGradient id="blochFill" cx="32%" cy="25%">
          <stop offset="0%" stopColor="#164e63" stopOpacity=".48" />
          <stop offset="100%" stopColor="#0b1730" stopOpacity=".14" />
        </radialGradient>
        <linearGradient id="blochVector" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#a5f3fc" />
        </linearGradient>
        <marker id="blochArrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6" fill="none" stroke="#a5f3fc" strokeWidth="1.2" />
        </marker>
      </defs>
      <circle cx="200" cy="155" r="112" fill="url(#blochFill)" stroke="#67e8f9" strokeOpacity=".55" strokeWidth="1.4" />
      <ellipse cx="200" cy="155" rx="112" ry="37" fill="none" stroke="#67e8f9" strokeOpacity=".32" strokeDasharray="4 5" />
      <ellipse cx="200" cy="155" rx="45" ry="112" fill="none" stroke="#67e8f9" strokeOpacity=".24" />
      <path d="M88 155 H312 M200 43 V267 M121 218 L279 92" stroke="#7dd3fc" strokeOpacity=".45" strokeDasharray="3 5" />
      <path d="M200 155 L200 43 M200 155 L312 155 M200 155 L121 218" stroke="#94a3b8" strokeOpacity=".55" />
      <text x="200" y="27" textAnchor="middle" className="bloch-axis-label">|0⟩ / +Z</text>
      <text x="200" y="291" textAnchor="middle" className="bloch-axis-label">|1⟩ / −Z</text>
      <text x="322" y="159" className="bloch-axis-label">+X</text>
      <text x="93" y="235" className="bloch-axis-label">+Y</text>
      <path d={`M200 155 L${point.x} ${point.y}`} stroke="url(#blochVector)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#blochArrow)" />
      <circle cx={point.x} cy={point.y} r="5" fill="#a5f3fc" />
      <circle cx="200" cy="155" r="3" fill="#e0f2fe" />
    </svg>
  );
}

function randomBit() {
  return Math.random() < 0.5 ? 0 : 1;
}

function runBB84(intercept) {
  const count = 24;
  const aliceBits = Array.from({ length: count }, randomBit);
  const aliceBases = Array.from({ length: count }, () => randomBit());
  const bobBases = Array.from({ length: count }, () => randomBit());
  const eveBases = Array.from({ length: count }, () => randomBit());

  const bobBits = aliceBits.map((bit, index) => {
    let travellingBit = bit;
    if (intercept && eveBases[index] !== aliceBases[index]) travellingBit = randomBit();
    return bobBases[index] === aliceBases[index] ? travellingBit : randomBit();
  });

  const sifted = aliceBits.reduce((acc, bit, index) => {
    if (aliceBases[index] === bobBases[index]) {
      acc.alice.push(bit);
      acc.bob.push(bobBits[index]);
      acc.positions.push(index + 1);
    }
    return acc;
  }, { alice: [], bob: [], positions: [] });

  const errors = sifted.alice.filter((bit, index) => bit !== sifted.bob[index]).length;
  return {
    aliceBits,
    aliceBases,
    bobBases,
    bobBits,
    sifted,
    errors,
    qber: sifted.alice.length ? (errors / sifted.alice.length) * 100 : 0,
    intercept,
  };
}

function BitRow({ label, bits, bases }) {
  return (
    <div className="bb84-bit-row">
      <span>{label}</span>
      <div className="bb84-bits">
        {bits.map((bit, index) => (
          <span key={index} className={bases && bases[index] === 1 ? "basis-diagonal" : ""}>{bit}</span>
        ))}
      </div>
    </div>
  );
}

export default function QuantumLab() {
  const [vector, setVector] = useState(initialVector);
  const [gateHistory, setGateHistory] = useState(["RESET"]);
  const [bb84, setBb84] = useState(null);
  const [intercept, setIntercept] = useState(false);
  const stateName = useMemo(() => {
    if (vector.z > 0.98) return "|0⟩";
    if (vector.z < -0.98) return "|1⟩";
    if (vector.x > 0.98) return "|+⟩";
    if (vector.x < -0.98) return "|−⟩";
    if (vector.y > 0.98) return "|+i⟩";
    if (vector.y < -0.98) return "|−i⟩";
    return "Superposition";
  }, [vector]);

  const applyGate = (name) => {
    setVector((current) => normalise(gates[name](current)));
    setGateHistory((history) => [...history.slice(-5), name]);
  };

  const reset = () => {
    setVector(initialVector);
    setGateHistory(["RESET"]);
  };

  return (
    <div className="quantum-lab-page">
      <section className="ql-hero">
        <div className="ql-hero-orbit" aria-hidden="true" />
        <div className="ql-eyebrow"><span /> INTERACTIVE RESEARCH ENVIRONMENT / 01</div>
        <h1>Quantum <span>Lab</span></h1>
        <p>Explore qubit states, experiment with quantum gates and understand secure key exchange through guided simulations.</p>
        <div className="ql-hero-tags"><span>QUBIT VISUALISER</span><span>QUANTUM GATES</span><span>BB84 PROTOCOL</span></div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8"><div className="mx-auto max-w-6xl"><QuantumChannel /></div></section>

      <section className="ql-section" id="bloch-lab">
        <div className="ql-section-heading">
          <div><span className="ql-index">01 / QUBIT WORKBENCH</span><h2>Bloch sphere <em>explorer</em></h2></div>
          <p>A pure single-qubit state is represented by a point on the sphere. Apply gates and watch its state vector rotate.</p>
        </div>
        <div className="ql-workbench">
          <div className="ql-sphere-panel">
            <div className="ql-panel-top"><span>LIVE STATE VECTOR</span><span className="ql-live"><i /> SIMULATOR READY</span></div>
            <BlochSphere vector={vector} />
            <div className="ql-current-state"><span>CURRENT STATE</span><strong>{stateName}</strong></div>
          </div>
          <div className="ql-gate-panel">
            <span className="ql-panel-kicker">QUANTUM OPERATIONS</span>
            <h3>Apply a gate</h3>
            <p>Select a single-qubit operation to transform the current state.</p>
            <div className="ql-gate-grid">
              {Object.keys(gates).map((name) => <button type="button" key={name} onClick={() => applyGate(name)} aria-label={`Apply ${name} gate`}><strong>{name}</strong><small>{name === "H" ? "Hadamard" : name === "S" ? "Phase" : name === "T" ? "π/8 phase" : `Pauli-${name}`}</small></button>)}
            </div>
            <div className="ql-gate-description" aria-live="polite">{gateDescriptions[gateHistory[gateHistory.length - 1]] || "Initial computational basis state."}</div>
            <div className="ql-gate-actions"><button type="button" className="ql-reset" onClick={reset}>↺ Reset state</button><span>Gate sequence: {gateHistory.join(" → ")}</span></div>
            <div className="ql-coordinates">
              <div><span>X</span><strong>{vector.x.toFixed(3)}</strong></div>
              <div><span>Y</span><strong>{vector.y.toFixed(3)}</strong></div>
              <div><span>Z</span><strong>{vector.z.toFixed(3)}</strong></div>
            </div>
          </div>
        </div>
        <p className="ql-note">Model: ideal single-qubit pure states. Noise, decoherence and multi-qubit entanglement are not simulated in this workbench.</p>
      </section>

      <section className="ql-section ql-bb84-section" id="bb84-lab">
        <div className="ql-section-heading">
          <div><span className="ql-index">02 / SECURE COMMUNICATION</span><h2>BB84 <em>protocol lab</em></h2></div>
          <p>Run a simplified prepare-and-measure experiment. Compare sifted keys and observe how interception can introduce errors.</p>
        </div>
        <div className="ql-bb84-layout">
          <div className="ql-bb84-controls">
            <div className="ql-protocol-steps">
              <div><b>01</b><span>Alice prepares random bits using two bases.</span></div>
              <div><b>02</b><span>Bob measures each photon in a random basis.</span></div>
              <div><b>03</b><span>They publicly compare bases and keep matches.</span></div>
              <div><b>04</b><span>They estimate QBER to detect disturbance.</span></div>
            </div>
            <label className="ql-intercept-toggle">
              <span><strong>Eve intercepts the channel</strong><small>Enable a random-basis intercept-resend eavesdropper.</small></span>
              <input type="checkbox" checked={intercept} onChange={(event) => setIntercept(event.target.checked)} />
            </label>
            <button className="ql-run-button" type="button" onClick={() => setBb84(runBB84(intercept))}>Run 24-photon experiment <span>↗</span></button>
            <p className="ql-note">Educational Monte Carlo simulation. Real QKD requires authenticated classical communication, calibrated hardware and security analysis.</p>
          </div>
          <div className="ql-bb84-results">
            {!bb84 ? (
              <div className="ql-empty-state"><div className="ql-empty-icon">⌁</div><strong>Awaiting experiment</strong><span>Run the protocol to generate random bits and compare the sifted keys.</span></div>
            ) : (
              <>
                <div className="ql-results-top"><div><span>EXPERIMENT RESULT</span><strong>{bb84.intercept ? "INTERCEPT-RESEND ACTIVE" : "NO EAVESDROPPER"}</strong></div><div className="ql-qber"><span>QBER</span><strong>{bb84.qber.toFixed(1)}%</strong></div></div>
                <BitRow label="ALICE BITS" bits={bb84.aliceBits} />
                <BitRow label="ALICE BASE" bits={bb84.aliceBases.map((b) => b ? "×" : "+")} />
                <BitRow label="BOB BASE" bits={bb84.bobBases.map((b) => b ? "×" : "+")} />
                <BitRow label="BOB RESULT" bits={bb84.bobBits} />
                <div className="ql-sifted-result">
                  <div><span>SIFTED KEY LENGTH</span><strong>{bb84.sifted.alice.length} / 24</strong></div>
                  <div><span>BIT ERRORS</span><strong>{bb84.errors}</strong></div>
                </div>
                <div className="ql-key-compare"><span>ALICE SIFTED</span><code>{bb84.sifted.alice.join("") || "—"}</code><span>BOB SIFTED</span><code>{bb84.sifted.bob.join("") || "—"}</code></div>
                <p className="ql-result-caption">{bb84.intercept ? "Interception can create detectable errors when Eve measures in the wrong basis." : "Without interception, sifted keys match in this idealised noiseless model."}</p>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="ql-section ql-virtual-section" id="virtual-lab">
        <div className="ql-section-heading">
          <div><span className="ql-index">03 / VIRTUAL FACILITIES</span><h2>Explore the <em>laboratory</em></h2></div>
          <p>Continue from the simulations into the research areas, equipment and learning resources of the QCL.</p>
        </div>
        <div className="ql-virtual-grid">
          <Link to="/equipments" className="ql-virtual-card"><span className="ql-card-number">FACILITY / 01</span><div className="ql-virtual-icon">⌬</div><h3>Quantum equipment</h3><p>Explore the laboratory's equipment and infrastructure.</p><b>View equipment ↗</b></Link>
          <Link to="/projects" className="ql-virtual-card"><span className="ql-card-number">RESEARCH / 02</span><div className="ql-virtual-icon">◇</div><h3>Research projects</h3><p>Discover ongoing work in quantum communication and computing.</p><b>Explore research ↗</b></Link>
          <Link to="/subjects" className="ql-virtual-card"><span className="ql-card-number">LEARNING / 03</span><div className="ql-virtual-icon">∿</div><h3>Learning resources</h3><p>Browse quantum subjects and academic learning areas.</p><b>View subjects ↗</b></Link>
        </div>
      </section>
      <div className="ql-footer-note">QCL · SRMIST KATTANKULATHUR · QUANTUM RESEARCH & EDUCATION</div>
    </div>
  );
}
