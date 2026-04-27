import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import j1 from "@/assets/journal-1.jpg";
import j2 from "@/assets/journal-2.jpg";
import j3 from "@/assets/journal-3.jpg";

const FEATURES = [
  {
    title: "Formation en cybersécurité",
    img: j1,
    badge: "Sensibilisation",
    description: "Modules interactifs conçus pour renforcer la vigilance des employés.",
  },
  {
    title: "Simulation de phishing",
    img: j2,
    badge: "Tests réels",
    description: "Campagnes personnalisées pour évaluer les comportements à risque.",
  },
  {
    title: "Tableau de bord de sécurité",
    img: j3,
    badge: "Analytics",
    description: "Indicateurs clairs pour mesurer l'évolution de votre cybersécurité.",
  },
];

export function Journal() {
  return (
    <section id="features" className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Fonctionnalités"
          titlePlain="Ce que"
          titleItalic="ShieldX offre"
          subtitle="Des services centrés sur la formation, la simulation et le suivi des risques humains."
        />

        <div className="flex flex-col gap-4">
          {FEATURES.map((feature, i) => (
            <motion.a
              key={feature.title}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group flex items-center gap-4 sm:gap-6 p-3 sm:p-4 bg-surface/30 hover:bg-surface border border-stroke rounded-[40px] sm:rounded-full transition-colors"
            >
              <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-full overflow-hidden flex-shrink-0 border border-stroke">
                <img
                  src={feature.img}
                  alt={feature.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base sm:text-lg text-text-primary truncate">
                  <span className="font-display italic">{feature.title}</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">{feature.badge}</p>
              </div>
              <span className="text-muted group-hover:text-text-primary transition-colors text-lg pr-2 sm:pr-4">
                ↗
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
