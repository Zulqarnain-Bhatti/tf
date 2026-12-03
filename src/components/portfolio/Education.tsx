import { education } from "@/content/portfolio";
import { Eyebrow, LineMask, Reveal } from "./motion";

export function Education() {
  return (
    <section id="education" data-nav="education" className="py-24 md:py-40">
      <div className="shell">
        <Reveal>
          <Eyebrow index="05">Education</Eyebrow>
          <h2 className="sr-only">Education</h2>
        </Reveal>
        <h3 className="mt-10 text-[clamp(2.5rem,8.4vw,8.5rem)] font-medium leading-[0.95] tracking-[-0.05em]">
          <LineMask>{education.degreeLines[0]}</LineMask>
          <LineMask delay={0.1} className="serif-accent tracking-[-0.03em] text-primary">
            {education.degreeLines[1]}
          </LineMask>
        </h3>
        <Reveal delay={0.15}>
          <dl className="mt-12 grid gap-y-6 border-t border-foreground/20 pt-6 sm:grid-cols-2 md:mt-20">
            <div>
              <dt className="eyebrow text-muted-foreground">Institution</dt>
              <dd className="mt-2 text-2xl font-medium tracking-tight md:text-[2rem]">
                {education.institution}
              </dd>
            </div>
            <div className="sm:text-right">
              <dt className="eyebrow text-muted-foreground">Completed</dt>
              <dd className="mt-2 text-2xl font-medium tracking-tight md:text-[2rem]">
                {education.completed}
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
