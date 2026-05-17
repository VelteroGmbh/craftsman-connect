import { ShieldCheck, HardHat, Hammer, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function TrustSection() {
  const benefits = [
    {
      icon: ShieldCheck,
      title: "Ehrliches Handwerk",
      description: "Keine versteckten Kosten. Keine leeren Versprechen. Wir machen das, was nötig ist - und das richtig."
    },
    {
      icon: HardHat,
      title: "Meisterbetrieb",
      description: "Ausgebildete Fachkräfte und jahrelange Erfahrung für höchste Qualitätsansprüche."
    },
    {
      icon: Hammer,
      title: "Langlebige Materialien",
      description: "Wir verarbeiten ausschließlich hochwertige Baustoffe von namhaften Herstellern."
    },
    {
      icon: Clock,
      title: "Termintreue",
      description: "Ein Hamburger Wort gilt. Wir halten uns an Absprachen und vereinbarte Zeitpläne."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-4">
            Qualität, auf die Sie bauen können
          </h2>
          <p className="text-muted-foreground text-lg">
            Wir sind nicht nur Dachdecker. Wir sind Handwerker aus Leidenschaft, die wissen, dass ein gutes Dach mehr als nur Schutz vor dem Hamburger Schietwetter ist.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card key={index} className="bg-card border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-8 flex flex-col items-center text-center">
                  <div className="h-16 w-16 rounded-full bg-primary/5 flex items-center justify-center mb-6">
                    <Icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-primary mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
