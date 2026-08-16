import { useEffect, useRef, useState, type RefObject } from "react";
import {
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

export interface HeroParallax {
  ref: RefObject<HTMLDivElement>;
  reduce: boolean | null;
  /** Wrap un style object — renvoie undefined si reduced-motion. */
  ms: <T extends object>(style: T) => T | undefined;
  scroll: {
    yGrid: MotionValue<string>;
    yHaloLeft: MotionValue<string>;
    yHaloRight: MotionValue<string>;
    yWordA: MotionValue<string>;
    yWordB: MotionValue<string>;
    xWordA: MotionValue<string>;
    xWordB: MotionValue<string>;
    yContent: MotionValue<string>;
    opacityContent: MotionValue<number>;
    scaleContent: MotionValue<number>;
  };
  mouse: {
    haloLX: MotionValue<number>;
    haloLY: MotionValue<number>;
    haloRX: MotionValue<number>;
    haloRY: MotionValue<number>;
    tiltX: MotionValue<number>;
    tiltY: MotionValue<number>;
    pointerX: MotionValue<string>;
    pointerY: MotionValue<string>;
  };
}

/** Centralise toutes les valeurs animées du hero À propos (scroll + souris). */
export const useHeroParallax = (): HeroParallax => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scroll = {
    yGrid: useTransform(scrollYProgress, [0, 1], ["0%", "35%"]),
    yHaloLeft: useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]),
    yHaloRight: useTransform(scrollYProgress, [0, 1], ["0%", "25%"]),
    yWordA: useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]),
    yWordB: useTransform(scrollYProgress, [0, 1], ["0%", "70%"]),
    xWordA: useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]),
    xWordB: useTransform(scrollYProgress, [0, 1], ["0%", "10%"]),
    yContent: useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]),
    opacityContent: useTransform(scrollYProgress, [0, 0.85], [1, 0.25]),
    scaleContent: useTransform(scrollYProgress, [0, 1], [1, 0.97]),
  };

  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const mx = useSpring(0, { stiffness: 60, damping: 18, mass: 0.4 });
  const my = useSpring(0, { stiffness: 60, damping: 18, mass: 0.4 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setPointer({
        x: (e.clientX - r.left) / r.width - 0.5,
        y: (e.clientY - r.top) / r.height - 0.5,
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce]);

  useEffect(() => {
    mx.set(pointer.x);
    my.set(pointer.y);
  }, [pointer, mx, my]);

  const mouse = {
    haloLX: useTransform(mx, [-0.5, 0.5], [-30, 30]),
    haloLY: useTransform(my, [-0.5, 0.5], [-20, 20]),
    haloRX: useTransform(mx, [-0.5, 0.5], [30, -30]),
    haloRY: useTransform(my, [-0.5, 0.5], [20, -20]),
    tiltX: useTransform(my, [-0.5, 0.5], [3, -3]),
    tiltY: useTransform(mx, [-0.5, 0.5], [-3, 3]),
    pointerX: useTransform(mx, [-0.5, 0.5], ["-20vw", "20vw"]),
    pointerY: useTransform(my, [-0.5, 0.5], ["-15vh", "15vh"]),
  };

  const ms = <T extends object>(style: T) => (reduce ? undefined : style);

  return { ref, reduce, ms, scroll, mouse };
};
