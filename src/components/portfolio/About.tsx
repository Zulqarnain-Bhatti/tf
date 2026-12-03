import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import portrait from "@/assets/about-portrait.webp.asset.json";
import { about } from "@/content/portfolio";
import { Eyebrow, Reveal } from "./motion";

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** Paragraph whose words darken one by one as it scrolls through the viewport. */
function ScrollStatement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.88", "end 0.5"] });
  const words = text.split(" ");
  return (
    <p
      ref={ref}
      className="text-[clamp(1.5rem,3.1vw,2.875rem)] font-medium leading-[1.18] tracking-[-0.028em]"
    >
      {words.map((word, index) => (
        <Word
          key={`${word}-${index}`}
          progress={scrollYProgress}
          range={[index / words.length, (index + 1) / words.length]}
        >
          {word}
        </Word>
      ))}
    </p>
  );
}

export function About() {
  const frame = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <section id="about" data-nav="about" className="bg-card py-24 md:py-36">
      <div className="shell grid gap-x-10 gap-y-14 lg:grid-cols-12">
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <Reveal>
            <div
              ref={frame}
              className="relative mx-auto aspect-[3/4] w-full max-w-[22rem] overflow-hidden rounded-t-full rounded-b-[1.75rem] bg-ink lg:mx-0"
            >
              <motion.img
                src={portrait.url}
                alt="Muhammad Zulqarnain Bhatti in a dark suit, speaking at a podium microphone"
                width={1448}
                height={1086}
                loading="lazy"
                decoding="async"
                style={{ y: imageY }}
                className="size-full scale-[1.16] object-cover object-[53%_50%]"
              />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <Reveal>
            <Eyebrow index="01">About</Eyebrow>
            <h2 className="sr-only">About me</h2>
          </Reveal>
          <div className="mt-8">
            <ScrollStatement text={about.statement} />
          </div>

          <dl className="mt-14 border-t border-border md:mt-20">
            {about.overview.map((row, index) => (
              <Reveal key={row.label} delay={index * 0.06} y={20}>
                <div className="grid gap-x-8 gap-y-2 border-b border-border py-6 sm:grid-cols-[9rem_1fr]">
                  <dt className="eyebrow pt-1 text-muted-foreground">{row.label}</dt>
                  <dd>
                    <ul className="space-y-1.5">
                      {row.values.map((value) => (
                        <li key={value} className="text-lg font-medium tracking-tight md:text-xl">
                          {value}
                        </li>
                      ))}
                    </ul>
                    {row.note ? (
                      <p className="mt-1.5 text-[0.9375rem] text-muted-foreground">{row.note}</p>
                    ) : null}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
