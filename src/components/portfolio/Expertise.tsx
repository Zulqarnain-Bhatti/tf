import { AnimatePresence, motion } from "motion/react";
import {
  Activity,
  ArrowLeftRight,
  Bug,
  Circle,
  Code2,
  Cpu,
  Crosshair,
  EyeOff,
  FolderSearch,
  Globe,
  ListTree,
  Network,
  Radar,
  ScanSearch,
  ShieldCheck,
  SquareTerminal,
  Swords,
  Target,
  Terminal,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { expertise } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { EASE, Eyebrow, Reveal } from "./motion";

const icons: Record<string, LucideIcon> = {
  "Red Teaming": Crosshair,
  VAPT: ShieldCheck,
  "Penetration Testing": Target,
  "Vulnerability Assessment": ScanSearch,
  Enumeration: ListTree,
  "Exploitation Fundamentals": Zap,
  "Web Application Security": Globe,
  Nmap: Radar,
  "Burp Suite": Bug,
  Gobuster: FolderSearch,
  Metasploit: Swords,
  Wireshark: Activity,
  Steghide: EyeOff,
  Ghidra: Cpu,
  "Kali Linux": Terminal,
  Python: Code2,
  Automation: Workflow,
  Linux: SquareTerminal,
  Networking: Network,
  HTTP: ArrowLeftRight,
};

function Item({ name }: { name: string }) {
  const Icon = icons[name] ?? Circle;
  return (
    <span className="group/item flex items-center gap-4 border-b border-border py-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-foreground/15 text-foreground transition-colors duration-300 group-hover/item:border-primary group-hover/item:bg-primary group-hover/item:text-primary-foreground">
        <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <span className="text-lg font-medium tracking-tight transition-transform duration-300 group-hover/item:translate-x-1.5">
        {name}
      </span>
    </span>
  );
}

export function Expertise() {
  const [active, setActive] = useState(0);
  const group = expertise[active] ?? expertise[0];

  return (
    <section id="expertise" data-nav="expertise" className="py-24 md:py-36">
      <div className="shell">
        <Reveal>
          <Eyebrow index="02">Expertise</Eyebrow>
          <h2 className="title-section mt-6 max-w-4xl">
            Capabilities shaped by <span className="serif-accent text-primary">practice.</span>
          </h2>
        </Reveal>

        {/* Desktop: pick a discipline on the left, its contents open on the right */}
        <div className="mt-20 hidden gap-10 lg:grid lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Expertise categories"
            aria-orientation="vertical"
            className="col-span-5 border-t border-border"
          >
            {expertise.map((category, index) => {
              const selected = index === active;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  id={`expertise-tab-${category.id}`}
                  aria-selected={selected}
                  aria-controls="expertise-panel"
                  onClick={() => setActive(index)}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className="group flex w-full items-baseline gap-6 border-b border-border py-7 text-left"
                >
                  <span
                    className={cn(
                      "eyebrow transition-colors duration-500",
                      selected ? "text-accent-strong" : "text-muted-foreground",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "text-[clamp(2rem,3.4vw,3.25rem)] font-medium leading-none tracking-[-0.035em] transition-[color,transform] duration-500",
                      selected ? "translate-x-2 text-foreground" : "text-foreground/25",
                    )}
                  >
                    {category.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="expertise-panel"
            role="tabpanel"
            aria-labelledby={`expertise-tab-${group.id}`}
            className="col-span-6 col-start-7 min-h-[21rem]"
          >
            <AnimatePresence mode="wait">
              <motion.ul
                key={group.id}
                className="grid grid-cols-2 gap-x-10 border-t border-border"
                initial="hidden"
                animate="show"
                exit="hidden"
                variants={{
                  hidden: { transition: { staggerChildren: 0.015 } },
                  show: { transition: { staggerChildren: 0.045 } },
                }}
              >
                {group.items.map((name) => (
                  <motion.li
                    key={name}
                    variants={{
                      hidden: { opacity: 0, y: 14, transition: { duration: 0.18 } },
                      show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
                    }}
                  >
                    <Item name={name} />
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile and tablet: every discipline laid out in full */}
        <div className="mt-14 space-y-14 lg:hidden">
          {expertise.map((category, index) => (
            <Reveal key={category.id}>
              <h3 className="flex items-baseline gap-4 text-[1.75rem] font-medium leading-none tracking-[-0.03em]">
                <span className="eyebrow text-accent-strong">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {category.title}
              </h3>
              <ul className="mt-5 grid border-t border-border sm:grid-cols-2 sm:gap-x-8">
                {category.items.map((name) => (
                  <li key={name}>
                    <Item name={name} />
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
