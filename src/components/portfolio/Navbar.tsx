import { AnimatePresence, motion } from "motion/react";
import { Github, Linkedin, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, person } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { LogoMark } from "./LogoMark";
import { EASE, EASE_IN_OUT } from "./motion";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);

  // Every section carries data-nav with the menu item it belongs to.
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target instanceof HTMLElement ? entry.target.dataset["nav"] : undefined;
          if (entry.isIntersecting && id) setActive(id);
        }
      },
      { rootMargin: "-45% 0px -54% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
          open
            ? "border-transparent bg-transparent"
            : scrolled
              ? "border-border bg-background/85 backdrop-blur-xl backdrop-saturate-150"
              : "border-transparent bg-background/0",
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-6">
          <a
            href="#home"
            onClick={() => setOpen(false)}
            aria-label="Muhammad Zulqarnain Bhatti — back to top"
            className="group flex items-center gap-3 text-foreground"
          >
            <LogoMark className="h-6 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
            <span className="hidden text-sm font-medium tracking-tight sm:inline xl:inline lg:hidden">
              Zulqarnain Bhatti
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {navItems.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "relative isolate block rounded-full px-3.5 py-2 text-[0.8125rem] font-medium tracking-tight transition-colors duration-300",
                        isActive
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 -z-10 rounded-full bg-foreground/[0.07]"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      ) : null}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <a
              href={person.linkedIn}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="hidden size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/[0.07] hover:text-foreground sm:grid"
            >
              <Linkedin size={16} strokeWidth={1.6} />
            </a>
            <a
              href={person.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="hidden size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/[0.07] hover:text-foreground sm:grid"
            >
              <Github size={16} strokeWidth={1.6} />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="ml-1 flex h-10 items-center gap-3 rounded-full border border-foreground/15 pl-4 pr-3.5 text-[0.8125rem] font-medium lg:hidden"
            >
              <span>{open ? "Close" : "Menu"}</span>
              <span aria-hidden="true" className="relative block h-3 w-4">
                <span
                  className={cn(
                    "absolute left-0 top-0.5 h-px w-4 bg-foreground transition-transform duration-500",
                    open && "translate-y-1 rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0.5 left-0 h-px w-4 bg-foreground transition-transform duration-500",
                    open && "-translate-y-1 -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-background lg:hidden"
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.75, ease: EASE_IN_OUT }}
          >
            <nav aria-label="Mobile" className="shell flex-1 pb-6 pt-24">
              <ul>
                {navItems.map((item, index) => (
                  <li key={item.id} className="overflow-hidden border-b border-border">
                    <motion.a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === item.id ? "location" : undefined}
                      className="flex items-baseline justify-between gap-4 py-3.5"
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.8, ease: EASE, delay: 0.25 + index * 0.05 }}
                    >
                      <span
                        className={cn(
                          "text-[2rem] font-medium leading-none tracking-[-0.035em]",
                          active === item.id && "serif-accent text-[2.25rem] text-primary",
                        )}
                      >
                        {item.label}
                      </span>
                      <span className="eyebrow text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="shell flex items-center justify-between gap-4 pb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <p className="eyebrow text-muted-foreground">Red Teaming / VAPT</p>
              <div className="flex gap-2">
                {[
                  { href: person.linkedIn, label: "LinkedIn profile", Icon: Linkedin, ext: true },
                  { href: person.github, label: "GitHub profile", Icon: Github, ext: true },
                  { href: `mailto:${person.email}`, label: "Send an email", Icon: Mail, ext: false },
                ].map(({ href, label, Icon, ext }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    {...(ext ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="grid size-11 place-items-center rounded-full border border-foreground/15"
                  >
                    <Icon size={17} strokeWidth={1.6} />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
