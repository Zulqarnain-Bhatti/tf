import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/** A quiet ring that trails the pointer. Desktop pointers only, off for reduced motion. */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 420, damping: 34, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 420, damping: 34, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;
    setEnabled(true);
    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      const target = event.target instanceof Element ? event.target : null;
      setActive(Boolean(target?.closest("a, button, [data-cursor]")));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] -ml-4 -mt-4 size-8 rounded-full border border-background mix-blend-difference"
      style={{ x: sx, y: sy }}
      animate={{ scale: active ? 1.9 : 1, opacity: active ? 0.9 : 0.55 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    />
  );
}
