import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { INITIATIVES } from "@/data/initiatives";
import { TextReveal } from "@/components/motion/TextReveal";
import { EASE_EXPO_OUT } from "@/lib/motion";
import { Magnetic } from "@/components/motion/Magnetic";

export function InitiativesPreview() {
  const featured = INITIATIVES.slice(0, 4);

  return (
    <section className="bg-cream pb-28 md:pb-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-ember">
              Initiatives
            </p>
            <TextReveal
              as="h2"
              text="Six programmes. One mission."
              className="font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl"
            />
          </div>
          <Magnetic strength={0.25}>
            <Link
              to="/initiatives"
              className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-ink underline decoration-ember decoration-2 underline-offset-[6px]"
              data-cursor="hover"
            >
              See all initiatives <ArrowUpRight size={16} />
            </Link>
          </Magnetic>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                duration: 0.8,
                ease: EASE_EXPO_OUT,
                delay: (i % 2) * 0.1,
              }}
              className={i % 2 === 1 ? "md:mt-16" : ""}
            >
              <Link
                to="/initiatives"
                className="group block overflow-hidden rounded-md bg-ink/5"
                data-cursor="hover"
              >
                <div className="relative aspect-[5/4] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    width={1200}
                    height={960}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-expo group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 ease-expo group-hover:bg-ink/10" />
                </div>
                <div className="flex items-center justify-between p-6">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-ember">
                      {item.category}
                    </p>
                    <h3 className="mt-2 font-display text-3xl leading-tight text-ink">
                      {item.title}
                    </h3>
                  </div>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ink/20 text-ink transition-all duration-500 ease-expo group-hover:bg-ink group-hover:text-cream">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
