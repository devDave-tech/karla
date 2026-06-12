import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AnimatedButton } from "./components/AnimatedButton";
import { AstroRain, Astros } from "./components/Astros";
import { BackgroundScene } from "./components/BackgroundScene";
import { FloatingPetals } from "./components/FloatingPetals";
import { ForgivenessGame } from "./components/ForgivenessGame";
import { Hydrangeas } from "./components/Hydrangeas";
import { LetterReveal } from "./components/LetterReveal";
import { ModalCard } from "./components/ModalCard";

type Stage = "intro" | "meme" | "astros" | "flowers" | "forgive" | "gift" | "letter" | "final";

const copy = {
  intro: ["Hey Karla…", "I made something small.", "Not to explain myself again.", "Just have a look."],
  meme: ["I know I messed up big time.", "And I know I’ve already said a lot…", "so I got you digital gifts."],
};

const confetti = Array.from({ length: 42 }, (_, index) => ({
  color: ["#D9A3A3", "#E8C56F", "#B9A0E8", "#8FB7E8", "#F7E7CE"][index % 5],
  delay: (index * .17) % 4,
  duration: 4.5 + (index % 6) * .45,
  left: (index * 37) % 100,
  rotation: (index * 53) % 180,
  size: 6 + (index % 4) * 2,
}));

function Confetti() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden" aria-hidden="true">
      {confetti.map((piece, index) => (
        <span
          key={index}
          className="confetti-piece"
          style={{
            left: `${piece.left}%`,
            width: piece.size,
            height: piece.size * 1.7,
            backgroundColor: piece.color,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            transform: `rotate(${piece.rotation}deg)`,
          }}
        />
      ))}
    </div>
  );
}

function PhotoCollage() {
  const photos = [1, 2, 3, 4];

  return (
    <motion.div
      initial={{ opacity: 0, scale: .86, rotate: -2 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ delay: .2, type: "spring", stiffness: 100, damping: 16 }}
      className="photo-collage"
      aria-label="Photo collage of David and Karla"
    >
      {photos.map((photo) => (
        <motion.figure
          key={photo}
          whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
          className={`photo-collage__item photo-collage__item--${photo}`}
        >
          <img src={`/photos/david-karla-${photo}.jpg`} alt={`David and Karla memory ${photo}`} />
        </motion.figure>
      ))}
      <span className="photo-collage__note">WE JUST TOOOOO GOATED</span>
    </motion.div>
  );
}

function NineSecondAudioLoop() {
  const loopFirstNineSeconds = (event: React.SyntheticEvent<HTMLAudioElement>) => {
    const audio = event.currentTarget;
    if (audio.currentTime >= 9) {
      audio.currentTime = 0;
      void audio.play();
    }
  };

  return (
    <audio
      src="/media/digital-snacks-audio.mp3"
      autoPlay
      controls
      preload="auto"
      onTimeUpdate={loopFirstNineSeconds}
      onEnded={loopFirstNineSeconds}
    />
  );
}

function CopyBlock({ lines, eyebrow }: { lines: string[]; eyebrow?: string }) {
  return (
    <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: .13 } } }} className="relative">
      {eyebrow && <p className="mb-4 text-[.65rem] font-semibold uppercase tracking-[.32em] text-[#8A6A4F]">{eyebrow}</p>}
      {lines.map((line, index) => (
        <motion.p key={line} variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }} className={index === 0 ? "font-display text-4xl leading-tight sm:text-5xl" : "mt-3 text-sm leading-relaxed text-[#6B4C3A] sm:text-base"}>
          {line}
        </motion.p>
      ))}
    </motion.div>
  );
}

