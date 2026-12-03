import { ArrowUpRight } from "lucide-react";
import { certifications } from "@/content/portfolio";
import { Eyebrow, Reveal } from "./motion";

export function Certifications() {
  return (
    <section id="certifications" data-nav="certifications" className="py-24 md:py-36">
      <div className="shell">
        <Reveal>
          <Eyebrow index="06">Certifications</Eyebrow>
          <h2 className="title-section mt-6 max-w-4xl">
            Verified <span className="serif-accent text-primary">learning.</span>
          </h2>
        </Reveal>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-border bg-border sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {certifications.map((certification, index) => (
            <li key={certification.title} className="bg-background">
              <Reveal delay={(index % 4) * 0.06} y={18} className="h-full">
                <div
                  data-cursor
                  className="group flex h-full flex-col p-6 sm:min-h-60 transition-colors duration-500 hover:bg-card md:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="eyebrow text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className="size-2 rounded-full border border-foreground/30 transition-colors duration-500 group-hover:border-accent group-hover:bg-accent"
                    />
                  </div>
                  <div className="mt-7 flex flex-1 flex-col sm:mt-12">
                    <h3 className="text-balance text-xl font-medium leading-[1.15] tracking-[-0.025em]">
                      {certification.title}
                    </h3>
                    <p className="mt-2.5 font-display text-lg italic text-primary">
                      {certification.issuer}
                    </p>
                    {certification.credentialId || certification.url ? (
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-6">
                        {certification.credentialId ? (
                          <p className="eyebrow normal-case tracking-[0.06em] text-muted-foreground">
                            ID {certification.credentialId}
                          </p>
                        ) : null}
                        {certification.url ? (
                          <a
                            href={certification.url}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Verify the ${certification.title} certificate from ${certification.issuer}`}
                            className="inline-flex items-center gap-1.5 text-[0.875rem] font-medium underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground"
                          >
                            Verify certificate
                            <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
