import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/data/site";

/** Infinite-feel horizontal marquee of testimonial cards. */
export function TestimonialMarquee() {
  const items = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="overflow-hidden bg-ink py-24 text-cream md:py-32">
      <div className="mx-auto mb-12 max-w-[1400px] px-6 md:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-ember">Voices</p>
      </div>
      <motion.div
        className="flex gap-6"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {items.map((t, i) => (
          <article
            key={i}
            className="flex w-[min(80vw,520px)] shrink-0 flex-col justify-between rounded-md border border-cream/15 bg-cream/[0.04] p-8 backdrop-blur"
          >
            <p className="font-display text-2xl leading-snug text-cream md:text-3xl">
              "{t.quote}"
            </p>
            <div className="mt-8">
              <p className="text-sm font-medium text-cream">{t.author}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-cream/50">
                {t.role}
              </p>
            </div>
          </article>
        ))}
      </motion.div>
    </section>
  );
}
