import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useRef } from "react";
import portrait from "@/assets/portrait.webp.asset.json";
import { Button } from "@/components/ui/button";
import { person, status } from "@/content/portfolio";
import { EASE, EASE_IN_OUT, INTRO_DELAY, LineMask, Magnetic } from "./motion";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EASE, delay: INTRO_DELAY + delay },
});

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const frameY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const discY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section
      id="home"
      data-nav="home"
      ref={ref}
      className="relative isolate flex min-h-svh flex-col overflow-hidden pt-24 lg:pt-28"
    >
      {/* Soft powder-blue disc and hairline rings behind the portrait */}
      <motion.div
        aria-hidden="true"
        style={{ y: discY }}
        className="pointer-events-none absolute -right-[28vw] top-[8%] -z-10 aspect-square w-[92vw] rounded-full bg-secondary lg:-right-[12vw] lg:top-[-6%] lg:w-[58vw]"
      >
        <span className="absolute inset-[9%] rounded-full border border-foreground/[0.07]" />
        <span className="absolute inset-[22%] rounded-full border border-foreground/[0.07]" />
      </motion.div>

      <div className="shell grid flex-1 content-center gap-x-10 gap-y-9 pb-10 lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:gap-y-8">
        <motion.div style={{ y: textY }} className="lg:col-span-7 lg:row-start-1 lg:self-end">
          <motion.div
            {...fade(0)}
            className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-foreground/12 bg-card/70 py-1.5 pl-3 pr-4 text-[0.8125rem] backdrop-blur-sm"
          >
            <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />
            <span className="font-medium">{status.label}</span>
            <span className="hidden truncate text-muted-foreground sm:inline">
              — {status.detail}
            </span>
          </motion.div>

          <motion.p {...fade(0.08)} className="eyebrow mt-7 text-muted-foreground lg:mt-9">
            {person.positioning.join(" / ")}
          </motion.p>

          <h1 className="mt-4 text-[13.2vw] font-medium uppercase leading-[0.9] tracking-[-0.045em] sm:text-[11vw] lg:text-[clamp(4.25rem,7.1vw,6.5rem)]">
            {person.nameLines.map((line, index) => (
              <LineMask key={line} immediate delay={INTRO_DELAY - 0.15 + index * 0.09}>
                {line}
              </LineMask>
            ))}
          </h1>
        </motion.div>

        {/* Portrait */}
        <motion.div
          style={{ y: frameY }}
          className="relative mx-auto w-full max-w-[24rem] sm:max-w-[26rem] lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:max-w-none lg:self-center lg:justify-self-end"
        >
          <motion.div
            className="relative aspect-[1/1] overflow-hidden rounded-[2rem] bg-ink shadow-lift sm:aspect-[4/5] lg:h-[min(74svh,46rem)] lg:w-auto"
            initial={{ clipPath: "inset(100% 0% 0% 0% round 2rem)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 2rem)" }}
            transition={{ duration: 1.3, ease: EASE_IN_OUT, delay: INTRO_DELAY - 0.25 }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.25 }}
              animate={{ scale: 1.08 }}
              transition={{ duration: 1.8, ease: EASE, delay: INTRO_DELAY - 0.25 }}
            >
              <motion.img
                src={portrait.url}
                alt="Portrait of Muhammad Zulqarnain Bhatti"
                width={1254}
                height={1254}
                fetchPriority="high"
                decoding="async"
                style={{ y: imageY }}
                className="size-full object-cover object-[50%_12%]"
              />
            </motion.div>
            <motion.div
              {...fade(0.75)}
              className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-full bg-ink/55 px-4 py-2.5 text-ink-foreground backdrop-blur-md"
            >
              <span className="eyebrow truncate">{person.role}</span>
              <span className="eyebrow truncate text-ink-muted">Z3X Academy</span>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: textY }} className="lg:col-span-7 lg:row-start-2 lg:self-start">
          <motion.p
            {...fade(0.3)}
            className="max-w-[34rem] font-display text-[1.75rem] leading-[1.12] tracking-[-0.01em] sm:text-[2.125rem]"
          >
            {person.headline[0]} {person.headline[1]}{" "}
            <em className="text-accent-strong">{person.headline[2]}</em>
          </motion.p>
          <motion.p
            {...fade(0.4)}
            className="mt-5 max-w-[33rem] text-[0.9688rem] leading-relaxed text-muted-foreground"
          >
            {person.description}
          </motion.p>
          <motion.div {...fade(0.5)} className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Button asChild variant="ink" size="pill">
                <a href="#projects">
                  View Projects <ArrowRight />
                </a>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild variant="line" size="pill">
                <a href="#contact">Contact Me</a>
              </Button>
            </Magnetic>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        {...fade(0.9)}
        className="shell flex items-center justify-between gap-6 border-t border-border py-5"
      >
        <a href="#about" className="group flex items-center gap-3 text-muted-foreground">
          <span aria-hidden="true" className="relative block h-8 w-px overflow-hidden bg-foreground/15">
            <span className="absolute inset-0 animate-scroll-line bg-foreground" />
          </span>
          <span className="eyebrow transition-colors group-hover:text-foreground">Scroll</span>
          <ArrowDown size={13} strokeWidth={1.6} aria-hidden="true" />
        </a>
        <p className="eyebrow hidden text-right text-muted-foreground sm:block">
          Authorized security testing &amp; research
        </p>
      </motion.div>
    </section>
  );
}
