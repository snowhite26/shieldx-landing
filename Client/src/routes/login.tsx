import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/login")({
  component: Login,
});

function Login() {
  const navigate = useNavigate({ from: "/login" });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // 1. Initialiser le cookie CSRF (requis par Sanctum)
      await fetch("http://localhost:8000/sanctum/csrf-cookie", {
        method: "GET",
        headers: { "Accept": "application/json" }
      });

      // 2. Envoyer les identifiants
      const res = await fetch("http://localhost:8000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        navigate({ to: "/dashboard" });
      } else {
        alert("Identifiants incorrects. Veuillez réessayer.");
      }
    } catch (err) {
      console.error("Erreur de connexion", err);
      alert("Erreur de connexion au serveur Laravel. Assurez-vous que 'php artisan serve' est lancé.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg text-white p-4 font-body">
      <div className="max-w-md w-full bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-[0_0_40px_rgba(30,76,197,0.15)]">
        <h1 className="text-3xl font-display font-medium text-center mb-8">
          Connexion à ShieldX
        </h1>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black/50 border border-stroke rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#1e4cc5] transition-colors"
              placeholder="admin@shieldx.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/50 border border-stroke rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#1e4cc5] transition-colors"
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full relative group inline-flex items-center justify-center rounded-lg text-sm transition-transform hover:scale-[1.02] mt-4"
          >
            <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#1e4cc5] to-[#7db3ff] opacity-80 group-hover:opacity-100 transition-opacity" />
            <span className="relative w-full rounded-lg bg-slate-950/40 px-7 py-3.5 text-white font-medium border border-white/10">
              Se connecter
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