function App() {
  const [stage, setStage] = useState<Stage>("intro");
  const [astroRain, setAstroRain] = useState(false);

  return (
    <main className="relative min-h-[100dvh] overflow-hidden text-[#4B2E22]">
      <BackgroundScene stage={stage} />
      <AnimatePresence mode="wait">
        <motion.div
          key={stage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: .45 }}
          className="relative z-10 flex min-h-[100dvh] w-full items-center justify-center px-4 py-6 sm:px-8"
        >
          {stage === "intro" && (
            <ModalCard className="mood-card mood-card--intro max-w-lg">
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#D9A3A3]/20 blur-2xl" />
              <CopyBlock lines={copy.intro} eyebrow="a small note" />
              <AnimatedButton onClick={() => setStage("meme")} className="mt-8">open it</AnimatedButton>
            </ModalCard>
          )}

          {stage === "meme" && (
            <ModalCard className="mood-card mood-card--meme max-w-3xl">
              <Astros compact />
              <div className="relative grid gap-7 md:grid-cols-[.85fr_1.15fr] md:items-center">
                <motion.div
                  initial={{ opacity: 0, rotate: -2, scale: .94 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  transition={{ delay: .15, type: "spring", stiffness: 100, damping: 17 }}
                  className="digital-snacks-photo relative mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden rounded-[1.5rem] border border-[#4B2E22]/10 bg-[#D9A3A3]/22"
                >
                  <img src="/media/digital-snacks-photo.jpg" alt="A memory for Karla" className="h-full w-full object-cover" />
                </motion.div>
                <div>
                  <CopyBlock lines={copy.meme} />
                  <div className="digital-snacks-audio mt-6">
                    <p className="mb-2 text-[.62rem] font-semibold uppercase tracking-[.24em] text-[#8A6A4F]">press play if your browser is being shy</p>
                    <NineSecondAudioLoop />
                  </div>
                  <AnimatedButton onClick={() => setStage("astros")} className="mt-7">okay show me</AnimatedButton>
                </div>
              </div>
            </ModalCard>
          )}

          {stage === "astros" && (
            <>
              {astroRain && <AstroRain />}
              <section className="relative flex min-h-[80dvh] w-full max-w-5xl items-center justify-center overflow-hidden rounded-[2.5rem] border border-white/25 bg-[#8A6A4F]/14 shadow-[inset_0_1px_0_rgba(255,255,255,.25)]">
              <Astros hideInitial />
              <div className="astro-modal relative z-[20] max-w-lg rounded-[2rem] px-6 py-9 text-center backdrop-blur-md sm:px-12">
                <CopyBlock key={astroRain ? "raining" : "waiting"} lines={astroRain ? ["Digital Astros.", "Because real ones would not survive the internet."] : ["First, a sweet treat.", "Press the button when you are ready."]} eyebrow="part one" />
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="mt-7 flex flex-wrap justify-center gap-3">
                  <AnimatedButton onClick={() => setAstroRain(true)} variant="quiet">make it rain</AnimatedButton>
                  <AnimatedButton onClick={() => setStage("flowers")}>next</AnimatedButton>
                </motion.div>
              </div>
              </section>
            </>
          )}

          {stage === "flowers" && (
            <section className="relative flex min-h-[82dvh] w-full max-w-5xl items-center justify-center overflow-hidden rounded-[2.5rem] border border-white/30 bg-[#F8EFE3]/38">
              <FloatingPetals dense />
              <Hydrangeas />
              <div className="flower-modal relative z-10 max-w-md rounded-[2rem] px-7 py-10 text-center backdrop-blur-lg sm:px-12">
                <CopyBlock lines={["Then flowers.", "Cause they’re your favourite."]} eyebrow="part two" />
                <AnimatedButton onClick={() => setStage("forgive")} className="mt-7">one last thing</AnimatedButton>
              </div>
            </section>
          )}

          {stage === "forgive" && <ForgivenessGame onYes={() => setStage("gift")} />}
          {stage === "gift" && (
            <>
              <Confetti />
              <ModalCard className="mood-card mood-card--gift max-w-5xl text-center lg:text-left">
                <div className="grid items-center gap-9 lg:grid-cols-[.9fr_1.1fr] lg:gap-12">
                  <div>
                    <p className="mb-4 text-[.65rem] font-semibold uppercase tracking-[.32em] text-[#8A6A4F]">okay, one more thing</p>
                    <p className="font-display text-4xl leading-tight sm:text-5xl">Yayy, Karla, I knew you would come around.</p>
                    <motion.p
                      initial={{ opacity: 0, scale: .9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: .35, type: "spring", stiffness: 120, damping: 15 }}
                      className="chronicle-title mt-7 text-4xl font-bold uppercase leading-[.92] sm:text-5xl"
                    >
                      The David &amp; Karla Chronicle Continues...
                    </motion.p>
                    <p className="mt-6 text-sm leading-relaxed text-[#6B4C3A] sm:text-base">I have one final thing for you.</p>
                    <AnimatedButton onClick={() => setStage("letter")} className="mt-8">show me</AnimatedButton>
                  </div>
                  <PhotoCollage />
                </div>
              </ModalCard>
            </>
          )}
          {stage === "letter" && <LetterReveal onClose={() => setStage("final")} />}

          {stage === "final" && (
            <div className="relative my-24 w-full max-w-lg text-center sm:my-32">
              <Hydrangeas compact />
              <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 rounded-[2rem] border border-white/35 bg-[#F8EFE3]/88 px-7 py-12 shadow-[0_24px_65px_rgba(75,46,34,.18)] backdrop-blur-lg">
                <p className="font-display text-4xl italic sm:text-5xl">Thank you for reading.</p>
                <p className="mt-5 text-sm tracking-wide text-[#6B4C3A]">No pressure to reply now.</p>
                <p className="mt-8 font-display text-2xl italic text-[#744454]">With love, David</p>
              </motion.div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}

export default App;
