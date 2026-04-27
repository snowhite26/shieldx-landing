import { motion } from "framer-motion";

export function SectionHeader({
  eyebrow,
  titlePlain,
  titleItalic,
  subtitle,
  cta,
}: {
  eyebrow: string;
  titlePlain: string;
  titleItalic: string;
  subtitle: string;
  cta?: { label: string; href: string };
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
      className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14"
    >
      <div>
        <div className="flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-stroke" />
          <span className="text-xs text-muted uppercase tracking-[0.3em]">{eyebrow}</span>
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display tracking-tight text-text-primary leading-[1]">
          {titlePlain} <span className="italic">{titleItalic}</span>
        </h2>
        <p className="mt-4 text-sm md:text-base text-muted max-w-md">{subtitle}</p>
      </div>
      {cta && (
        <a
          href={cta.href}
          className="group relative hidden md:inline-flex items-center rounded-full text-sm self-end"
        >
          <span className="absolute opacity-0 group-hover:opacity-100 transition-opacity rounded-full accent-gradient-animated" style={{ inset: "-2px" }} />
          <span className="relative inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-5 py-2.5 text-text-primary">
            {cta.label} <span className="text-[10px]">↗</span>
          </span>
        </a>
      )}
    </motion.div>
  );
}
