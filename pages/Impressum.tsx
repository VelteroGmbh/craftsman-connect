import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCta } from "@/components/MobileCta";
import { SEO } from "@/components/SEO";

export default function Impressum() {
  return (
    <div className="flex flex-col min-h-screen">
      <SEO 
        title="Impressum | Andreas Goldberg Dachdeckerei"
        description="Impressum der Andreas Goldberg Dachdeckerei Hamburg."
      />
      <Header />
      <main className="flex-grow pt-20 pb-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="font-serif text-4xl font-bold text-primary mb-8">Impressum</h1>
          
          <div className="prose prose-slate">
            <h2>Angaben gemäß § 5 TMG</h2>
            <p>
              Andreas Goldberg<br />
              Andreas Goldberg Dachdeckerei<br />
              Laubsängerweg 17 f<br />
              22547 Hamburg
            </p>

            <h2>Kontakt</h2>
            <p>
              Telefon: 0173 4577797
            </p>

            <h2>Umsatzsteuer-ID</h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
              DE 123 456 789
            </p>

            <h2>Aufsichtsbehörde</h2>
            <p>
              Handwerkskammer Hamburg<br />
              Holstenwall 12<br />
              20355 Hamburg
            </p>

            <h2>Berufsbezeichnung und berufsrechtliche Regelungen</h2>
            <p>
              Berufsbezeichnung: Dachdeckermeister<br />
              Zuständige Kammer: Handwerkskammer Hamburg<br />
              Verliehen in: Deutschland<br />
              Es gelten folgende berufsrechtliche Regelungen: Handwerksordnung (HwO)
            </p>

            <h2>Verbraucher­streit­beilegung/Universal­schlichtungs­stelle</h2>
            <p>
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </div>
        </div>
      </main>
      <Footer />
      <MobileCta />
    </div>
  );
}
