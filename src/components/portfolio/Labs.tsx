import { labs } from "@/content/portfolio";
import { Eyebrow, Reveal } from "./motion";

export function Labs() {
  return (
    <section data-nav="projects" aria-labelledby="labs-title" className="pb-24 md:pb-36">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-9">
            <Eyebrow>Labs &amp; platforms</Eyebrow>
            <h2 id="labs-title" className="title-section mt-6">
              Where the <span className="serif-accent text-primary">hands&#8209;on</span> work happens.
            </h2>
          </Reveal>
        </div>

        <ul className="mt-14 grid border-t border-border sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {labs.map((lab, index) => (
            <li key={lab} className="border-b border-border sm:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0">
              <Reveal delay={(index % 3) * 0.07} y={20}>
                <div
                  data-cursor
                  className="group relative flex items-baseline gap-5 overflow-hidden px-1 py-6 sm:min-h-40 sm:flex-col sm:items-stretch sm:justify-between sm:gap-10 sm:px-7 sm:py-7 md:min-h-48"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-0 translate-y-[102%] bg-primary transition-transform duration-500 ease-out group-hover:translate-y-0"
                  />
                  <span className="eyebrow relative shrink-0 text-muted-foreground transition-colors duration-300 group-hover:text-primary-foreground/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="relative min-w-0 text-balance text-[1.5rem] font-medium leading-[1.05] sm:text-[1.625rem] tracking-[-0.03em] transition-colors duration-300 group-hover:text-primary-foreground md:text-[2rem]">
                    {lab}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
