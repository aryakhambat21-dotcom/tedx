import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Hairline scroll-depth indicator pinned subtly at the top viewport edge.
 * Uses GPU-only scaleX transform for zero layout cost.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#8E1727] via-[#C51E27] to-[#D65B35] opacity-90"
    />
  );
}
