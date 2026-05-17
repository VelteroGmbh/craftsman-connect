import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCta } from "@/components/MobileCta";
import { CtaSection } from "@/components/CtaSection";
import { SEO } from "@/components/SEO";

import referenzEppendorf from "../assets/referenz-eppendorf.png";
import referenzBlankenese from "../assets/referenz-blankenese.png";
import referenzPoppenbuetel from "../assets/referenz-poppenbuetel.png";
import roofWindow from "../assets/roof-window.png";
import renovatedRoof from "../assets/renovated-roof.png";
import craftsmanImage from "../assets/craftsman.png";

const FALLBACK: Record<string, string> = {
  "referenz-eppendorf.png": referenzEppendorf,
  "referenz-blankenese.png": referenzBlankenese,
  "referenz-poppenbuetel.png": referenzPoppenbuetel,
  "roof-window.png": roofWindow,
  "renovated-roof.png": renovatedRoof,
  "craftsman.png": craftsmanImage,
};

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  imageFilename: string;
  imageUrl?: string | null;
}

export default function Referenzen() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    fetch("/api/content/projects", { credentials: "include" })
      .then((r) => r.json())
      .then((data: Project[]) => setProjects(data))
      .catch(() => {});
  }, []);

  const getImage = (p: Project) =>
    p.imageUrl || FALLBACK[p.imageFilename] || referenzEppendorf;

  return (
    <div className="flex flex-col min-h-screen">
      <SEO
        title="Referenzen | Andreas Goldberg Dachdeckerei Hamburg"
        description="Sehen Sie sich unsere abgeschlossenen Projekte an. Von der Dachsanierung bis zur Neudeckung in Hamburg und Umgebung."
      />
      <Header />
      <main className="flex-grow pt-20">
        <div className="container mx-auto px-4 mb-16 max-w-4xl text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6">Referenzen</h1>
          <p className="text-xl text-muted-foreground">
            Bilder sagen mehr als tausend Worte. Hier finden Sie eine Auswahl unserer Projekte aus Hamburg und der Region.
          </p>
        </div>

        <div className="container mx-auto px-4 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {projects.map((project) => (
              <div key={project.id} className="group flex flex-col bg-card rounded-xl overflow-hidden shadow-sm border border-border hover:shadow-md transition-shadow">
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={getImage(project)}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <span className="text-accent text-sm font-bold uppercase tracking-wider mb-2">{project.category}</span>
                  <h3 className="font-serif text-2xl font-bold text-primary mb-4">{project.title}</h3>
                  <p className="text-muted-foreground leading-relaxed flex-grow">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <CtaSection />
      </main>
      <Footer />
      <MobileCta />
    </div>
  );
}
