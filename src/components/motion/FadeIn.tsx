import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE_EXPO_OUT } from "@/lib/motion";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/** Lightweight whileInView fade + rise utility. */
export function FadeIn({ children, delay = 0, y = 24, className }: FadeInProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.7, ease: EASE_EXPO_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}
