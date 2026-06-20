import {
  type ReactNode,
  useRef,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePointerFine } from "@/hooks/use-pointer-fine";

interface MagneticProps {
  children: ReactNode;
  /** 0–1, how strongly the child follows the cursor. Default 0.35. */
  strength?: number;
  /** Extra class on the wrapper. */
  className?: string;
}

/**
 * Wraps children in a div that subtly translates toward the cursor
 * while hovered. No-ops on touch devices.
 */
export function Magnetic({
  children,
  strength = 0.35,
  className,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = usePointerFine();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const config = { stiffness: 200, damping: 18, mass: 0.4 } as const;
  const sx = useSpring(x, config);
  const sy = useSpring(y, config);

  const handleMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!fine || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ x: sx, y: sy }}
      className={className}
      data-cursor="hover"
    >
      {children}
    </motion.div>
  );
}
