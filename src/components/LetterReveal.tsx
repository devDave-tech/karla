import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { AnimatedButton } from "./AnimatedButton";

const paragraphs = [
  "I’m sorry.",
  "Not because you caught me or confronted me, and not because I think a cute website fixes everything.",
  "I just wanted to say it in a way that showed effort.",
  "I know I messed up. I know I hurt you. I apologise for disrespecting you and for not being straight with you.",
  "You matter to me. Your feelings matter to me. And I’m sorry.",
  "- David",
];

export function LetterReveal({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="relative h-48 w-72 outline-none focus-visible:ring-2 focus-visible:ring-[#4B2E22] sm:h-56 sm:w-80" aria-label="Open the letter">
        <motion.div initial={{ y: 10, rotate: -2 }} animate={{ y: [4, -4, 4], rotate: [-2, 1, -2] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="absolute inset-0 rounded-xl bg-[#C99975] shadow-[0_28px_55px_rgba(75,46,34,.24)]">
          <div className="envelope-flap absolute inset-x-0 top-0 h-36 bg-[#E3C19F]" />
          <div className="absolute left-1/2 top-[46%] flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-[#4B2E22]/15 bg-[#D9A3A3] font-display italic text-[#4B2E22]">for you</div>
        </motion.div>
      </button>
    );
  }

  return (
    <motion.article initial={{ opacity: 0, y: 80, rotate: 1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ type: "spring", stiffness: 80, damping: 16 }} className="relative max-h-[86dvh] w-full max-w-2xl overflow-y-auto rounded-[1.25rem] border border-[#8A6A4F]/15 bg-[#FFF8EF] px-6 py-8 shadow-[0_35px_90px_rgba(75,46,34,.25)] sm:px-12 sm:py-11">
      <div className="absolute left-0 top-0 h-1 w-full bg-[#D9A3A3]/45" />
      <p className="mb-7 text-[.65rem] font-semibold uppercase tracking-[.32em] text-[#8A6A4F]">one last honest thing</p>
      <div className="space-y-5 font-display text-lg leading-relaxed text-[#4B2E22] sm:text-xl">
        {paragraphs.map((paragraph, index) => (
          <motion.p key={paragraph} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 + index * .16, duration: .5 }} className={index === 0 ? "text-3xl italic sm:text-4xl" : ""}>
            {paragraph}
          </motion.p>
        ))}
      </div>
      <AnimatedButton onClick={onClose} variant="quiet" className="mt-9">close letter</AnimatedButton>
    </motion.article>
  );
}
