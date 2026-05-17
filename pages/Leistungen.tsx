import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCta } from "@/components/MobileCta";
import { CtaSection } from "@/components/CtaSection";
import { SEO } from "@/components/SEO";
import { CheckCircle2 } from "lucide-react";
import dacheindeckungImage from "../assets/leistung-dacheindeckung.png";
import dachsanierungImage from "../assets/leistung-dachsanierung.png";
import dachreparaturImage from "../assets/leistung-dachreparatur.png";
import roofWindowImage from "../assets/roof-window.png";
import dachausbauImage from "../assets/leistung-dachausbau.png";

export default function Leistungen() {
  const services = [
    {
      id: "dacheindeckung",
      title: "Dacheindeckung",
      description: "Ein neues Dach ist eine Investition in die Zukunft Ihres Hauses. Wir decken Ihr Dach nach modernsten Standards und mit Materialien, die dem Hamburger Wetter Jahrzehnte trotzen.",
      details: ["Tonziegel", "Betondachsteine", "Schieferdeckungen", "Metalldächer (Kupfer, Zink)"],
      image: dacheindeckungImage,
      reverse: false
    },
    {
      id: "dachsanierung",
      title: "Dachsanierung",
      description: "Mit einer energetischen Dachsanierung sparen Sie nicht nur Heizkosten, sondern verbessern auch das Wohnklima spürbar. Wir bringen Ihr Dach auf den neuesten Stand der Technik.",
      details: ["Aufsparrendämmung", "Zwischensparrendämmung", "Abdichtung nach GEG", "Fassadenverkleidung"],
      image: dachsanierungImage,
      reverse: true
    },
    {
      id: "dachreparatur",
      title: "Dachreparatur",
      description: "Ein Sturmschaden oder eine undichte Stelle? Wir sind schnell zur Stelle. Kleine Schäden beheben wir sofort, bevor sie zu großen Problemen werden.",
      details: ["Sturmschadenbeseitigung", "Austausch defekter Pfannen", "Rinnenreinigung", "Wartungsverträge"],
      image: dachreparaturImage,
      reverse: false
    },
    {
      id: "dachfenster",
      title: "Dachfenster",
      description: "Mehr Tageslicht unterm Dach wertet jeden Raum auf. Wir bauen neue Fenster ein oder tauschen Ihre alten Modelle gegen moderne, energieeffiziente Alternativen aus.",
      details: ["Velux & Roto Fachpartner", "Klapp-Schwing-Fenster", "Sonnenschutz & Rollläden", "Austausch ohne Schmutz"],
      image: roofWindowImage,
      reverse: true
    },
    {
      id: "dachausbau",
      title: "Dachausbau",
      description: "Machen Sie mehr aus Ihrem Dachboden. Wir schaffen neuen Wohnraum – von der Planung über die Dämmung bis zum fachgerechten Innenausbau.",
      details: ["Gaupenbau", "Innenausbau", "Dämmarbeiten", "Raumaufteilung"],
      image: dachausbauImage,
      reverse: false
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <SEO 
        title="Unsere Leistungen | Andreas Goldberg Dachdeckerei Hamburg"
        description="Von Dacheindeckung über Dachsanierung bis zur schnellen Reparatur. Entdecken Sie alle Leistungen unseres Meisterbetriebs in Hamburg."
      />
      <Header />
      <main className="flex-grow pt-20">
        <div className="container mx-auto px-4 mb-16 max-w-4xl text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6">Unsere Leistungen</h1>
          <p className="text-xl text-muted-foreground">
            Was wir machen, machen wir richtig. Als erfahrener Handwerksbetrieb bieten wir Ihnen das komplette Spektrum rund um Ihr Dach.
          </p>
        </div>

        <div className="container mx-auto px-4 pb-24">
          <div className="flex flex-col gap-24">
            {services.map((service, index) => (
              <div 
                key={service.id} 
                id={service.id} 
                className={`flex flex-col ${service.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center scroll-mt-24`}
              >
                <div className="w-full lg:w-1/2">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-md">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="w-full lg:w-1/2">
                  <h2 className="font-serif text-3xl font-bold text-primary mb-4">{service.title}</h2>
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle2 className="h-6 w-6 text-accent mr-3 flex-shrink-0" />
                        <span className="font-medium text-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>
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
