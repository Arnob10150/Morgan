"use client";

import { useState, type CSSProperties } from "react";
import ThreadField3D from "./ThreadField3D";

const proofCards = [
  { label: "3D Fabric Map", value: "Live", icon: "bi-box" },
  { label: "Sample Flow", value: "06", icon: "bi-bezier2" },
  { label: "QA Gates", value: "AQL", icon: "bi-shield-check" },
];

export default function Hero3DExperience() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  return (
    <div
      className="hero-3d-experience"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setTilt({
          x: ((event.clientY - rect.top) / rect.height - 0.5) * -10,
          y: ((event.clientX - rect.left) / rect.width - 0.5) * 12,
        });
      }}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ "--hero-stage-x": `${tilt.x}deg`, "--hero-stage-y": `${tilt.y}deg` } as CSSProperties}
      aria-label="Interactive 3D apparel production preview"
    >
      <div className="hero-3d-screen">
        <ThreadField3D />
        <div className="hero-3d-gridline" aria-hidden="true" />
        <div className="hero-3d-core" aria-hidden="true">
          <span className="core-ring core-ring-1" />
          <span className="core-ring core-ring-2" />
          <span className="core-ring core-ring-3" />
          <span className="core-node core-node-1" />
          <span className="core-node core-node-2" />
          <span className="core-node core-node-3" />
        </div>
        <div className="hero-3d-caption">
          <span>React + Three.js</span>
          <strong>Animated textile production engine</strong>
        </div>
      </div>

      <div className="hero-3d-card-stack" aria-hidden="true">
        {proofCards.map((card, index) => (
          <div className={`hero-3d-proof hero-3d-proof-${index + 1}`} key={card.label}>
            <i className={`bi ${card.icon}`} />
            <span>{card.label}</span>
            <strong>{card.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
