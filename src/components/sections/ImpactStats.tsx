import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { IMPACT_STATS } from "@/data/site";
import { TextReveal } from "@/components/motion/TextReveal";
import { EASE_EXPO_OUT } from "@/lib/motion";

function CountUp({ to, suffix }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(to * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {value.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function ImpactStats() {
  return (
    <section className="bg-cream py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="mb-16 max-w-3xl">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-ember">
            Our impact
          </p>
          <TextReveal
            as="h2"
            text="Small acts. Repeated daily. By the youth of India."
            className="font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl"
          />
        </div>

        <div className="grid gap-px overflow-hidden rounded-md border border-ink/10 bg-ink/10 md:grid-cols-4">
          {IMPACT_STATS.map((s, i) => (
            <div
              key={s.label}
              className="group relative bg-cream p-8 transition-colors duration-500 ease-expo hover:bg-ink"
              style={{ transitionDelay: `${i * 30}ms` }}
            >
              <div className="font-display text-5xl leading-none text-ink transition-colors duration-500 ease-expo group-hover:text-cream md:text-7xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-6 text-sm uppercase tracking-[0.18em] text-ink/60 transition-colors duration-500 ease-expo group-hover:text-cream/70">
                {s.label}
              </div>
              <div className="absolute right-6 top-6 h-2 w-2 rounded-full bg-ember opacity-0 transition-opacity duration-500 ease-expo group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Suppress unused-import-when-tree-shaken hint.
void EASE_EXPO_OUT;
