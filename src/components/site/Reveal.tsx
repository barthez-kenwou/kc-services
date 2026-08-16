import { motion, type Variants } from "framer-motion";
import { type ReactNode } from "react";

const variants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** marge négative pour déclencher l'animation un peu avant l'entrée dans la viewport */
  margin?: string;
}

export const Reveal = ({ children, delay = 0, className, margin = "-80px" }: RevealProps) => (
  <motion.div
    className={className}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin }}
    transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    variants={variants}
  >
    {children}
  </motion.div>
);
