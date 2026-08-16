import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, ContactShadows } from "@react-three/drei";
import type { Mesh } from "three";

const Knot = () => {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.x = t * 0.15;
    ref.current.rotation.y = t * 0.22;
  });
  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={1.2}>
      <mesh ref={ref} scale={1.35}>
        <torusKnotGeometry args={[1, 0.32, 128, 24]} />
        <MeshDistortMaterial
          color="#c79a4a"
          roughness={0.2}
          metalness={0.85}
          distort={0.28}
          speed={1.2}
        />
      </mesh>
    </Float>
  );
};

const Orb = () => (
  <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.6}>
    <mesh position={[2.1, -1.1, -1]} scale={0.5}>
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#1a3a7a" roughness={0.25} metalness={0.6} flatShading />
    </mesh>
  </Float>
);

const Cube = () => (
  <Float speed={1.4} rotationIntensity={0.6} floatIntensity={0.8}>
    <mesh position={[-2.2, 1.2, -2]} scale={0.4} rotation={[0.4, 0.6, 0]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#ffffff" roughness={0.15} metalness={0.9} />
    </mesh>
  </Float>
);

export const ManifestoScene = () => (
  <>
    <ambientLight intensity={0.6} />
    <directionalLight position={[5, 5, 5]} intensity={1.4} color="#fff5e0" />
    <directionalLight position={[-5, -2, -3]} intensity={0.7} color="#4a7fc7" />
    <pointLight position={[0, 3, 4]} intensity={0.8} color="#c79a4a" />
    <Knot />
    <Orb />
    <Cube />
    <ContactShadows position={[0, -1.9, 0]} opacity={0.3} blur={2.4} far={4} resolution={256} />
  </>
);
