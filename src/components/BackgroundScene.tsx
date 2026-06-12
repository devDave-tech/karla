import { useEffect, useRef } from "react";
import gsap from "gsap";
import { FloatingPetals } from "./FloatingPetals";
import { AstroCandy } from "./Astros";

const colors = ["#71529b", "#bd4e56", "#e5b949", "#4d91c5", "#cf6f9f", "#d37642"];

export function BackgroundScene({ stage }: { stage?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.to(".ambient-candy", {
        y: "random(-18, 18)",
        x: "random(-12, 12)",
        rotation: "random(-22, 22)",
        duration: "random(4, 8)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: .18,
      });
    }, root);

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !root.current) return;
      const x = (event.clientX / window.innerWidth - .5) * 14;
      const y = (event.clientY / window.innerHeight - .5) * 14;
      gsap.to(root.current.querySelectorAll(".parallax"), { x, y, duration: 1.4, ease: "power2.out" });
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={root} className="fixed inset-0 overflow-hidden bg-[#D7B899]" aria-hidden="true">
      <div className="absolute -left-[15%] top-[8%] h-[45vw] w-[45vw] rounded-full bg-[#F8EFE3]/25 blur-3xl" />
      <div className="absolute -right-[12%] bottom-[4%] h-[42vw] w-[42vw] rounded-full bg-[#8A6A4F]/15 blur-3xl" />
      <div className="absolute left-[9%] top-[12%] h-44 w-64 rounded-full bg-[#8FB7E8]/10 blur-3xl" />
      <div className="absolute bottom-[8%] right-[14%] h-52 w-72 rounded-full bg-[#D9A3A3]/13 blur-3xl" />
      <div className="absolute bottom-[18%] left-[33%] h-40 w-56 rounded-full bg-[#6C9272]/10 blur-3xl" />
      <FloatingPetals />
      {stage !== "astros" && Array.from({ length: 12 }, (_, i) => (
        <AstroCandy key={i} className="ambient-candy parallax absolute opacity-35" color={colors[i % colors.length]} size={12 + (i % 3) * 4} style={{ left: `${4 + ((i * 41) % 92)}%`, top: `${6 + ((i * 29) % 86)}%` }} />
      ))}
      <div className="paper-crumple" />
      <div className="paper-grain" />
    </div>
  );
}
