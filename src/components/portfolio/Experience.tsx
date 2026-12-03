import { motion, useScroll } from "motion/react";
import { CalendarDays, MapPin } from "lucide-react";
import { useRef } from "react";
import { experience } from "@/content/portfolio";
import { Eyebrow, Reveal } from "./motion";

export function Experience() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.75", "end 0.6"] });

  return (
    <section id="experience" data-nav="experience" className="bg-card py-24 md:py-36">
      <div className="shell grid gap-x-10 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-28">
            <Eyebrow index="04">Experience</Eyebrow>
            <h2 className="title-section mt-6">
              Experience &amp; <span className="serif-accent text-primary">selections.</span>
            </h2>
          </Reveal>
        </div>

        <ol ref={list} className="relative lg:col-span-7 lg:col-start-6">
          <span aria-hidden="true" className="absolute bottom-0 left-[0.3125rem] top-2 w-px bg-border">
            <motion.span
              className="absolute inset-0 origin-top bg-primary"
              style={{ scaleY: scrollYProgress }}
            />
          </span>

          {experience.map((item, index) => (
            <li key={item.title} className="relative pb-16 pl-10 last:pb-0 md:pl-16">
              <span
                aria-hidden="true"
                className="absolute left-0 top-2 size-[0.6875rem] rounded-full border-2 border-primary bg-card"
              />
              <Reveal>
                <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
                  <span className="text-accent-strong">{String(index + 1).padStart(2, "0")}</span>
                  <span>{item.kind}</span>
                </p>
                <h3 className="mt-4 text-[clamp(1.75rem,3.4vw,3rem)] font-medium leading-[1.05] tracking-[-0.035em]">
                  {item.title}
                </h3>
                <p className="mt-3 font-display text-2xl italic text-primary">{item.role}</p>
                <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground">
                  {item.description}
                </p>

                {item.date || item.location ? (
                  <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[0.9375rem]">
                    {item.date ? (
                      <li className="flex items-center gap-2.5">
                        <CalendarDays size={15} strokeWidth={1.5} aria-hidden="true" />
                        {item.date}
                      </li>
                    ) : null}
                    {item.location ? (
                      <li className="flex items-center gap-2.5">
                        <MapPin size={15} strokeWidth={1.5} aria-hidden="true" />
                        {item.location}
                      </li>
                    ) : null}
                  </ul>
                ) : null}

                {item.associated ? (
                  <div className="mt-7 border-t border-border pt-5">
                    <p className="eyebrow text-muted-foreground">Event-associated organizations</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {item.associated.map((organization) => (
                        <li
                          key={organization}
                          className="rounded-full border border-foreground/15 px-4 py-1.5 text-[0.875rem]"
                        >
                          {organization}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
