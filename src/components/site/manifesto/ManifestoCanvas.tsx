import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import { ManifestoScene } from "./ManifestoScene";
import { ManifestoStaticFallback, ThreeErrorBoundary } from "./ThreeErrorBoundary";

export const ManifestoCanvas = () => (
  <div className="relative h-[320px] sm:h-[400px] lg:col-span-5 lg:h-[560px]">
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0"
    >
      <ThreeErrorBoundary fallback={<ManifestoStaticFallback />}>
        <Canvas
          camera={{ position: [0, 0, 6.5], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          frameloop="demand"
          onCreated={({ invalidate }) => {
            let raf = 0;
            const tick = () => {
              invalidate();
              raf = requestAnimationFrame(tick);
            };
            tick();
            return () => cancelAnimationFrame(raf);
          }}
        >
          <Suspense fallback={null}>
            <ManifestoScene />
          </Suspense>
        </Canvas>
      </ThreeErrorBoundary>
    </motion.div>
  </div>
);
