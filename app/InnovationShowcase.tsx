"use client";

import { useState } from "react";
import ThreadField3D from "./ThreadField3D";

const phases = [
  {
    title: "Source",
    icon: "bi-search",
    metric: "48h",
    detail: "Fabric, trim, and factory options organized into a buyer-ready sourcing board.",
  },
  {
    title: "Develop",
    icon: "bi-bezier2",
    metric: "3D",
    detail: "Samples, measurements, approvals, and visual product checks handled in one React flow.",
  },
  {
    title: "Produce",
    icon: "bi-cpu",
    metric: "Live",
    detail: "Production milestones, quality gates, and shipment readiness made visible.",
  },
];

export default function InnovationShowcase() {
  const [activeIndex, setActiveIndex] = useState(1);
  const active = phases[activeIndex];

  return (
    <section className="innovation-showcase" id="innovation" aria-labelledby="innovationTitle">
      <div className="container">
        <div className="innovation-grid">
          <div className="innovation-copy" data-aos="fade-right">
            <span className="innovation-kicker">
              <i className="bi bi-stars" aria-hidden="true" />
              New React + WebGL experience
            </span>
            <h2 className="font-heading" id="innovationTitle">
              Interactive 3D sourcing dashboard for modern apparel buyers.
            </h2>
            <p>
              This section is built in React and powered by Three.js, with an animated textile field that moves in real time while buyers explore the workflow.
            </p>
            <div className="innovation-tabs" role="tablist" aria-label="Morgan workflow phases">
              {phases.map((phase, index) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === index}
                  className={activeIndex === index ? "is-active" : ""}
                  onClick={() => setActiveIndex(index)}
                  key={phase.title}
                >
                  <i className={`bi ${phase.icon}`} aria-hidden="true" />
                  {phase.title}
                </button>
              ))}
            </div>
          </div>

          <div className="innovation-stage tilt-3d" data-aos="fade-left">
            <ThreadField3D />
            <div className="innovation-hud">
              <span className="hud-label">Current Phase</span>
              <strong>{active.title}</strong>
              <p>{active.detail}</p>
            </div>
            <div className="innovation-metric">
              <span>{active.metric}</span>
              <small>{active.title} proof</small>
            </div>
            <div className="innovation-orbit" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
