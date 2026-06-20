import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { NAV_LINKS, SITE } from "@/data/site";
import { EASE_EXPO_OUT } from "@/lib/motion";

/**
 * Site navigation.
 * - Desktop: inline links with magnetic hover.
 * - Mobile (<md): animated hamburger that opens a full-screen cream overlay.
 */
export function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Close mobile menu on route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 md:px-10">
          <Magnetic strength={0.25}>
            <Link
              to="/"
              className="font-display text-3xl tracking-tight text-ink"
              aria-label={SITE.name}
            >
              naye<span className="text-ember">.</span>pankh
            </Link>
          </Magnetic>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <Magnetic key={link.to} strength={0.2}>
                <Link
                  to={link.to}
                  className="group relative px-4 py-2 text-sm font-medium tracking-wide text-ink/80 transition-colors hover:text-ink"
                  activeProps={{ className: "text-ink" }}
                  activeOptions={{ exact: link.to === "/" }}
                >
                  <span>{link.label}</span>
                  <span className="pointer-events-none absolute inset-x-4 -bottom-px h-px origin-left scale-x-0 bg-ember transition-transform duration-500 ease-expo group-hover:scale-x-100 group-data-[status=active]:scale-x-100" />
                </Link>
              </Magnetic>
            ))}
            <ThemeToggle />
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative z-[60] grid h-11 w-11 place-items-center rounded-full border border-ink/15 bg-cream/80 text-ink backdrop-blur md:hidden"
            data-cursor="hover"
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="x"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <X size={20} />
                </motion.span>
              ) : (
                <motion.span
                  key="m"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <Menu size={20} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-40 flex flex-col bg-cream md:hidden"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.65, ease: EASE_EXPO_OUT }}
          >
            <nav className="mt-28 flex flex-1 flex-col gap-2 px-8">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.15 + i * 0.06,
                    duration: 0.55,
                    ease: EASE_EXPO_OUT,
                  }}
                >
                  <Link
                    to={link.to}
                    className="block py-3 font-display text-5xl tracking-tight text-ink"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="px-8 pb-10"
            >
              <div className="mb-8 flex items-center justify-between gap-4">
                <ThemeToggle />
                <p className="text-sm text-ink/70">{SITE.email} · {SITE.phone}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
