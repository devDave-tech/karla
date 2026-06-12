import type { ReactNode } from "react";
import { motion, type HTMLMotionProps } from "motion/react";

type Props = HTMLMotionProps<"button"> & {
  children: ReactNode;
  variant?: "primary" | "quiet";
};

export function AnimatedButton({ children, variant = "primary", className = "", ...props }: Props) {
  const styles = variant === "primary"
    ? "bg-[#4B2E22] text-[#FFF8EF] shadow-[0_12px_28px_rgba(75,46,34,.22)]"
    : "border border-[#4B2E22]/18 bg-[#FFF8EF]/55 text-[#4B2E22]";

  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ y: 1, scale: 0.975 }}
      transition={{ type: "spring", stiffness: 320, damping: 20 }}
      className={`rounded-full px-6 py-3 text-sm font-semibold tracking-[0.08em] outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-[#4B2E22] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F8EFE3] ${styles} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
