"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Grid } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/* Detecta el tema activo (.dark en <html>) y reacciona al toggle. */
function useIsDark() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const el = document.documentElement;
    const update = () => setDark(el.classList.contains("dark"));
    update();
    const obs = new MutationObserver(update);
    obs.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);
  return dark;
}

type Vec = [number, number, number];
type Led = { pos: Vec; color: string; phase: number; speed: number };

function pick<T>(arr: T[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function Scene({ dark }: { dark: boolean }) {
  const bodyColor = dark ? "#15161a" : "#cfd1d6";
  const unitColors = dark ? ["#202229", "#2a2d36"] : ["#dfe0e4", "#c9cbd1"];
  const ledColors = dark
    ? ["#22c55e", "#22c55e", "#3b82f6", "#f59e0b"]
    : ["#16a34a", "#16a34a", "#2563eb", "#d97706"];

  // Construye racks, unidades de servidor y LEDs (estático, sin rotación).
  const { racks, units, leds } = useMemo(() => {
    const racks: Vec[] = [];
    const units: { pos: Vec; color: string }[] = [];
    const leds: Led[] = [];

    const xs = [-2.25, -0.75, 0.75, 2.25];
    const rows = [
      { z: -0.95, facing: 1 },
      { z: 0.95, facing: -1 },
    ];
    const unitCount = 6;

    xs.forEach((x) => {
      rows.forEach(({ z, facing }) => {
        racks.push([x, 0, z]);
        for (let i = 0; i < unitCount; i++) {
          const y = 0.66 - i * 0.26;
          units.push({ pos: [x, y, z + facing * 0.355], color: pick(unitColors) });
          // 1-2 LEDs por unidad, cerca del borde derecho
          const count = Math.random() > 0.4 ? 2 : 1;
          for (let k = 0; k < count; k++) {
            leds.push({
              pos: [x + 0.18 - k * 0.07, y, z + facing * 0.382],
              color: pick(ledColors),
              phase: Math.random() * Math.PI * 2,
              speed: 0.7 + Math.random() * 2.6,
            });
          }
        }
      });
    });

    return { racks, units, leds };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dark]);

  const ledRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    leds.forEach((led, i) => {
      const mesh = ledRefs.current[i];
      if (!mesh) return;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.3 + 0.9 * Math.abs(Math.sin(t * led.speed + led.phase));
    });
  });

  return (
    <group>
      {/* Cuerpos de rack */}
      {racks.map((p, i) => (
        <mesh key={`r${i}`} position={p}>
          <boxGeometry args={[0.72, 1.8, 0.72]} />
          <meshStandardMaterial color={bodyColor} metalness={0.55} roughness={0.5} />
        </mesh>
      ))}

      {/* Unidades de servidor (slots horizontales) */}
      {units.map((u, i) => (
        <mesh key={`u${i}`} position={u.pos}>
          <boxGeometry args={[0.66, 0.18, 0.04]} />
          <meshStandardMaterial color={u.color} metalness={0.35} roughness={0.65} />
        </mesh>
      ))}

      {/* LEDs (parpadean, sin mover el conjunto) */}
      {leds.map((led, i) => (
        <mesh
          key={`l${i}`}
          position={led.pos}
          ref={(el) => {
            ledRefs.current[i] = el;
          }}
        >
          <boxGeometry args={[0.03, 0.05, 0.02]} />
          <meshStandardMaterial
            color={led.color}
            emissive={led.color}
            emissiveIntensity={0.7}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Piso tech */}
      <Grid
        position={[0, -0.92, 0]}
        args={[18, 18]}
        cellSize={0.5}
        cellThickness={0.6}
        cellColor={dark ? "#1f2937" : "#d4d4d8"}
        sectionSize={2.5}
        sectionThickness={1}
        sectionColor={dark ? "#2563eb" : "#93c5fd"}
        fadeDistance={16}
        fadeStrength={1.5}
        infiniteGrid
      />
    </group>
  );
}

export function Datacenter3D() {
  const dark = useIsDark();
  const fog = dark ? "#050608" : "#fafaf9";
  return (
    <Canvas
      camera={{ position: [4.4, 2.6, 5.2], fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ alpha: true, antialias: true }}
      style={{ background: "transparent" }}
    >
      <fog attach="fog" args={[fog, 7, 15]} />
      <ambientLight intensity={dark ? 0.45 : 0.8} />
      <directionalLight position={[6, 9, 5]} intensity={dark ? 0.9 : 1.2} />
      {/* Luces de pasillo (glow tech) */}
      <pointLight position={[0, 1.7, 0]} intensity={dark ? 7 : 3} distance={7} color="#3b82f6" />
      <pointLight position={[-2, 1.4, 1.5]} intensity={dark ? 4 : 2} distance={6} color="#22c55e" />
      <Scene dark={dark} />
    </Canvas>
  );
}
