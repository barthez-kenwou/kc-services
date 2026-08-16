import { motion } from "framer-motion";

interface Props {
  reduce: boolean | null;
}

export const AboutHeroScrollHint = ({ reduce }: Props) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 1.2, duration: 0.8 }}
    className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
    aria-hidden
  >
    <span className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground">Scroll</span>
    <span className="relative block h-10 w-px overflow-hidden bg-foreground/15">
      <motion.span
        className="absolute inset-x-0 top-0 block h-1/2 bg-primary"
        animate={reduce ? undefined : { y: ["-100%", "200%"] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      />
    </span>
  </motion.div>
);
