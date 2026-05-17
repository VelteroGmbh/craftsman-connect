import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCta } from "@/components/MobileCta";
import { CtaSection } from "@/components/CtaSection";
import { SEO } from "@/components/SEO";
import teamImage from "../assets/team-portrait.png";

export default function UeberUns() {
  return (
    <div className="flex flex-col min-h-screen">
      <SEO 
        title="Über uns | Andreas Goldberg Dachdeckerei Hamburg"
        description="Lernen Sie Andreas Goldberg und sein Team kennen. Ihr vertrauenswürdiger Dachdecker in Hamburg mit über 20 Jahren Erfahrung."
      />
      <Header />
      <main className="flex-grow pt-20">
        <div className="container mx-auto px-4 mb-16 max-w-4xl text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6">Über uns</h1>
          <p className="text-xl text-muted-foreground">
            Echtes Handwerk, norddeutsche Verlässlichkeit und die Liebe zum Detail. Das ist unsere Philosophie.
          </p>
        </div>

        <div className="container mx-auto px-4 pb-24">
          <div className="flex flex-col lg:flex-row gap-16 items-start mb-24">
            <div className="w-full lg:w-1/2">
              <img 
                src={teamImage} 
                alt="Andreas Goldberg" 
                className="w-full rounded-xl shadow-lg border border-border"
              />
            </div>
            <div className="w-full lg:w-1/2 prose prose-lg prose-headings:font-serif prose-headings:text-primary prose-p:text-muted-foreground">
              <h2>Moin aus Hamburg.</h2>
              <p>
                Mein Name ist Andreas Goldberg. Ich bin Dachdeckermeister aus Überzeugung. Vor über 20 Jahren habe ich diesen Betrieb gegründet, mit dem einfachen Ziel: Ehrliche, solide Handwerksarbeit für die Menschen in Hamburg und Umgebung zu leisten.
              </p>
              <p>
                Ein Dach ist für mich nicht nur ein Bauwerksteil. Es ist der wichtigste Schutz für Ihr Zuhause, für Ihre Familie. Wenn es draußen stürmt und regnet, müssen Sie sich auf Ihr Dach verlassen können. Und genau dieses Vertrauen in unsere Arbeit ist mein größter Antrieb.
              </p>
              <h3>Unser Team</h3>
              <p>
                Handwerk ist Teamarbeit. Ich bin stolz auf meine Mannschaft – erfahrene Gesellen und motivierte Auszubildende, die jeden Tag bei Wind und Wetter auf den Dächern Hamburgs stehen. Wir legen großen Wert auf regelmäßige Fortbildungen, denn auch im traditionellen Handwerk entwickelt sich die Technik stetig weiter.
              </p>
              <h3>Unsere Werte</h3>
              <ul>
                <li><strong>Ehrlichkeit:</strong> Wir verkaufen Ihnen nur das, was wirklich nötig und sinnvoll ist.</li>
                <li><strong>Qualität:</strong> Wir arbeiten nur mit hochwertigen Materialien, hinter denen wir zu 100% stehen.</li>
                <li><strong>Pünktlichkeit:</strong> Wenn wir eine Uhrzeit abmachen, dann sind wir da. Norddeutsch verlässlich.</li>
                <li><strong>Sauberkeit:</strong> Wir hinterlassen unsere Baustellen so, wie wir sie vorgefunden haben.</li>
              </ul>
            </div>
          </div>
        </div>

        <CtaSection />
      </main>
      <Footer />
      <MobileCta />
    </div>
  );
}
