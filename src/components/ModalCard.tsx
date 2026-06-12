import type { ReactNode } from "react";
import { motion } from "motion/react";

export function ModalCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.section
      initial={{ opacity: 0, scale: .94, filter: "blur(12px)", y: 14 }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)", y: 0 }}
      exit={{ opacity: 0, scale: .96, filter: "blur(8px)", y: -10 }}
      transition={{ type: "spring", stiffness: 110, damping: 18 }}
      className={`relative w-full overflow-hidden rounded-[2rem] border border-white/45 bg-[#F8EFE3]/88 p-6 shadow-[0_28px_80px_rgba(75,46,34,.20),inset_0_1px_0_rgba(255,255,255,.65)] backdrop-blur-xl sm:p-9 ${className}`}
    >
      {children}
    </motion.section>
  );
}
