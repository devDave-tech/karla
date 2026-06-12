import { motion, useReducedMotion } from "motion/react";

const petals = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  delay: (i % 7) * .8,
  duration: 11 + (i % 5) * 1.4,
  color: ["#FFF8EF", "#E8A9C4", "#B9A0E8", "#8FB7E8"][i % 4],
}));

export function FloatingPetals({ dense = false }: { dense?: boolean }) {
  const reduced = useReducedMotion();
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {petals.slice(0, dense ? 16 : 9).map((petal) => (
        <motion.span
          key={petal.id}
          className="petal absolute -top-6"
          style={{ left: petal.left, "--petal-color": petal.color } as React.CSSProperties}
          animate={reduced ? { opacity: .25 } : {
            y: ["0vh", "110vh"],
            x: [0, 18, -14, 8],
            rotate: [0, 90, 190, 300],
            opacity: [0, .55, .45, 0],
          }}
          transition={{ duration: petal.duration, delay: petal.delay, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </div>
  );
}
