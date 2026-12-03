import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { contact, person } from "@/content/portfolio";
import { LogoMark } from "./LogoMark";
import { Eyebrow, LineMask, Magnetic, Reveal } from "./motion";

const channels = [
  { label: "LinkedIn", handle: "muhammadzulqarnainbhatti", href: person.linkedIn, Icon: Linkedin },
  { label: "GitHub", handle: "Zulqarnain-Bhatti", href: person.github, Icon: Github },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard can be blocked; the email link beside this button still works.
      setCopied(false);
    }
  };

  return (
    <div className="rounded-t-[2rem] bg-ink text-ink-foreground md:rounded-t-[2.75rem]">
      <section id="contact" data-nav="contact" className="pb-20 pt-24 md:pb-28 md:pt-36">
        <div className="shell">
          <Reveal>
            <Eyebrow index="07" className="text-ink-muted">
              Contact
            </Eyebrow>
          </Reveal>
          <h2 className="mt-8 text-[clamp(3rem,10.5vw,10rem)] font-medium leading-[0.98] tracking-[-0.05em]">
            {contact.headlineLines.map((line, index) => (
              <LineMask
                key={line}
                delay={index * 0.1}
                className={
                  index === contact.headlineLines.length - 1
                    ? "serif-accent tracking-[-0.03em] text-accent-soft"
                    : ""
                }
              >
                {line}
              </LineMask>
            ))}
          </h2>

          <div className="mt-14 grid gap-x-10 gap-y-12 md:mt-20 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="max-w-md text-[1.125rem] leading-relaxed text-ink-muted">
                {contact.text}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Magnetic className="w-full sm:w-auto">
                  <Button
                    asChild
                    variant="ivory"
                    size="pill"
                    className="w-full max-w-full sm:w-auto"
                  >
                    <a href={`mailto:${person.email}`}>
                      <Mail aria-hidden="true" className="!translate-x-0" />
                      <span className="truncate">{person.email}</span>
                    </a>
                  </Button>
                </Magnetic>
                <Button
                  type="button"
                  variant="ivoryLine"
                  size="pill"
                  className="w-full sm:w-auto"
                  onClick={copyEmail}
                >
                  {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                  <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
                </Button>
              </div>
            </Reveal>

            <ul className="border-t border-ink-foreground/15 lg:col-span-6 lg:col-start-7">
              {channels.map(({ label, handle, href, Icon }, index) => (
                <li key={label}>
                  <Reveal delay={index * 0.08} y={18}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 border-b border-ink-foreground/15 py-7"
                    >
                      <span className="flex min-w-0 items-center gap-5">
                        <Icon
                          size={20}
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className="shrink-0 text-ink-muted"
                        />
                        <span className="min-w-0">
                          <span className="block text-[1.75rem] font-medium leading-none tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-2 md:text-[2.25rem]">
                            {label}
                          </span>
                          <span className="mt-2 block truncate text-[0.875rem] text-ink-muted">
                            {handle}
                          </span>
                        </span>
                      </span>
                      <span className="grid size-12 shrink-0 place-items-center rounded-full border border-ink-foreground/20 transition-colors duration-500 group-hover:bg-ink-foreground group-hover:text-ink">
                        <ArrowUpRight
                          size={18}
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className="transition-transform duration-500 group-hover:rotate-45"
                        />
                      </span>
                    </a>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer className="border-t border-ink-foreground/10">
        <div className="shell grid gap-8 py-10 md:grid-cols-[1fr_auto] md:items-end">
          <div className="flex items-start gap-4">
            <LogoMark className="mt-1 h-6 shrink-0 text-accent-soft" />
            <div>
              <p className="text-lg font-medium tracking-tight">{person.name}</p>
              <p className="mt-1 text-[0.875rem] text-ink-muted">
                {person.positioning.join(" | ")}
              </p>
            </div>
          </div>
          <div className="md:text-right">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] md:justify-end">
              <li>
                <a
                  href={person.linkedIn}
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={person.github}
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${person.email}`}
                  className="underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current"
                >
                  Email
                </a>
              </li>
            </ul>
            <p className="mt-4 text-[0.8125rem] text-ink-muted">© 2026 {person.name}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
