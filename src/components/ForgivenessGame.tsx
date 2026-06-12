import { useRef, useState } from "react";
import { motion } from "motion/react";
import { AnimatedButton } from "./AnimatedButton";
import { ModalCard } from "./ModalCard";

export function ForgivenessGame({ onYes }: { onYes: () => void }) {
  const [revealed, setRevealed] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const evade = () => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const bounds = cardRef.current?.getBoundingClientRect();
    const maxX = coarse ? 58 : Math.max(70, Math.min(150, (bounds?.width ?? 360) / 2 - 70));
    const maxY = coarse ? 28 : 70;

    // Keep the button visible while making each desktop hover or mobile tap less convenient.
    setNoPosition({
      x: (Math.random() * 2 - 1) * maxX,
      y: (Math.random() * 2 - 1) * maxY,
    });
    setAttempts((value) => value + 1);
  };

  return (
    <div ref={cardRef} className="w-full max-w-xl">
      <ModalCard className="mood-card mood-card--game min-h-[27rem] text-center">
        <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-full border border-[#4B2E22]/10 bg-[#D9A3A3]/25">
          <span className="font-display text-2xl italic">?</span>
        </div>
        <p className="mb-2 text-[.68rem] font-semibold uppercase tracking-[.3em] text-[#8A6A4F]">a tiny, highly unbiased survey</p>
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">Will you forgive me?</h1>
        <div className="relative mt-10 flex min-h-32 items-center justify-center gap-3">
          {!revealed ? (
            <AnimatedButton onClick={() => setRevealed(true)} variant="quiet">No</AnimatedButton>
          ) : (
            <>
              <motion.div animate={{ scale: 1 + Math.min(attempts, 8) * .11 }} transition={{ type: "spring", stiffness: 150, damping: 15 }}>
                <AnimatedButton onClick={onYes} className="min-w-24">Yes</AnimatedButton>
              </motion.div>
              <motion.button
                type="button"
                animate={noPosition}
                onMouseEnter={() => {
                  if (!window.matchMedia("(pointer: coarse)").matches) evade();
                }}
                onClick={evade}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
                className="rounded-full border border-[#4B2E22]/18 bg-[#FFF8EF]/65 px-6 py-3 text-sm font-semibold tracking-[.08em] outline-none focus-visible:ring-2 focus-visible:ring-[#4B2E22]"
              >
                No
              </motion.button>
            </>
          )}
        </div>
        <motion.p animate={{ opacity: attempts >= 5 ? 1 : 0, y: attempts >= 5 ? 0 : 4 }} className="min-h-6 font-display text-lg italic text-[#8A6A4F]">
          I think the universe has made its position clear
        </motion.p>
        <p className="mt-4 text-xs leading-relaxed text-[#8A6A4F]">jokes aside, no pressure... I just wanted to make you smile.</p>
      </ModalCard>
    </div>
  );
}
