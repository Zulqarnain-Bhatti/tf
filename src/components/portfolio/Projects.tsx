import { motion } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  Ban,
  Check,
  Globe,
  Landmark,
  ShieldCheck,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { projects, type ProjectLink } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { EASE, Eyebrow, Reveal, VIEWPORT } from "./motion";

type Tone = "onPrimary" | "onLight";

function ProjectLinks({ links, tone }: { links: ProjectLink[]; tone: Tone }) {
  if (links.length === 0) return null;
  return (
    <ul className="mt-8 flex flex-wrap gap-3">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className={cn(
              "inline-flex h-11 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors",
              tone === "onPrimary"
                ? "border-primary-foreground/30 hover:bg-primary-foreground hover:text-primary"
                : "border-foreground/25 hover:bg-foreground hover:text-background",
            )}
          >
            {link.label} <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function ProjectIntro({
  number,
  category,
  title,
  description,
  links,
  tone,
  children,
}: {
  number: string;
  category: string;
  title: string;
  description: string;
  links: ProjectLink[];
  tone: Tone;
  children?: ReactNode;
}) {
  const muted = tone === "onPrimary" ? "text-primary-foreground/70" : "text-muted-foreground";
  return (
    <div className="flex h-full flex-col">
      <p className={cn("eyebrow flex flex-wrap items-center gap-x-3 gap-y-1", muted)}>
        <span className="w-full sm:w-auto">Project {number}</span>
        <span aria-hidden="true" className="hidden h-px w-6 bg-current opacity-50 sm:block" />
        <span>{category}</span>
      </p>
      <h3 className="mt-8 text-[clamp(2.75rem,6.4vw,5.75rem)] font-medium leading-[0.95] tracking-[-0.045em]">
        {title}
      </h3>
      <p className={cn("mt-6 max-w-md text-[1.0625rem] leading-relaxed", muted)}>{description}</p>
      {children}
      <ProjectLinks links={links} tone={tone} />
    </div>
  );
}

/* ───────────── 01 · Aegis WAF ───────────── */

type Traffic = "malicious" | "legitimate";

function FlowNode({
  icon: Icon,
  label,
  note,
  highlight = false,
}: {
  icon: LucideIcon;
  label: string;
  note: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex shrink-0 flex-col items-center justify-center gap-2.5 rounded-[1.5rem] border px-4 py-5 text-center md:gap-3 md:py-6 transition-colors duration-500 md:w-36 xl:w-40",
        highlight
          ? "border-primary-foreground bg-primary-foreground text-primary"
          : "border-primary-foreground/20 bg-primary-raised/60",
      )}
    >
      <Icon size={26} strokeWidth={1.25} aria-hidden="true" />
      <span className="text-[0.9375rem] font-medium leading-tight tracking-tight">{label}</span>
      <span
        className={cn("eyebrow", highlight ? "text-primary/70" : "text-primary-foreground/60")}
      >
        {note}
      </span>
    </div>
  );
}

function Connector({ flowing, tint }: { flowing: boolean; tint: "accent" | "light" }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative mx-auto h-12 w-px md:mx-0 md:h-px md:w-auto md:min-w-8 md:flex-1 md:self-center",
        flowing ? "bg-primary-foreground/30" : "bg-primary-foreground/10",
      )}
    >
      {flowing ? (
        [0, 0.63, 1.26].map((delay) => (
          <span
            key={delay}
            style={{ animationDelay: `${delay}s` }}
            className={cn(
              "absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 animate-flow-y rounded-full opacity-0 md:left-0 md:top-1/2 md:animate-flow-x",
              tint === "accent" ? "bg-accent-soft" : "bg-primary-foreground",
            )}
          />
        ))
      ) : (
        <span className="absolute left-1/2 top-1/2 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent-soft text-primary">
          <Ban size={14} strokeWidth={2} />
        </span>
      )}
    </div>
  );
}

