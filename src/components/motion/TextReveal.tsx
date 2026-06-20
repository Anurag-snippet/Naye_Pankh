import { type ElementType, useMemo } from "react";
import { motion, type Variants } from "framer-motion";
import { EASE_EXPO_OUT } from "@/lib/motion";

interface TextRevealProps {
  /** Single line of text to reveal. */
  text: string;
  /** Render tag: 'h1' | 'h2' | 'h3' | 'p' | 'span'. */
  as?: ElementType;
  /** Split granularity. */
  split?: "words" | "chars";
  /** Per-token stagger (seconds). */
  stagger?: number;
  /** Initial delay before the first token. */
  delay?: number;
  className?: string;
}

/**
 * Splits a string into words (or chars) and rises each token from
 * below the baseline as it enters the viewport. Runs once.
 */
export function TextReveal({
  text,
  as: Tag = "h2",
  split = "words",
  stagger = 0.06,
  delay = 0,
  className,
}: TextRevealProps) {
  const tokens = useMemo(
    () => (split === "words" ? text.split(/(\s+)/) : Array.from(text)),
    [text, split],
  );

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  const child: Variants = {
    hidden: { y: "110%", opacity: 0 },
    show: {
      y: "0%",
      opacity: 1,
      transition: { duration: 0.8, ease: EASE_EXPO_OUT },
    },
  };

  const MotionTag = motion(Tag);

  return (
    <MotionTag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10% 0px" }}
    >
      {tokens.map((token, i) =>
        /\s+/.test(token) ? (
          <span key={i}>{token}</span>
        ) : (
          <span
            key={i}
            className="inline-block overflow-hidden align-bottom"
            style={{ lineHeight: 1.05 }}
          >
            <motion.span variants={child} className="inline-block">
              {token}
            </motion.span>
          </span>
        ),
      )}
    </MotionTag>
  );
}
