import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { gsap } from "gsap";

const HLS_SRC = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";
const ROLES = ["Creative", "Fullstack", "Founder", "Scholar"];

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(HLS_SRC);
      hls.attachMedia(v);
      return () => hls.destroy();
    } else if (v.canPlayType("application/vnd.apple.mpegurl")) {
      v.src = HLS_SRC;
    }
  }, []);

  useEffect(() => {
    const id = setInterval(() => setRoleIdx((i) => (i + 1) % ROLES.length), 2000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".name-reveal", { opacity: 0, y: 50, duration: 1.2, delay: 0.1 })
        .from(
          ".blur-in",
          { opacity: 0, filter: "blur(10px)", y: 20, duration: 1, stagger: 0.1 },
          "-=0.9"
        );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center"
    >
      <div className="absolute inset-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-3xl">
        <div className="blur-in text-xs text-[#7db3ff] uppercase tracking-[0.3em] mb-8">
          Plateforme de cybersécurité
        </div>

        <h1 className="name-reveal text-[3.5rem] sm:text-[4.75rem] md:text-[5.75rem] lg:text-[6.75rem] font-display font-medium tracking-[-0.02em] leading-[0.92] text-white drop-shadow-[0_24px_40px_rgba(0,0,0,0.45)] mb-6">
          Protégez votre entreprise contre les cybermenaces
        </h1>

        <p className="blur-in text-lg md:text-xl text-text-primary/90 mb-6 max-w-2xl">
          ShieldX aide les entreprises à former leurs employés, simuler des attaques de phishing et
          améliorer leur niveau de sécurité.
        </p>

        <div className="blur-in inline-flex flex-wrap justify-center gap-4">
          <a
            href="#features"
            className="group relative inline-flex items-center rounded-full text-sm transition-transform hover:scale-105"
          >
            <span className="absolute opacity-0 group-hover:opacity-100 transition-opacity rounded-full accent-gradient-animated" style={{ inset: "-2px" }} />
            <span className="relative rounded-full bg-[#1e4cc5] text-white px-7 py-3.5 transition-colors hover:bg-[#346ce0]">
              Commencer
            </span>
          </a>
          <a
            href="#dashboard"
            className="group relative inline-flex items-center rounded-full text-sm transition-transform hover:scale-105"
          >
            <span className="absolute opacity-0 group-hover:opacity-100 transition-opacity rounded-full accent-gradient-animated" style={{ inset: "-2px" }} />
            <span className="relative rounded-full border-2 border-[#1e4cc5]/40 bg-slate-950 text-white px-7 py-3.5 transition-colors hover:border-[#1e4cc5]/70 hover:bg-slate-900">
              Demander une démo
            </span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3">
        <span className="text-xs text-muted uppercase tracking-[0.2em]">SCROLL</span>
        <div className="relative w-px h-10 bg-stroke overflow-hidden">
          <div className="absolute inset-x-0 h-1/2 accent-gradient animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}
