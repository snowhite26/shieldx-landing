import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence } from "framer-motion";
import { LoadingScreen } from "@/components/portfolio/LoadingScreen";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { Stats } from "@/components/portfolio/Stats";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "ShieldX — Plateforme de cybersécurité" },
      {
        name: "description",
        content:
          "ShieldX aide les entreprises à former leurs employés, simuler des attaques de phishing et améliorer leur sécurité.",
      },
      { property: "og:title", content: "ShieldX — Plateforme de cybersécurité" },
      {
        property: "og:description",
        content:
          "ShieldX aide les entreprises à former leurs employés, simuler des attaques de phishing et améliorer leur sécurité.",
      },
    ],
  }),
});

function Index() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="bg-bg text-text-primary font-body">
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Contact />
      </main>
    </div>
  );
}
