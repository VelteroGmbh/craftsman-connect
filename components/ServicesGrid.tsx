import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export function ServicesGrid() {
  const services = [
    {
      title: "Dacheindeckung",
      description: "Komplette Neueindeckung mit Ziegeln, Schiefer oder Metall. Präzise Ausführung für jahrzehntelangen Schutz.",
      slug: "dacheindeckung"
    },
    {
      title: "Dachsanierung",
      description: "Energetische Sanierung alter Dächer nach neuesten Standards. Senkt Heizkosten und schont die Umwelt.",
      slug: "dachsanierung"
    },
    {
      title: "Dachreparatur",
      description: "Schnelle Hilfe bei Sturmschäden, undichten Stellen oder defekten Pfannen. Wir lassen Sie nicht im Regen stehen.",
      slug: "dachreparatur"
    },
    {
      title: "Dachfenster",
      description: "Einbau und Austausch von Dachflächenfenstern für mehr Licht und Wohnkomfort unterm Dach.",
      slug: "dachfenster"
    },
    {
      title: "Dachausbau",
      description: "Professioneller Ausbau vom ungenutzten Dachboden zum vollwertigen, isolierten Wohnraum.",
      slug: "dachausbau"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-accent font-bold uppercase tracking-wider text-sm mb-2 block">Unsere Leistungen</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">Alles aus Meisterhand</h2>
          </div>
          <Link href="/leistungen" className="inline-flex items-center text-primary font-medium hover:text-accent transition-colors group" data-testid="link-all-services">
            Alle Leistungen ansehen
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Link 
              key={index} 
              href={`/leistungen#${service.slug}`}
              className="group bg-card p-8 rounded-lg shadow-sm border border-border/50 hover:border-accent/50 hover:shadow-md transition-all flex flex-col h-full"
              data-testid={`card-service-${service.slug}`}
            >
              <h3 className="font-serif text-2xl font-bold text-primary mb-4 group-hover:text-accent transition-colors">{service.title}</h3>
              <p className="text-muted-foreground flex-grow mb-6 leading-relaxed">{service.description}</p>
              <div className="inline-flex items-center text-accent font-medium mt-auto">
                Mehr erfahren
                <ArrowRight className="ml-2 h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
