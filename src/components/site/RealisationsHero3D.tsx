import { Component, Suspense, useRef, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows, Environment } from "@react-three/drei";
import type { Group, Mesh } from "three";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * Bobine de film stylisée (référence à la production audiovisuelle).
 * Géométrie volontairement simple (cylinders + torus) pour un rendu fluide,
 * sublimée par un environnement HDR studio et un éclairage chaud accent.
 */
const FilmReel = () => {
  const group = useRef<Group>(null);
  const inner = useRef<Mesh>(null);
  const reduced = prefersReducedMotion();

  useFrame((_, dt) => {
    if (reduced) return;
    if (group.current) group.current.rotation.z -= dt * 0.35;
    if (inner.current) inner.current.rotation.z += dt * 0.8;
  });

  // 6 trous (spokes) répartis sur le disque
  const holes = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2;
    return [Math.cos(a) * 0.9, Math.sin(a) * 0.9] as const;
  });

  return (
    <group ref={group} rotation={[Math.PI / 2.6, 0, 0]}>
      {/* Disque principal */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[1.55, 1.55, 0.12, 64]} />
        <meshStandardMaterial color="#15171c" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Bord extérieur (rim accent) */}
      <mesh>
        <torusGeometry args={[1.55, 0.045, 16, 96]} />
        <meshStandardMaterial
          color="#c79a4a"
          metalness={1}
          roughness={0.18}
          emissive="#c79a4a"
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Moyeu central */}
      <mesh ref={inner}>
        <cylinderGeometry args={[0.32, 0.32, 0.18, 32]} />
        <meshStandardMaterial color="#c79a4a" metalness={1} roughness={0.15} />
      </mesh>

      {/* Spokes / trous lumineux */}
      {holes.map(([x, y], i) => (
        <mesh key={i} position={[x, 0.001, y]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.14, 24]} />
          <meshStandardMaterial color="#0a0c10" metalness={0.6} roughness={0.6} />
        </mesh>
      ))}

      {/* Liseré interne */}
      <mesh>
        <torusGeometry args={[0.55, 0.025, 12, 64]} />
        <meshStandardMaterial color="#ffffff" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
};

/** Ruban de pellicule incurvé qui flotte autour de la bobine. */
const FilmStrip = () => (
  <Float speed={1.1} rotationIntensity={0.3} floatIntensity={0.5}>
    <mesh position={[1.6, -0.4, -0.6]} rotation={[0.4, 0.7, 0.2]}>
      <torusGeometry args={[1.1, 0.08, 12, 64, Math.PI * 1.2]} />
      <meshStandardMaterial color="#1a1f2b" metalness={0.7} roughness={0.4} />
    </mesh>
  </Float>
);

const Scene = () => (
  <>
    <ambientLight intensity={0.35} />
    <directionalLight position={[4, 5, 3]} intensity={1.5} color="#fff5e0" castShadow />
    <directionalLight position={[-4, -2, -3]} intensity={0.6} color="#4a7fc7" />
    <pointLight position={[0, 1.5, 3]} intensity={1.1} color="#c79a4a" />

    <Float speed={0.9} rotationIntensity={0.15} floatIntensity={0.7}>
      <group scale={1.05}>
        <FilmReel />
      </group>
    </Float>
    <FilmStrip />

    <ContactShadows position={[0, -1.7, 0]} opacity={0.45} blur={2.6} far={4} resolution={256} />
    <Suspense fallback={null}>
      <Environment preset="studio" />
    </Suspense>
  </>
);

class Boundary extends Component<{ children: ReactNode; fallback: ReactNode }, { err: boolean }> {
  state = { err: false };
  static getDerivedStateFromError() {
    return { err: true };
  }
  componentDidCatch(e: unknown) {
    console.error("[RealisationsHero3D]", e);
  }
  render() {
    return this.state.err ? this.props.fallback : this.props.children;
  }
}

const Fallback = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="size-56 rounded-full border border-accent/40" />
    <div className="absolute size-40 rounded-full bg-[radial-gradient(closest-side,hsl(38_60%_55%/0.5),transparent_70%)] blur-2xl" />
  </div>
);

export const RealisationsHero3D = () => (
  <div className="relative mx-auto h-[240px] w-full max-w-[320px] sm:h-[300px] sm:max-w-[380px] lg:h-[380px] lg:max-w-[420px]">
    <Boundary fallback={<Fallback />}>
      <Canvas
        camera={{ position: [0, 0.4, 5.6], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        shadows
      >
        <Scene />
      </Canvas>
    </Boundary>
  </div>
);
