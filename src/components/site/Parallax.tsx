import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

interface ParallaxProps {
  children: ReactNode;
  /** Amplitude en pixels (positif = monte plus vite). */
  offset?: number;
  className?: string;
}

/**
 * Parallax scroll-linked — KISS, GPU-only (transform).
 * Respecte prefers-reduced-motion.
 */
export const Parallax = ({ children, offset = 80, className }: ParallaxProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y: MotionValue<number> = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={reduce ? undefined : { y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};
