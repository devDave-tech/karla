import { useEffect, useRef } from "react";
import gsap from "gsap";

const colors = ["#71529b", "#bd4e56", "#e5b949", "#4d91c5", "#cf6f9f", "#d37642", "#6c9272", "#e7d8b0"];

export function AstroCandy({ color, size, className = "", style }: { color: string; size: number; className?: string; style?: React.CSSProperties }) {
  return (
    <span className={`astro-candy ${className}`} style={{ ...style, width: size, height: size * .82, "--shell": color } as React.CSSProperties}>
      <span className="astro-candy__facet" />
      <span className="astro-candy__shine" />
    </span>
  );
}

export function AstroRain() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pieces = Array.from(root.current.querySelectorAll<HTMLElement>(".astro-rain-piece"));
    const animations = pieces.map((piece, index) => gsap.fromTo(piece, {
      x: () => gsap.utils.random(-30, window.innerWidth + 30),
      y: () => gsap.utils.random(-280, -50),
      rotation: () => gsap.utils.random(-180, 180),
      opacity: 0,
      scale: () => gsap.utils.random(.65, 1.15),
    }, {
      x: () => `+=${gsap.utils.random(-150, 150)}`,
      y: () => window.innerHeight + 180,
      rotation: () => `+=${gsap.utils.random(380, 920)}`,
      opacity: .96,
      duration: () => gsap.utils.random(3.8, 7.2),
      delay: index * .11,
      ease: "none",
      repeat: -1,
      repeatDelay: gsap.utils.random(0, 1.4),
      repeatRefresh: true,
    }));
    return () => animations.forEach((animation) => animation.kill());
  }, []);

  return (
    <div ref={root} className="pointer-events-none fixed inset-0 z-[12] overflow-hidden" aria-hidden="true">
      {Array.from({ length: 52 }, (_, i) => <AstroCandy key={i} className="astro-rain-piece absolute left-0 top-0" color={colors[i % colors.length]} size={15 + (i % 6) * 4} />)}
    </div>
  );
}

export function Astros({ compact = false, hideInitial = false }: { compact?: boolean; hideInitial?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const count = compact ? 12 : 28;

  useEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".astro-piece", { opacity: 0, scale: 0, y: 24 }, { opacity: compact ? .72 : .9, scale: 1, y: 0, duration: .8, stagger: .035, ease: "back.out(1.8)" });
      gsap.to(".astro-piece", { y: "random(-22, 22)", x: "random(-16, 16)", rotation: "random(-35, 35)", duration: "random(3.5, 7)", repeat: -1, yoyo: true, ease: "sine.inOut", stagger: .08 });
      gsap.to(".sparkle", { opacity: .8, scale: 1.5, duration: .7, repeat: -1, yoyo: true, stagger: .2 });
    }, root);
    return () => ctx.revert();
  }, [compact]);

  return (
    <div ref={root} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {!hideInitial && Array.from({ length: count }, (_, i) => <AstroCandy key={i} className="astro-piece absolute" color={colors[i % colors.length]} size={compact ? 12 + (i % 3) * 3 : 20 + (i % 4) * 5} style={{ left: `${5 + ((i * 37) % 90)}%`, top: `${6 + ((i * 53) % 86)}%`, transform: `rotate(${(i * 47) % 160 - 80}deg)` }} />)}
      {Array.from({ length: compact ? 3 : 7 }, (_, i) => <span key={`s${i}`} className="sparkle absolute h-1 w-1 rounded-full bg-[#FFF8EF] opacity-20" style={{ left: `${14 + i * 13}%`, top: `${20 + (i % 3) * 24}%` }} />)}
    </div>
  );
}
