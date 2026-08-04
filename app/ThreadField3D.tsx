"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreadField3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 5.8);

    const group = new THREE.Group();
    group.position.set(1.35, -0.08, 0);
    group.rotation.set(-0.2, -0.34, -0.08);
    scene.add(group);

    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const keyLight = new THREE.PointLight(0xf4d2a2, 1.7, 18);
    keyLight.position.set(3, 2.6, 4);
    scene.add(keyLight);

    const strips: Array<{
      geometry: THREE.PlaneGeometry;
      base: Float32Array;
      phase: number;
      material: THREE.MeshPhysicalMaterial;
    }> = [];
    const colors = [0x0e223b, 0x183655, 0xc5a880, 0xf0ece4, 0x315c55];

    for (let index = 0; index < 18; index += 1) {
      const geometry = new THREE.PlaneGeometry(6, index % 5 === 2 ? 0.035 : 0.058, 110, 1);
      const material = new THREE.MeshPhysicalMaterial({
        color: colors[index % colors.length],
        roughness: 0.58,
        metalness: index % 5 === 2 ? 0.25 : 0.03,
        clearcoat: 0.22,
        transparent: true,
        opacity: index % 5 === 2 ? 0.75 : 0.88,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(0, (index - 8.5) * 0.14, (index % 6) * -0.05);
      mesh.rotation.z = -0.24 + index * 0.03;
      mesh.rotation.y = -0.18 + index * 0.012;
      group.add(mesh);
      const attribute = geometry.attributes.position as THREE.BufferAttribute;
      strips.push({ geometry, base: new Float32Array(attribute.array as Float32Array), phase: index * 0.52, material });
    }

    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 180;
    const particles = new Float32Array(particleCount * 3);
    for (let index = 0; index < particleCount; index += 1) {
      particles[index * 3] = (Math.random() - 0.5) * 5.4;
      particles[index * 3 + 1] = (Math.random() - 0.5) * 2.5;
      particles[index * 3 + 2] = (Math.random() - 0.5) * 1.7;
    }
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particles, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xe8d2ad,
      size: 0.02,
      transparent: true,
      opacity: 0.7,
    });
    const particleField = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particleField);
    const spoolGroup = new THREE.Group();
    const spoolCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.34, 0.34, 1.4, 42),
      new THREE.MeshStandardMaterial({ color: 0xc5a880, roughness: 0.36, metalness: 0.22 }),
    );
    const threadWrap = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.48, 0.045, 150, 12, 2, 7),
      new THREE.MeshBasicMaterial({ color: 0xf5ddba, transparent: true, opacity: 0.88 }),
    );
    spoolGroup.add(spoolCore, threadWrap);
    spoolGroup.position.set(-1.2, -0.15, 0.85);
    spoolGroup.rotation.set(1.22, 0.42, 0.08);
    group.add(spoolGroup);

    let frame = 0;
    const resize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const animate = (time = 0) => {
      const elapsed = time * 0.001;
      strips.forEach((strip) => {
        const attribute = strip.geometry.attributes.position as THREE.BufferAttribute;
        const array = attribute.array as Float32Array;
        for (let i = 0; i < array.length; i += 3) {
          const x = strip.base[i];
          array[i + 2] = strip.base[i + 2] + Math.sin(x * 2.1 + elapsed * 1.65 + strip.phase) * 0.08;
        }
        attribute.needsUpdate = true;
      });
      group.rotation.y = -0.34 + Math.sin(elapsed * 0.45) * 0.1;
      group.rotation.x = -0.2 + Math.cos(elapsed * 0.38) * 0.045;
      particleField.rotation.z = elapsed * 0.04;
      spoolGroup.rotation.z = elapsed * 0.9;
      threadWrap.rotation.y = elapsed * 1.25;
      renderer.render(scene, camera);
      if (!reducedMotion) frame = window.requestAnimationFrame(animate);
    };

    resize();
    animate();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      if (frame) cancelAnimationFrame(frame);
      renderer.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      strips.forEach((strip) => {
        strip.geometry.dispose();
        strip.material.dispose();
      });
      spoolCore.geometry.dispose();
      spoolCore.material.dispose();
      threadWrap.geometry.dispose();
      threadWrap.material.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="thread-field-canvas" data-testid="thread-field-3d" aria-hidden="true" />;
}
