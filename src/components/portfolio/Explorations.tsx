import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import e1 from "@/assets/explore-1.jpg";
import e2 from "@/assets/explore-2.jpg";
import e3 from "@/assets/explore-3.jpg";
import e4 from "@/assets/explore-4.jpg";
import e5 from "@/assets/explore-5.jpg";
import e6 from "@/assets/explore-6.jpg";

gsap.registerPlugin(ScrollTrigger);

const LEFT = [
  { src: e1, rot: -3 },
  { src: e3, rot: 2 },
  { src: e5, rot: -2 },
];
const RIGHT = [
  { src: e2, rot: 3 },
  { src: e4, rot: -2 },
  { src: e6, rot: 2 },
];

export function Explorations() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: contentRef.current,
        pinSpacing: false,
      });

      if (leftColRef.current) {
        gsap.fromTo(
          leftColRef.current,
          { y: 100 },
          {
            y: -200,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 1,
            },
          }
        );
      }
      if (rightColRef.current) {
        gsap.fromTo(
          rightColRef.current,
          { y: 250 },
          {
            y: -100,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 1.2,
            },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="dashboard"
      ref={sectionRef}
      className="relative min-h-[300vh] bg-bg overflow-hidden"
    >
      <div
        ref={contentRef}
        className="h-screen w-full flex items-center justify-center z-10 relative pointer-events-none"
      >
        <div className="text-center px-6 max-w-2xl pointer-events-auto">
          <div className="flex items-center gap-3 justify-center mb-5">
            <span className="w-8 h-px bg-stroke" />
            <span className="text-xs text-sky-300 uppercase tracking-[0.3em]">Dashboard</span>
            <span className="w-8 h-px bg-stroke" />
          </div>
          <h2 className="text-5xl md:text-7xl font-display tracking-tight text-text-primary leading-[1]">
            Aperçu <span className="italic">en temps réel</span>
          </h2>
          <p className="mt-4 text-sm md:text-base text-slate-300 max-w-md mx-auto">
            Visualisez le score de sécurité, identifiez les employés à risque et suivez les résultats des simulations.
          </p>
          <a
            href="#dashboard"
            className="group mt-8 relative inline-flex items-center rounded-full text-sm"
          >
            <span className="absolute opacity-0 group-hover:opacity-100 transition-opacity rounded-full accent-gradient-animated" style={{ inset: "-2px" }} />
            <span className="relative inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-6 py-3 text-text-primary">
              Voir le dashboard <span className="text-[10px]">↗</span>
            </span>
          </a>
        </div>
      </div>

      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="max-w-[1400px] mx-auto h-full px-6 md:px-12 grid grid-cols-2 gap-12 md:gap-40">
          <div ref={leftColRef} className="flex flex-col gap-16 md:gap-32 pt-[20vh]">
            {LEFT.map((it, i) => (
              <button
                key={i}
                onClick={() => setLightbox(it.src)}
                style={{ transform: `rotate(${it.rot}deg)` }}
                className="pointer-events-auto aspect-square w-full max-w-[320px] overflow-hidden rounded-2xl border border-stroke bg-surface ml-auto md:ml-0 transition-transform hover:scale-[1.03]"
              >
                <img src={it.src} alt="" loading="lazy" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          <div ref={rightColRef} className="flex flex-col gap-16 md:gap-32 pt-[40vh]">
            {RIGHT.map((it, i) => (
              <button
                key={i}
                onClick={() => setLightbox(it.src)}
                style={{ transform: `rotate(${it.rot}deg)` }}
                className="pointer-events-auto aspect-square w-full max-w-[320px] overflow-hidden rounded-2xl border border-stroke bg-surface transition-transform hover:scale-[1.03]"
              >
                <img src={it.src} alt="" loading="lazy" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-bg/95 backdrop-blur-md flex items-center justify-center p-6 animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <img src={lightbox} alt="" className="max-w-full max-h-full rounded-2xl" />
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 h-10 w-10 rounded-full bg-surface border border-stroke text-text-primary flex items-center justify-center"
          >
            ✕
          </button>
        </div>
      )}
    </section>
  );
}
