import { academy } from "@/content/portfolio";
import { Eyebrow, LineMask, Reveal } from "./motion";

export function Academy() {
  return (
    <section data-nav="education" aria-labelledby="academy-title" className="px-2 py-4 md:px-4 md:py-6">
      <div className="overflow-hidden rounded-[2rem] bg-primary py-20 text-primary-foreground md:rounded-[2.75rem] md:py-28">
        <div className="shell grid items-end gap-x-10 gap-y-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <Eyebrow className="text-primary-foreground/70">Organization</Eyebrow>
            <h2
              id="academy-title"
              className="mt-6 text-[clamp(2rem,4.2vw,3.75rem)] font-medium leading-[1.04] tracking-[-0.035em]"
            >
              {academy.name}
            </h2>
            <p className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-primary-foreground/25 px-4 py-1.5 text-[0.875rem]">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-soft" />
              {academy.role}
            </p>
            <p className="mt-8 max-w-md text-[1.0625rem] leading-relaxed text-primary-foreground/75">
              {academy.description}
            </p>
          </Reveal>

          <p
            aria-label={academy.tagline.join(" ")}
            className="text-[clamp(3.25rem,9vw,8rem)] font-medium leading-[0.92] tracking-[-0.05em] lg:col-span-6 lg:text-right"
          >
            {academy.tagline.map((word, index) => (
              <LineMask
                key={word}
                delay={index * 0.1}
                className={index === academy.tagline.length - 1 ? "serif-accent tracking-[-0.03em] text-accent-soft" : ""}
              >
                {word}
              </LineMask>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
