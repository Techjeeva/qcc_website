import { useEffect, useRef, useState } from "react";

const states = ["|0⟩", "|1⟩", "|+⟩", "|−⟩"];

export default function QuantumChannel() {
  const [state, setState] = useState(0);
  const [eve, setEve] = useState(false);
  const [transmitted, setTransmitted] = useState(false);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);

  const sendPhoton = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    setTransmitted(false);
    timers.current = [
      window.setTimeout(() => setTransmitted(true), 80),
      window.setTimeout(() => setTransmitted(false), 1850),
    ];
  };

  return (
    <section className="qchannel" aria-labelledby="qchannel-title">
      <div className="qchannel-head">
        <div>
          <div className="quantum-section-label">02 / QUANTUM CHANNEL</div>
          <h2 id="qchannel-title">Send a quantum state.<br /><span>Protect the message.</span></h2>
        </div>
        <p>
          Explore a conceptual quantum communication channel. Alice prepares a
          state, a photon travels to Bob, and an optional interceptor illustrates
          why measurement can disturb an unknown quantum state.
        </p>
      </div>

      <div className="qchannel-stage" aria-label="Conceptual Alice to Bob quantum communication diagram">
        <div className="qperson alice-person">
          <div className="qavatar" aria-hidden="true">A</div>
          <strong>ALICE</strong>
          <small>TRANSMITTER</small>
          <div className="qstate" aria-live="polite">{states[state]}</div>
        </div>

        <div className="qbeam">
          <div className="qbeam-line" />
          <div className={`qphoton-live ${transmitted ? "travel" : ""}`} />
          <span className="qbeam-label">QUANTUM CHANNEL</span>
          {eve && <div className="eve-node"><b>EVE</b><small>INTERCEPT</small></div>}
        </div>

        <div className="qperson bob-person">
          <div className="qavatar" aria-hidden="true">B</div>
          <strong>BOB</strong>
          <small>RECEIVER</small>
          <div className="qstate" aria-live="polite">{transmitted && eve ? "|?⟩" : states[state]}</div>
        </div>
      </div>

      <div className="qchannel-controls">
        <div className="qcontrol-group">
          <span id="prepare-state-label">PREPARE STATE</span>
          <div className="qstate-buttons" role="group" aria-labelledby="prepare-state-label">
            {states.map((item, index) => (
              <button type="button" key={item} aria-pressed={state === index} onClick={() => setState(index)} className={state === index ? "active" : ""}>
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="qcontrol-group">
          <span>CHANNEL SECURITY</span>
          <button type="button" aria-pressed={eve} className={`eve-toggle ${eve ? "danger" : ""}`} onClick={() => setEve((value) => !value)}>
            {eve ? "EVE INTERCEPTION: ON" : "EVE INTERCEPTION: OFF"}
          </button>
        </div>

        <button type="button" className="send-photon" onClick={sendPhoton}>
          TRANSMIT PHOTON <b aria-hidden="true">→</b>
        </button>
      </div>

      <div className={`qsecurity-note ${eve ? "warning" : ""}`} role="status">
        <i aria-hidden="true" />
        {eve
          ? "Illustration mode: interception is enabled. This visual is a teaching aid, not a physical QKD security test."
          : "Illustration ready. Choose a state and transmit a photon from Alice to Bob."}
      </div>
      <p className="qchannel-disclaimer">Educational visualization only — not a hardware-connected quantum communication system.</p>
    </section>
  );
}