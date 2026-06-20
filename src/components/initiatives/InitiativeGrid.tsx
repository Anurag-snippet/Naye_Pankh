import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_FILTERS, INITIATIVES } from "@/data/initiatives";
import type { InitiativeCategory } from "@/types";
import { EASE_EXPO_OUT } from "@/lib/motion";

type FilterId = InitiativeCategory | "all";

export function InitiativeGrid() {
  const [active, setActive] = useState<FilterId>("all");

  const filtered =
    active === "all"
      ? INITIATIVES
      : INITIATIVES.filter((i) => i.category === active);

  return (
    <div>
      {/* Filter pills */}
      <div
        className="relative mb-12 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Initiative categories"
      >
        {CATEGORY_FILTERS.map((f) => {
          const isActive = active === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(f.id)}
              data-cursor="hover"
              className="relative rounded-full border border-ink/15 px-5 py-2 text-sm font-medium uppercase tracking-[0.14em] transition-colors duration-300"
            >
              {isActive && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 32,
                  }}
                />
              )}
              <span
                className={`relative z-10 ${
                  isActive ? "text-cream" : "text-ink/70 hover:text-ink"
                }`}
              >
                {f.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item, i) => (
            <motion.article
              key={item.id}
              layout
              layoutId={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{
                duration: 0.55,
                ease: EASE_EXPO_OUT,
                delay: (i % 3) * 0.05,
              }}
              className="group cursor-pointer overflow-hidden rounded-md bg-ink/5"
              data-cursor="hover"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  width={1200}
                  height={1500}
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-expo group-hover:scale-[1.07]"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/85 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-ember">
                    {item.category}
                  </p>
                  <h3 className="mt-2 font-display text-3xl leading-tight">
                    {item.title}
                  </h3>
                </div>
                <span className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-cream/90 text-ink opacity-0 transition-all duration-500 ease-expo group-hover:opacity-100">
                  <ArrowUpRight size={16} />
                </span>
              </div>
              <div className="space-y-4 p-6">
                <p className="text-base text-ink/75">{item.summary}</p>
                {item.impact && (
                  <ul className="flex flex-wrap gap-4 border-t border-ink/10 pt-4">
                    {item.impact.map((m) => (
                      <li key={m.label}>
                        <div className="font-display text-xl text-ink">
                          {m.value}
                        </div>
                        <div className="text-[10px] uppercase tracking-[0.18em] text-ink/50">
                          {m.label}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
