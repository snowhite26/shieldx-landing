import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-body">
      {/* Header Placeholder */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-800 font-display">
          ShieldX Dashboard
        </h1>
        <div className="flex gap-4">
          <Link
            to="/"
            className="text-sm font-medium text-slate-600 hover:text-[#1e4cc5] transition-colors"
          >
            Se déconnecter (Retour au site)
          </Link>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar Placeholder */}
        <aside className="w-64 bg-white border-r border-slate-200 p-6 hidden md:block">
          <nav className="space-y-2">
            <div className="bg-blue-50 text-[#1e4cc5] px-4 py-2 rounded-lg font-medium cursor-pointer">
              Vue d'ensemble
            </div>
            <div className="text-slate-600 px-4 py-2 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors">
              Simulations Phishing
            </div>
            <div className="text-slate-600 px-4 py-2 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors">
              Formations
            </div>
            <div className="text-slate-600 px-4 py-2 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors">
              Rapports
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 font-display">
              Bienvenue sur votre espace d'administration
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="text-slate-500 text-sm font-medium">
                  Campagnes Actives
                </h3>
                <p className="text-3xl font-bold text-slate-800 mt-2">12</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="text-slate-500 text-sm font-medium">
                  Taux de clic (Phishing)
                </h3>
                <p className="text-3xl font-bold text-slate-800 mt-2">4.2%</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="text-slate-500 text-sm font-medium">
                  Employés Formés
                </h3>
                <p className="text-3xl font-bold text-slate-800 mt-2">845</p>
              </div>
            </div>

            <div className="mt-8 bg-blue-50 border border-blue-200 p-8 rounded-xl text-blue-900 shadow-inner">
              <h3 className="text-lg font-bold mb-2">
                🛠️ Intégration du Template TailAdmin
              </h3>
              <p className="opacity-90 leading-relaxed max-w-3xl">
                C'est ici (dans <code>src/routes/dashboard.tsx</code>) que vous
                devez copier/coller les composants React du template TailAdmin. 
                Le système de routing SPA est maintenant parfaitement configuré 
                pour naviguer depuis la page d'accueil vers cet espace de manière fluide.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
