import { motion } from "framer-motion";

const STATS = [
  { value: "24/7", label: "Surveillance active" },
  { value: "12", label: "Campagnes actives" },
  { value: "89%", label: "Réponse aux incidents" },
];

export function Stats() {
  return (
    <section id="stats" className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            className="border-t border-stroke pt-8"
          >
            <div className="text-6xl md:text-7xl lg:text-8xl font-display italic text-text-primary leading-none">
              {s.value}
            </div>
            <div className="mt-4 text-xs text-muted uppercase tracking-[0.3em]">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
