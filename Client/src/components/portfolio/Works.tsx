import { SectionHeader } from "./SectionHeader";

const STATS = [
  { value: "120+", label: "Employés formés" },
  { value: "15", label: "Entreprises protégées" },
  { value: "300+", label: "Simulations réalisées" },
  { value: "95%", label: "Amélioration de sécurité" },
];

export function Works() {
  return (
    <section id="stats" className="bg-bg py-12 md:py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Statistiques"
          titlePlain="Impact"
          titleItalic="ShieldX"
          subtitle="Des résultats concrets sur la formation, la détection des menaces et la résilience des équipes."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4 md:gap-6">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-stroke bg-surface/80 p-8 shadow-[0_20px_80px_-40px_rgba(14,165,233,0.25)] transition hover:-translate-y-1 hover:border-sky-500/30 hover:bg-slate-900/80"
            >
              <p className="text-4xl font-semibold text-white">{stat.value}</p>
              <p className="mt-4 text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
