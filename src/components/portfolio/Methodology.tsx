import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Binoculars,
  ChevronsUp,
  FileText,
  KeyRound,
  ListTree,
  ScanSearch,
  ShieldCheck,
  Waypoints,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { methodology } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { EASE, Eyebrow, Reveal } from "./motion";

const icons: LucideIcon[] = [
  Binoculars,
  ListTree,
  ScanSearch,
  KeyRound,
  ChevronsUp,
  Waypoints,
  FileText,
];

export function Methodology() {
  const [active, setActive] = useState(0);
  const last = methodology.length - 1;
  const stage = methodology[active] ?? methodology[0];
  const StageIcon = icons[active] ?? Binoculars;
  const number = String(active + 1).padStart(2, "0");

  return (
    <section data-nav="expertise" aria-labelledby="methodology-title" className="px-2 md:px-4">
      <div className="overflow-hidden rounded-[2rem] bg-ink py-20 text-ink-foreground md:rounded-[2.75rem] md:py-32">
        <div className="shell">
          <Reveal>
            <Eyebrow className="text-ink-muted">Methodology</Eyebrow>
            <h2 id="methodology-title" className="title-section mt-6 max-w-4xl">
              Seven stages of <span className="serif-accent text-accent-soft">authorized</span>{" "}
              offensive security testing.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12">
            <ol className="relative lg:col-span-6">
              {/* Connecting line with a fill that follows the selected stage */}
              <span
                aria-hidden="true"
                className="absolute bottom-9 left-[1.375rem] top-9 w-px bg-ink-foreground/15"
              >
                <motion.span
                  className="absolute inset-0 origin-top bg-accent-soft"
                  initial={false}
                  animate={{ scaleY: active / last }}
                  transition={{ duration: 0.7, ease: EASE }}
                />
              </span>

              {methodology.map((item, index) => {
                const Icon = icons[index] ?? Binoculars;
                const selected = index === active;
                const done = index < active;
                return (
                  <li key={item.title}>
                    <button
                      type="button"
                      onClick={() => setActive(index)}
                      onMouseEnter={() => setActive(index)}
                      aria-expanded={selected}
                      aria-controls="methodology-detail"
                      className="group relative grid w-full grid-cols-[2.75rem_1fr] items-start gap-5 py-3.5 text-left"
                    >
                      <span
                        className={cn(
                          "relative z-10 grid size-11 place-items-center rounded-full border transition-[background-color,border-color,color,transform] duration-500",
                          selected
                            ? "scale-110 border-ink-foreground bg-ink-foreground text-ink"
                            : done
                              ? "border-accent-soft bg-ink text-accent-soft"
                              : "border-ink-foreground/20 bg-ink text-ink-muted group-hover:border-ink-foreground/60",
                        )}
                      >
                        <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <span className="block border-b border-ink-foreground/10 pb-4 pt-1.5">
                        <span className="flex items-baseline gap-4">
                          <span
                            className={cn(
                              "eyebrow transition-colors duration-500",
                              selected ? "text-accent-soft" : "text-ink-muted",
                            )}
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={cn(
                              "text-xl font-medium tracking-[-0.025em] transition-[color,transform] duration-500 md:text-[1.75rem]",
                              selected
                                ? "translate-x-1 text-ink-foreground"
                                : "text-ink-foreground/45 group-hover:text-ink-foreground/80",
                            )}
                          >
                            {item.title}
                          </span>
                        </span>
                        {/* On small screens the explanation opens in place */}
                        <AnimatePresence initial={false}>
                          {selected ? (
                            <motion.span
                              className="block overflow-hidden lg:hidden"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.45, ease: EASE }}
                            >
                              <span className="block max-w-md pt-3 text-[0.9688rem] leading-relaxed text-ink-muted">
                                {item.description}
                              </span>
                            </motion.span>
                          ) : null}
                        </AnimatePresence>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="hidden lg:col-span-5 lg:col-start-8 lg:block">
              <div
                id="methodology-detail"
                aria-live="polite"
                className="sticky top-28 overflow-hidden rounded-[2rem] border border-ink-foreground/10 bg-ink-raised p-10"
              >
                <div className="flex items-start justify-between">
                  <div className="relative grid size-28 place-items-center">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 100 100"
                      className="absolute inset-0 animate-spin-slow text-ink-foreground/30"
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r="48"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="0.75"
                        strokeDasharray="1.5 5"
                      />
                    </svg>
                    <span className="grid size-[4.5rem] place-items-center rounded-full bg-ink text-accent-soft">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={active}
                          initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
                          animate={{ opacity: 1, scale: 1, rotate: 0 }}
                          exit={{ opacity: 0, scale: 0.6 }}
                          transition={{ duration: 0.3, ease: EASE }}
                        >
                          <StageIcon size={28} strokeWidth={1.25} aria-hidden="true" />
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-display text-[7.5rem] leading-[0.8] text-ink-foreground/10"
                  >
                    {number}
                  </span>
                </div>

                <div className="mt-12 min-h-[10.5rem]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease: EASE }}
                    >
                      <p className="eyebrow text-accent-soft">
                        Stage {number} of {String(methodology.length).padStart(2, "0")}
                      </p>
                      <h3 className="mt-3 text-[2.25rem] font-medium leading-tight tracking-[-0.03em]">
                        {stage.title}
                      </h3>
                      <p className="mt-4 max-w-sm text-[1.0625rem] leading-relaxed text-ink-muted">
                        {stage.description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-ink-foreground/10 pt-6">
                  <p className="flex items-center gap-2.5 text-[0.8125rem] text-ink-muted">
                    <ShieldCheck size={15} strokeWidth={1.5} aria-hidden="true" />
                    Within an authorized scope only
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      aria-label="Previous stage"
                      disabled={active === 0}
                      onClick={() => setActive((value) => Math.max(0, value - 1))}
                      className="grid size-10 place-items-center rounded-full border border-ink-foreground/20 transition-colors hover:bg-ink-foreground hover:text-ink disabled:pointer-events-none disabled:opacity-30"
                    >
                      <ArrowLeft size={16} strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      aria-label="Next stage"
                      disabled={active === last}
                      onClick={() => setActive((value) => Math.min(last, value + 1))}
                      className="grid size-10 place-items-center rounded-full border border-ink-foreground/20 transition-colors hover:bg-ink-foreground hover:text-ink disabled:pointer-events-none disabled:opacity-30"
                    >
                      <ArrowRight size={16} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
