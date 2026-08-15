"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

type Product3DCardProps = {
  src: string;
  title: string;
  subtitle: string;
};

export default function Product3DCard({ src, title, subtitle }: Product3DCardProps) {
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const startRotationRef = useRef(0);
  const movedRef = useRef(false);
  const autoRotateFrameRef = useRef(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;
    let last = performance.now();
    const tick = (now: number) => {
      const delta = Math.min(now - last, 40);
      last = now;
      if (!draggingRef.current) setRotation((current) => current + delta * 0.018);
      autoRotateFrameRef.current = window.requestAnimationFrame(tick);
    };
    autoRotateFrameRef.current = window.requestAnimationFrame(tick);
    return () => cancelAnimationFrame(autoRotateFrameRef.current);
  }, []);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    movedRef.current = false;
    setIsDragging(true);
    startXRef.current = event.clientX;
    startRotationRef.current = rotation;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const delta = event.clientX - startXRef.current;
    if (Math.abs(delta) > 4) movedRef.current = true;
    setRotation(startRotationRef.current + delta * 0.5);
  };

  const endDrag = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    setRotation((current) => {
      const normalized = ((current % 360) + 360) % 360;
      const snapped = normalized > 90 && normalized < 270 ? 180 : 0;
      const wrapped = current - normalized;
      return wrapped + snapped;
    });
  };

  return (
    <div
      className={`product-3d-stage${isDragging ? " is-dragging" : ""}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
      onPointerCancel={endDrag}
    >
      <div className="product-3d-card" style={{ transform: `rotateY(${rotation}deg)` }}>
        <div className="product-3d-face product-3d-face-front">
          <img src={src} alt={title} draggable={false} />
        </div>
        <div className="product-3d-face product-3d-face-back">
          <span className="product-3d-back-mark">
            MORGAN<br />DESIGN BD
          </span>
          <span className="product-3d-back-title">{title}</span>
          <span className="product-3d-back-subtitle">{subtitle}</span>
        </div>
      </div>
      <div className="product-3d-hint" aria-hidden="true">
        <i className="bi bi-arrow-repeat" /> Auto 3D spin - drag to control
      </div>
    </div>
  );
}
