import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePointerFine } from "@/hooks/use-pointer-fine";

/**
 * A crisp trailing element that uses CSS blend modes to invert colors behind it.
 * The native cursor remains fully visible and functional.
 */
export function CustomCursor() {
  const fine = usePointerFine();
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  
  // High-performance spring physics for a responsive, elastic trailing effect
  const springConfig = { stiffness: 350, damping: 32, mass: 0.2 } as const;
  const sx = useSpring(x, springConfig);
  const sy = useSpring(y, springConfig);

  useEffect(() => {
    if (!fine) return;

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest(
        '[data-cursor="hover"], a, button, [role="button"], input, textarea, select, label',
      );
      setHovering(Boolean(interactive));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
    };
  }, [fine, x, y]);

  if (!fine) return null;

  return (
    <motion.div
      aria-hidden
      // mix-blend-difference cuts through background layers. z-[100] keeps it on top of text layouts.
      className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center mix-blend-difference"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
    >
      <motion.span
        // Using a solid white color so the inversion is high contrast (white inverts any color completely)
        className="block rounded-full bg-white"
        animate={{
          width: hovering ? 64 : 24,
          height: hovering ? 64 : 24,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />
    </motion.div>
  );
}