import { useEffect, useState } from "react";
import shieldxLogo from "@/assets/shieldx-logo.png";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Stats", href: "#stats" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none">
      <div
        className={`pointer-events-auto inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface/80 px-2 py-2 transition-shadow ${
          scrolled ? "shadow-md shadow-black/40" : ""
        }`}
      >
        {/* Logo */}
        <a href="#home" className="group relative inline-flex items-center gap-2 rounded-full bg-slate-950/70 px-4 py-2 transition hover:bg-slate-900/90">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-slate-950/80 overflow-hidden">
            <img src={shieldxLogo} alt="ShieldX logo" className="h-full w-full object-contain scale-110" />
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 text-base font-semibold text-white tracking-tight">
            <span>Shield</span>
            <span className="text-[#f69c33]">X</span>
          </span>
        </a>

        <div className="hidden sm:block w-px h-5 bg-stroke mx-1" />

        {LINKS.map((l) => {
          const isActive = active === l.label;
          return (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setActive(l.label)}
              className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-colors ${
                isActive
                  ? "text-text-primary bg-stroke/50"
                  : "text-muted hover:text-text-primary hover:bg-stroke/50"
              }`}
            >
              {l.label}
            </a>
          );
        })}

        <div className="hidden sm:block w-px h-5 bg-stroke mx-1" />

        <a
          href="#contact"
          className="group relative inline-flex items-center text-xs sm:text-sm rounded-full"
        >
          <span className="absolute opacity-0 group-hover:opacity-100 transition-opacity rounded-full accent-gradient-animated" style={{ inset: "-2px" }} />
          <span className="relative inline-flex items-center gap-1 bg-surface rounded-full backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 text-text-primary">
            Sign In <span className="text-[10px]">↗</span>
          </span>
        </a>
      </div>
    </nav>
  );
}
