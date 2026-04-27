import { useEffect, useRef } from "react";
import Hls from "hls.js";
import { gsap } from "gsap";

const HLS_SRC = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";
const SOCIALS = [
  { label: "Twitter", href: "https://twitter.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
  { label: "GitHub", href: "https://github.com" },
];

export function Contact() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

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
    if (!marqueeRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      className="relative bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1]"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 overflow-hidden whitespace-nowrap mb-16 md:mb-20">
        <div ref={marqueeRef} className="inline-flex">
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className="text-6xl md:text-8xl lg:text-9xl font-display italic text-text-primary/90 px-4"
            >
              ShieldX •{" "}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 text-center">
        <p className="text-xs text-[#7db3ff] uppercase tracking-[0.3em] mb-6">ShieldX</p>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-display tracking-tight text-text-primary leading-[1]">
          Sensibilisation et protection
          <br />
          au service des entreprises.
        </h2>

        <a
          href="mailto:contact@shieldx.com"
          className="group mt-10 relative inline-flex items-center rounded-full text-sm"
        >
          <span className="absolute opacity-0 group-hover:opacity-100 transition-opacity rounded-full accent-gradient-animated" style={{ inset: "-2px" }} />
          <span className="relative inline-flex items-center gap-2 rounded-full bg-text-primary text-bg px-7 py-3.5">
            contact@shieldx.com <span className="text-[10px]">↗</span>
          </span>
        </a>
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 mt-20 md:mt-32 pt-6 border-t border-stroke flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#7db3ff] opacity-75 animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7db3ff]" />
          </span>
          Plateforme de cybersécurité
        </div>

        <div className="flex items-center gap-5">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-muted hover:text-text-primary transition-colors uppercase tracking-[0.2em]"
            >
              {s.label}
            </a>
          ))}
        </div>

        <div className="text-xs text-slate-400">© 2026 ShieldX</div>
      </div>
    </section>
  );
}
