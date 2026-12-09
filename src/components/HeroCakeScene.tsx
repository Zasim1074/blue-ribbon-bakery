"use client";

import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { gsap } from "gsap";
import type { Group } from "three";

function Fruit({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  return (
    <mesh position={position} scale={[scale, scale * 0.78, scale]}>
      <sphereGeometry args={[0.13, 28, 22]} />
      <meshStandardMaterial color={color} roughness={0.3} />
    </mesh>
  );
}

function KiwiSlice({ position, rotation = 0 }: { position: [number, number, number]; rotation?: number }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh>
        <cylinderGeometry args={[0.23, 0.23, 0.045, 48]} />
        <meshStandardMaterial color="#9aaf58" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.026, 0]}>
        <cylinderGeometry args={[0.075, 0.075, 0.012, 32]} />
        <meshStandardMaterial color="#e8d69b" roughness={0.55} />
      </mesh>
      {Array.from({ length: 12 }, (_, index) => {
        const angle = (index / 12) * Math.PI * 2;
        return (
          <mesh key={index} position={[Math.cos(angle) * 0.13, 0.034, Math.sin(angle) * 0.13]}>
            <sphereGeometry args={[0.012, 8, 8]} />
            <meshStandardMaterial color="#343b25" roughness={0.5} />
          </mesh>
        );
      })}
    </group>
  );
}

function Strawberry({ position, rotation = 0 }: { position: [number, number, number]; rotation?: number }) {
  return (
    <group position={position} rotation={[0, rotation, -0.18]}>
      <mesh scale={[0.15, 0.19, 0.14]}>
        <sphereGeometry args={[1, 28, 22]} />
        <meshStandardMaterial color="#b83d32" roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.15, 0]}>
        <coneGeometry args={[0.09, 0.11, 9]} />
        <meshStandardMaterial color="#557344" roughness={0.65} />
      </mesh>
    </group>
  );
}

function CakeModel() {
  const cake = useRef<Group>(null);

  useEffect(() => {
    let context: gsap.Context | undefined;
    let cancelled = false;

    const setup = async () => {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled || !cake.current) return;
      gsap.registerPlugin(ScrollTrigger);

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      context = gsap.context(() => {
        const mobile = window.matchMedia("(max-width: 760px)").matches;
        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: mobile ? "+=1450" : "+=1900",
            scrub: 0.8,
            pin: ".hero",
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
          .to(".hero__copy", { y: -75, opacity: 0.12, duration: 0.28 }, 0)
          .to(".hero-stage__image > img", { opacity: 0, duration: 0.38 }, 0)
          .to(".hero-cake-model", { opacity: 1, duration: 0.32 }, 0)
          .to(".hero-stage__label, .hero-stage__stamp, .hero__image-caption", { opacity: 0, y: -18, duration: 0.2 }, 0)
          // Rotate around the cake's vertical axis only. The base stays underneath throughout.
          .to(cake.current!.rotation, { y: Math.PI * 2, duration: 1.8 }, 0.12);
      }, document.querySelector(".bakery-site") ?? undefined);

      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    void setup();
    return () => {
      cancelled = true;
      context?.revert();
    };
  }, []);

  return (
    <group ref={cake} position={[0, 0, 0]}>
      {/* Cake board — the bottom reference stays below the cake during the full orbit. */}
      <mesh position={[0, -0.67, 0]}>
        <cylinderGeometry args={[1.53, 1.53, 0.1, 96]} />
        <meshStandardMaterial color="#e8d8c4" roughness={0.4} metalness={0.04} />
      </mesh>

      {/* Two visible sponge layers with a cream filling seam between them. */}
      <mesh position={[0, -0.38, 0]}>
        <cylinderGeometry args={[1.34, 1.34, 0.46, 96]} />
        <meshStandardMaterial color="#d99a4c" roughness={0.76} />
      </mesh>
      <mesh position={[0, -0.105, 0]}>
        <cylinderGeometry args={[1.365, 1.365, 0.12, 96]} />
        <meshStandardMaterial color="#fff0d9" roughness={0.58} />
      </mesh>
      <mesh position={[0, 0.17, 0]}>
        <cylinderGeometry args={[1.34, 1.34, 0.46, 96]} />
        <meshStandardMaterial color="#e4aa60" roughness={0.72} />
      </mesh>

      {/* A light coat of cream on the top, leaving the sponge and filling visible at the sides. */}
      <mesh position={[0, 0.415, 0]}>
        <cylinderGeometry args={[1.36, 1.36, 0.07, 96]} />
        <meshStandardMaterial color="#fff7eb" roughness={0.42} />
      </mesh>
      {Array.from({ length: 28 }, (_, index) => {
        const angle = (index / 28) * Math.PI * 2;
        return (
          <mesh key={index} position={[Math.cos(angle) * 1.31, 0.38, Math.sin(angle) * 1.31]} scale={[0.105, 0.13, 0.105]}>
            <sphereGeometry args={[1, 18, 14]} />
            <meshStandardMaterial color="#fff7eb" roughness={0.48} />
          </mesh>
        );
      })}

      {/* Fruit garnish sits on the upper face, never underneath the sponge. */}
      <KiwiSlice position={[-0.42, 0.47, -0.36]} rotation={0.3} />
      <KiwiSlice position={[0.36, 0.47, 0.36]} rotation={0.8} />
      <KiwiSlice position={[0.55, 0.47, -0.43]} rotation={0.2} />
      <Strawberry position={[-0.78, 0.48, 0.36]} rotation={0.3} />
      <Strawberry position={[0.05, 0.48, -0.78]} rotation={-0.5} />
      <Strawberry position={[0.84, 0.48, 0.05]} rotation={0.8} />
      <Strawberry position={[-0.08, 0.48, 0.78]} rotation={-0.3} />
      <Fruit position={[-0.92, 0.48, -0.28]} color="#a92e2b" scale={0.85} />
      <Fruit position={[0.95, 0.48, -0.5]} color="#b52f31" scale={0.8} />
      <Fruit position={[-0.55, 0.48, 0.83]} color="#d66a36" scale={0.78} />
      <Fruit position={[0.78, 0.48, 0.72]} color="#d6a34e" scale={0.8} />
      <Fruit position={[0.02, 0.48, 0.12]} color="#8c2d29" scale={0.82} />
      <Fruit position={[-0.05, 0.48, -0.15]} color="#d65a45" scale={0.65} />
    </group>
  );
}

export default function HeroCakeScene() {
  return (
    <div className="hero-cake-model" aria-label="Three-dimensional fruit celebration cake rotating through a full 360-degree view">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 2.8, 5.8], fov: 35, near: 0.1, far: 50 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.15} />
        <directionalLight position={[-3, 6, 4]} intensity={2.1} />
        <directionalLight position={[4, 2, -3]} intensity={0.7} color="#ffe0b2" />
        <CakeModel />
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
