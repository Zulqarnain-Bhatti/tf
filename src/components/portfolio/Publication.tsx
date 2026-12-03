import { publication } from "@/content/portfolio";
import { LogoMark } from "./LogoMark";
import { Eyebrow, Reveal, Tilt } from "./motion";

function BookCover() {
  return (
    <div className="mx-auto w-[15.5rem] sm:w-[19rem]" data-cursor>
      <Tilt className="relative aspect-[2/3] rounded-l-[0.375rem] rounded-r-[1rem] bg-primary text-primary-foreground shadow-book">
        {/* Spine and page edge */}
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-5 rounded-l-[0.375rem] border-r border-primary-foreground/10 bg-foreground/20"
        />
        <span
          aria-hidden="true"
          className="absolute inset-y-2 -right-1.5 w-1.5 rounded-r-sm bg-card"
        />
        <div className="absolute inset-0 flex flex-col justify-between py-8 pl-11 pr-7 sm:py-10 sm:pl-12 sm:pr-8">
          <div className="flex items-center justify-between gap-3">
            <span className="eyebrow text-primary-foreground/70">
              {publication.edition} · {publication.year}
            </span>
            <LogoMark className="h-4 text-accent-soft" />
          </div>
          <div>
            <span aria-hidden="true" className="mb-5 block h-px w-10 bg-accent-soft" />
            <p className="font-display text-[2.5rem] leading-[0.95] sm:text-[3.125rem]">
              {publication.title}
            </p>
            <p className="mt-4 text-[0.9375rem] font-medium leading-snug tracking-tight text-primary-foreground/85 sm:text-[1.0625rem]">
              {publication.subtitle}
            </p>
          </div>
          <p className="eyebrow leading-relaxed text-primary-foreground/70">{publication.author}</p>
        </div>
      </Tilt>
    </div>
  );
}

export function Publication() {
  const facts = [
    { value: publication.year, label: publication.edition },
    { value: publication.chapters, label: "Chapters" },
    { value: publication.pages, label: "Pages" },
  ];
  return (
    <section data-nav="education" aria-labelledby="publication-title" className="px-2 md:px-4">
      <div className="overflow-hidden rounded-[2rem] bg-secondary py-20 md:rounded-[2.75rem] md:py-32">
        <div className="shell grid items-center gap-x-10 gap-y-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <BookCover />
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <Eyebrow>Publication</Eyebrow>
              <h2
                id="publication-title"
                className="mt-6 text-[clamp(2.25rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.038em]"
              >
                {publication.title}:{" "}
                <span className="serif-accent text-primary">{publication.subtitle}</span>
              </h2>
              <p className="mt-6 text-[1.0625rem] text-muted-foreground">
                A book by <span className="font-medium text-foreground">{publication.author}</span>
              </p>
            </Reveal>

            <dl className="mt-12 grid grid-cols-3 border-t border-foreground/20">
              {facts.map((fact, index) => (
                <Reveal key={fact.label} delay={index * 0.08} y={20}>
                  <div className="border-foreground/15 pr-3 pt-6 [&:not(:first-child)]:pl-0">
                    <dd className="font-display text-[clamp(2.75rem,6vw,5rem)] leading-none">
                      {fact.value}
                    </dd>
                    <dt className="eyebrow mt-3 text-muted-foreground">{fact.label}</dt>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
