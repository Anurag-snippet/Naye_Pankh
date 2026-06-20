import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-children.jpg";
import { TextReveal } from "@/components/motion/TextReveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { EASE_EXPO_OUT } from "@/lib/motion";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section
      ref={ref}
      className="relative grain min-h-[100svh] overflow-hidden bg-cream pt-32"
      id="top"
    >
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 md:px-10 md:pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="flex flex-col justify-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_EXPO_OUT }}
            className="mb-6 inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-ink/60"
          >
            <span className="h-px w-10 bg-ember" />
            UP Govt · 80G & 12A Registered NGO
          </motion.p>

          <TextReveal
            as="h1"
            text="Giving wings to those who dare to dream."
            className="font-display text-[clamp(3rem,8vw,7.5rem)] leading-[0.95] tracking-tight text-ink"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease: EASE_EXPO_OUT }}
            className="mt-8 max-w-xl text-lg text-ink/70 md:text-xl"
          >
            NayePankh Foundation is one of India's largest student-led NGOs —
            feeding, teaching and empowering communities since 2020. Join two
            lakh stories of change.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8, ease: EASE_EXPO_OUT }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic strength={0.4}>
              <Link
                to="/donate"
                className="group relative inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-sm font-medium uppercase tracking-[0.18em] text-cream"
                data-cursor="hover"
              >
                <span className="relative z-10">Donate now</span>
                <span className="relative z-10 grid h-7 w-7 place-items-center rounded-full bg-ember text-cream transition-transform duration-500 ease-expo group-hover:rotate-45">
                  <ArrowDown size={14} className="-rotate-45" />
                </span>
              </Link>
            </Magnetic>

            <Magnetic strength={0.3}>
              <Link
                to="/initiatives"
                className="text-sm font-medium uppercase tracking-[0.18em] text-ink underline decoration-ember decoration-2 underline-offset-[6px] hover:decoration-gold"
                data-cursor="hover"
              >
                See our work
              </Link>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE_EXPO_OUT }}
          className="relative aspect-[4/5] overflow-hidden rounded-md lg:aspect-auto lg:h-[80vh]"
        >
          <motion.img
            src={heroImg}
            alt="Children smiling in a classroom supported by NayePankh"
            width={1600}
            height={1200}
            style={{ y, scale }}
            className="absolute inset-0 h-[115%] w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-cream to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-cream">
            <span className="font-display text-2xl leading-none">
              2,00,000+
            </span>
            <span className="max-w-[10rem] text-right text-xs uppercase tracking-[0.2em]">
              Lives touched and counting
            </span>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-ink/50"
      >
        Scroll
      </motion.div>
    </section>
  );
}