function AegisDiagram() {
  const [traffic, setTraffic] = useState<Traffic>("malicious");
  const malicious = traffic === "malicious";
  return (
    <div className="rounded-[1.75rem] border border-primary-foreground/15 bg-primary-raised/40 p-5 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="eyebrow text-primary-foreground/60">Concept — request flow</p>
        <div
          role="group"
          aria-label="Choose the type of traffic to illustrate"
          className="flex rounded-full border border-primary-foreground/20 p-1"
        >
          {(
            [
              ["malicious", "Malicious traffic"],
              ["legitimate", "Legitimate traffic"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={traffic === value}
              onClick={() => setTraffic(value)}
              className={cn(
                "relative isolate rounded-full px-4 py-2 text-[0.8125rem] font-medium transition-colors duration-300",
                traffic === value ? "text-primary" : "text-primary-foreground/70",
              )}
            >
              {traffic === value ? (
                <motion.span
                  layoutId="aegis-traffic"
                  className="absolute inset-0 -z-10 rounded-full bg-primary-foreground"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              ) : null}
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col items-stretch md:flex-row">
        <FlowNode icon={UserRound} label="Attacker" note="Source" />
        <Connector flowing tint={malicious ? "accent" : "light"} />
        <FlowNode icon={ShieldCheck} label="Aegis WAF" note="Firewall" highlight />
        <Connector flowing={!malicious} tint="light" />
        <FlowNode icon={Globe} label="Protected Web Application" note="Target" />
      </div>

      <p
        aria-live="polite"
        className="mt-8 flex items-start gap-3 border-t border-primary-foreground/15 pt-5 text-[0.9375rem] leading-relaxed text-primary-foreground/80"
      >
        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary-foreground text-primary">
          {malicious ? <Ban size={12} strokeWidth={2.2} /> : <Check size={12} strokeWidth={2.2} />}
        </span>
        {malicious
          ? "Malicious web traffic meets Aegis WAF before it can reach the web application."
          : "Legitimate traffic passes through Aegis WAF to the protected web application."}
      </p>
    </div>
  );
}

/* ───────────── 02 · NexBank ───────────── */

function NexBankVisual() {
  return (
    <div className="group/nex relative mx-auto w-full max-w-xl py-6" data-cursor>
      {/* Aegis WAF drawn as a protective frame around the demo application */}
      <div className="relative rounded-[2rem] border border-dashed border-primary/45 p-4 transition-[padding,border-color] duration-700 ease-out group-hover/nex:border-primary group-hover/nex:p-7 sm:p-6 sm:group-hover/nex:p-9">
        <span className="absolute -top-3.5 left-6 inline-flex items-center gap-2 rounded-full bg-primary px-3.5 py-1.5 text-primary-foreground">
          <ShieldCheck size={13} strokeWidth={1.7} aria-hidden="true" />
          <span className="eyebrow">Aegis WAF — defensive layer</span>
        </span>

        <div className="overflow-hidden rounded-[1.25rem] bg-card shadow-soft">
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="size-2 rounded-full bg-foreground/15" />
              <span className="size-2 rounded-full bg-foreground/15" />
              <span className="size-2 rounded-full bg-foreground/15" />
            </span>
            <span className="eyebrow ml-2 text-muted-foreground">Demo environment</span>
          </div>
          <div className="p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Landmark size={18} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <p className="text-lg font-medium leading-none tracking-tight">NexBank</p>
                <p className="mt-1.5 text-[0.8125rem] text-muted-foreground">
                  Demo banking web application
                </p>
              </div>
            </div>
            {/* Abstract interface blocks: illustrative only, no real data */}
            <div aria-hidden="true" className="mt-6 grid grid-cols-3 gap-3">
              <span className="col-span-2 h-20 rounded-xl bg-secondary" />
              <span className="h-20 rounded-xl bg-muted" />
              <span className="h-3 rounded-full bg-muted" />
              <span className="col-span-2 h-3 rounded-full bg-muted" />
              <span className="col-span-2 h-3 rounded-full bg-muted" />
              <span className="h-3 rounded-full bg-muted" />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3 pl-2 text-accent-strong">
        <ArrowUp size={15} strokeWidth={1.7} aria-hidden="true" />
        <span className="eyebrow">Security testing &amp; attack simulation</span>
      </div>
    </div>
  );
}

/* ───────────── 03 · CTF Security Labs ───────────── */

function CtfTopics() {
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <motion.ul
      className="flex flex-wrap gap-2.5 md:gap-3"
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{ show: { transition: { staggerChildren: 0.06 } } }}
      onMouseLeave={() => setHovered(null)}
    >
      {projects.ctf.topics.map((topic, index) => (
        <motion.li
          key={topic}
          variants={{
            hidden: { opacity: 0, y: 24, scale: 0.94 },
            show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE } },
          }}
        >
          <span
            data-cursor
            onMouseEnter={() => setHovered(index)}
            className={cn(
              "flex items-center gap-3 rounded-full border px-5 py-3 text-lg font-medium tracking-tight transition-[background-color,color,border-color,opacity] duration-300 md:px-6 md:py-3.5 md:text-[1.375rem]",
              hovered === index
                ? "border-foreground bg-foreground text-background"
                : "border-foreground/15",
              hovered !== null && hovered !== index && "opacity-35",
            )}
          >
            <span
              className={cn(
                "eyebrow",
                hovered === index ? "text-background/60" : "text-accent-strong",
              )}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            {topic}
          </span>
        </motion.li>
      ))}
    </motion.ul>
  );
}

