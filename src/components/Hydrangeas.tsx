import { motion, useReducedMotion } from "motion/react";

const palettes = [
  { light: "#c8def0", mid: "#78a9d7", deep: "#4c759e", center: "#d8c98e" },
  { light: "#ddd2f2", mid: "#a68ed1", deep: "#70609e", center: "#e2cf9a" },
  { light: "#f2cbd9", mid: "#d78da9", deep: "#a15d78", center: "#e5ca91" },
  { light: "#fffdf7", mid: "#e8e0d2", deep: "#aca79e", center: "#d8c58b" },
];

function Floret({ index, palette }: { index: number; palette: (typeof palettes)[number] }) {
  const angle = index * 2.39996;
  const radius = Math.sqrt(index / 36) * 39;
  const left = 50 + Math.cos(angle) * radius;
  const top = 41 + Math.sin(angle) * radius * .78;
  const size = 13 + (index % 5) * .85;
  return (
    <span className="hydrangea-floret" style={{ left: `${left}%`, top: `${top}%`, width: `${size}%`, height: `${size}%`, zIndex: 4 + Math.round(20 - radius / 2), transform: `translate(-50%, -50%) rotate(${(index * 37) % 90 - 45}deg)`, "--petal-light": palette.light, "--petal-mid": palette.mid, "--petal-deep": palette.deep, "--floret-center": palette.center } as React.CSSProperties}>
      <i /><i /><i /><i /><b />
    </span>
  );
}

function Cluster({ palette, className, delay, tilt = 0 }: { palette: (typeof palettes)[number]; className: string; delay: number; tilt?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className={`flower-cluster absolute aspect-square ${className}`} initial={{ opacity: 0, scale: .15, rotate: tilt - 12 }} animate={{ opacity: .98, scale: 1, rotate: tilt }} transition={{ delay, duration: reduced ? .1 : 1.1, type: "spring", stiffness: 90, damping: 15 }}>
      <span className="hydrangea-stem" />
      <span className="hydrangea-leaf hydrangea-leaf--far-left" />
      <span className="hydrangea-leaf hydrangea-leaf--left" />
      <span className="hydrangea-leaf hydrangea-leaf--right" />
      <span className="hydrangea-leaf hydrangea-leaf--far-right" />
      <span className="hydrangea-shadow" />
      {Array.from({ length: 37 }, (_, i) => <Floret key={i} index={i} palette={palette} />)}
    </motion.div>
  );
}

export function Hydrangeas({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`pointer-events-none absolute overflow-visible ${compact ? "-inset-x-20 -inset-y-32 sm:-inset-x-44 sm:-inset-y-40" : "inset-0"}`} aria-hidden="true">
      <Cluster palette={palettes[0]} delay={.1} tilt={-5} className={compact ? "-bottom-8 -left-3 w-44 sm:-left-10 sm:w-56" : "-bottom-[7%] left-[1%] w-64 sm:w-80"} />
      <Cluster palette={palettes[1]} delay={.25} tilt={5} className={compact ? "-right-2 -top-8 w-40 sm:-right-8 sm:w-52" : "right-[1%] top-[1%] w-56 sm:w-72"} />
      {compact && <Cluster palette={palettes[2]} delay={.4} tilt={4} className="-bottom-12 -right-2 w-36 sm:-right-12 sm:w-48" />}
      {compact && <Cluster palette={palettes[3]} delay={.5} tilt={-4} className="-left-2 -top-10 w-36 sm:-left-12 sm:w-48" />}
      {!compact && <Cluster palette={palettes[2]} delay={.4} tilt={3} className="-bottom-[8%] right-[11%] w-48 sm:w-64" />}
      {!compact && <Cluster palette={palettes[3]} delay={.55} tilt={-4} className="left-[18%] -top-[2%] w-40 sm:w-52" />}
    </div>
  );
}
