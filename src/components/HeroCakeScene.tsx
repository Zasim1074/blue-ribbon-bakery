"use client";

import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment } from "@react-three/drei";
import { gsap } from "gsap";
import type { Group } from "three";

function Fruit({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  return (
    <mesh position={position} scale={[scale, scale * 0.78, scale]} castShadow>
      <sphereGeometry args={[0.13, 24, 20]} />
      <meshStandardMaterial color={color} roughness={0.34} />
    </mesh>
  );
}

function KiwiSlice({ position, rotation = 0 }: { position: [number, number, number]; rotation?: number }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh>
        <cylinderGeometry args={[0.23, 0.23, 0.045, 40]} />
        <meshStandardMaterial color="#9aaf58" roughness={0.52} />
      </mesh>
      <mesh position={[0, 0.026, 0]}>
        <cylinderGeometry args={[0.075, 0.075, 0.012, 32]} />
        <meshStandardMaterial color="#e8d69b" roughness={0.6} />
      </mesh>
      {Array.from({ length: 10 }, (_, index) => {
        const angle = (index / 10) * Math.PI * 2;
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
      <mesh scale={[0.15, 0.19, 0.14]} castShadow>
        <sphereGeometry args={[1, 24, 20]} />
        <meshStandardMaterial color="#b83d32" roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.15, 0]}>
        <coneGeometry args={[0.09, 0.11, 7]} />
        <meshStandardMaterial color="#557344" roughness={0.7} />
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

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(".hero-cake-model", { opacity: 1 });
        return;
      }

      context = gsap.context(() => {
        const mobile = window.matchMedia("(max-width: 760px)").matches;
        const motion = gsap.timeline({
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
        });

        motion
          .to(".hero__copy", { y: -75, opacity: 0.12, duration: 0.28 }, 0)
          .to(".hero-stage__image > img", { opacity: 0, duration: 0.38 }, 0)
          .to(".hero-cake-model", { opacity: 1, duration: 0.32 }, 0)
          .to(".hero-stage__label, .hero-stage__stamp, .hero__image-caption", { opacity: 0, y: -18, duration: 0.2 }, 0)
          .to(cake.current!.rotation, {
            x: Math.PI / 2,
            duration: 1.05,
            onUpdate: () => {
              document.querySelector(".hero-cake-model")?.setAttribute("data-cake-tilt", String(cake.current?.rotation.x ?? 0));
            },
          }, 0.05)
          .to(cake.current!.rotation, {
            y: Math.PI * 2,
            duration: 1.35,
            onUpdate: () => {
              document.querySelector(".hero-cake-model")?.setAttribute("data-cake-spin", String(cake.current?.rotation.y ?? 0));
            },
          }, 1.05);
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
      {/* Cake board */}
      <mesh position={[0, -0.56, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.52, 1.52, 0.1, 96]} />
        <meshStandardMaterial color="#e8d8c4" roughness={0.34} metalness={0.08} />
      </mesh>
      <mesh position={[0, -0.06, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.42, 1.42, 0.9, 96]} />
        <meshStandardMaterial color="#f3e8d9" roughness={0.72} />
      </mesh>
      {/* Smooth frosting top and piped edge */}
      <mesh position={[0, 0.41, 0]} castShadow>
        <cylinderGeometry args={[1.435, 1.435, 0.09, 96]} />
        <meshStandardMaterial color="#fff7eb" roughness={0.42} />
      </mesh>
      {Array.from({ length: 24 }, (_, index) => {
        const angle = (index / 24) * Math.PI * 2;
        return (
          <mesh key={index} position={[Math.cos(angle) * 1.37, 0.34, Math.sin(angle) * 1.37]} scale={[0.12, 0.16, 0.12]} castShadow>
            <sphereGeometry args={[1, 16, 12]} />
            <meshStandardMaterial color="#fff7eb" roughness={0.48} />
          </mesh>
        );
      })}
      {/* Fruit arranged on the top surface */}
      <KiwiSlice position={[-0.42, 0.49, -0.36]} rotation={0.3} />
      <KiwiSlice position={[0.36, 0.49, 0.36]} rotation={0.8} />
      <KiwiSlice position={[0.55, 0.49, -0.43]} rotation={0.2} />
      <Strawberry position={[-0.78, 0.49, 0.36]} rotation={0.3} />
      <Strawberry position={[0.05, 0.49, -0.78]} rotation={-0.5} />
      <Strawberry position={[0.84, 0.49, 0.05]} rotation={0.8} />
      <Strawberry position={[-0.08, 0.49, 0.78]} rotation={-0.3} />
      <Fruit position={[-0.92, 0.49, -0.28]} color="#a92e2b" scale={0.85} />
      <Fruit position={[0.95, 0.49, -0.5]} color="#b52f31" scale={0.8} />
      <Fruit position={[-0.55, 0.49, 0.83]} color="#d66a36" scale={0.78} />
      <Fruit position={[0.78, 0.49, 0.72]} color="#d6a34e" scale={0.8} />
      <Fruit position={[0.02, 0.49, 0.12]} color="#8c2d29" scale={0.82} />
      <Fruit position={[-0.05, 0.49, -0.15]} color="#d65a45" scale={0.65} />
    </group>
  );
}

export default function HeroCakeScene() {
  return (
    <div className="hero-cake-model" aria-label="Three-dimensional fruit celebration cake">
      <Canvas
        dpr={[1, 1.7]}
        camera={{ position: [0, 5.1, 0.01], fov: 36, near: 0.1, far: 50, up: [0, 0, -1] }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        shadows
      >
        <ambientLight intensity={1.35} />
        <directionalLight position={[-3, 6, 4]} intensity={2.4} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
        <directionalLight position={[4, 2, -3]} intensity={0.75} color="#ffe0b2" />
        <CakeModel />
        <ContactShadows position={[0, -0.64, 0]} opacity={0.25} scale={4.4} blur={2.8} far={2} />
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