const panel = "overflow-hidden rounded-[2rem] px-6 py-10 sm:p-10 md:rounded-[2.75rem] md:p-12 xl:p-16";

export function Projects() {
  const { aegis, nexbank, ctf } = projects;
  return (
    <section id="projects" data-nav="projects" className="py-24 md:py-36">
      <div className="shell">
        <Reveal>
          <Eyebrow index="03">Featured projects</Eyebrow>
          <h2 className="title-section mt-6 max-w-4xl">
            Security work, <span className="serif-accent text-primary">shown in detail.</span>
          </h2>
        </Reveal>
      </div>

      <div className="mt-16 space-y-4 px-2 md:mt-24 md:space-y-6 md:px-4">
        <Reveal>
          <article id="project-aegis" className={cn(panel, "bg-primary text-primary-foreground")}>
            <div className="mx-auto grid max-w-[82rem] items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <ProjectIntro {...aegis} tone="onPrimary" />
              </div>
              <div className="lg:col-span-7">
                <AegisDiagram />
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal>
          <article id="project-nexbank" className={cn(panel, "bg-secondary")}>
            <div className="mx-auto grid max-w-[82rem] items-center gap-12 lg:grid-cols-12">
              <div className="lg:order-2 lg:col-span-5 lg:col-start-8">
                <ProjectIntro {...nexbank} tone="onLight">
                  <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/10 sm:grid-cols-2">
                    <div className="bg-secondary p-5">
                      <dt className="eyebrow text-muted-foreground">Demo target</dt>
                      <dd className="mt-2 text-lg font-medium tracking-tight">NexBank</dd>
                    </div>
                    <div className="bg-secondary p-5">
                      <dt className="eyebrow text-muted-foreground">Defensive layer</dt>
                      <dd className="mt-2 text-lg font-medium tracking-tight">
                        <a
                          href="#project-aegis"
                          className="inline-flex items-center gap-1.5 underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground"
                        >
                          Aegis WAF <ArrowUp size={15} strokeWidth={1.7} aria-hidden="true" />
                        </a>
                      </dd>
                    </div>
                  </dl>
                </ProjectIntro>
              </div>
              <div className="lg:order-1 lg:col-span-6 lg:col-start-1 lg:row-start-1">
                <NexBankVisual />
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal>
          <article id="project-ctf" className={cn(panel, "border border-border bg-card")}>
            <div className="mx-auto grid max-w-[82rem] items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <ProjectIntro {...ctf} tone="onLight" />
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="eyebrow mb-6 text-muted-foreground">Challenge focus areas</p>
                <CtfTopics />
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
