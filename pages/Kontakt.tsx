import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCta } from "@/components/MobileCta";
import { ContactForm } from "@/components/ContactForm";
import { SEO } from "@/components/SEO";
import { MapPin, Phone, Clock } from "lucide-react";

export default function Kontakt() {
  return (
    <div className="flex flex-col min-h-screen">
      <SEO 
        title="Kontakt | Andreas Goldberg Dachdeckerei Hamburg"
        description="Nehmen Sie Kontakt mit uns auf. Wir beraten Sie gerne zu Ihrem Dachprojekt in Hamburg und erstellen ein unverbindliches Angebot."
      />
      <Header />
      <main className="flex-grow pt-20 pb-24 bg-muted/20">
        <div className="container mx-auto px-4 mb-16 max-w-4xl text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6">Kontakt</h1>
          <p className="text-xl text-muted-foreground">
            Sie haben ein Projekt oder einen Notfall? Schreiben Sie uns oder rufen Sie direkt an. Wir kümmern uns darum.
          </p>
        </div>

        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
            
            <div className="w-full lg:w-1/3 space-y-8">
              <div className="bg-card p-8 rounded-xl shadow-sm border border-border">
                <h3 className="font-serif text-2xl font-bold text-primary mb-6">Direkter Kontakt</h3>
                
                <ul className="space-y-6">
                  <li className="flex items-start">
                    <div className="h-10 w-10 rounded-full bg-primary/5 flex items-center justify-center mr-4 flex-shrink-0">
                      <Phone className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <span className="block text-sm text-muted-foreground mb-1">Telefon (auch für Notfälle)</span>
                      <a href="tel:01734577797" className="font-bold text-lg text-primary hover:text-accent transition-colors">0173 4577797</a>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="h-10 w-10 rounded-full bg-primary/5 flex items-center justify-center mr-4 flex-shrink-0">
                      <MapPin className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <span className="block text-sm text-muted-foreground mb-1">Adresse</span>
                      <span className="font-bold text-primary">Laubsängerweg 17 f<br />22547 Hamburg</span>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="h-10 w-10 rounded-full bg-primary/5 flex items-center justify-center mr-4 flex-shrink-0">
                      <Clock className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <span className="block text-sm text-muted-foreground mb-1">Bürozeiten</span>
                      <span className="font-bold text-primary">Mo–Do: 08:00 – 16:00 Uhr<br />Fr: 09:00 – 15:30 Uhr</span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Static Map */}
              <div className="rounded-xl overflow-hidden border border-border shadow-sm" data-testid="map-embed">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Laubsängerweg+17f,+22547+Hamburg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative group"
                  data-testid="link-map-google"
                >
                  <img
                    src={`https://maps.geoapify.com/v1/staticmap?style=osm-carto&width=600&height=300&center=lonlat:9.935,53.5753&zoom=13&marker=lonlat:9.935,53.5753;color:%23d97706;size:large&apiKey=a74b405a6b344f6fa5f02b1a977cc3be`}
                    alt="Standort Andreas Goldberg Dachdeckerei Hamburg"
                    className="w-full h-56 object-cover group-hover:opacity-90 transition-opacity"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.display = "none";
                      const parent = target.parentElement;
                      if (parent) {
                        const fallback = document.createElement("div");
                        fallback.className = "w-full h-56 bg-muted flex items-center justify-center";
                        fallback.innerHTML = '<span class="text-muted-foreground text-sm">Laubsängerweg 17 f, 22547 Hamburg</span>';
                        parent.insertBefore(fallback, target);
                      }
                    }}
                  />
                  <div className="absolute inset-0 flex items-end justify-end p-3 pointer-events-none">
                    <span className="text-xs bg-white/90 text-primary font-medium px-2 py-1 rounded shadow">
                      In Google Maps öffnen
                    </span>
                  </div>
                </a>
                <div className="bg-card px-4 py-3 border-t border-border flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-accent flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Laubsängerweg 17 f, 22547 Hamburg</span>
                </div>
              </div>

              {/* Service Area */}
              <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
                <h3 className="font-serif text-lg font-bold text-primary mb-4 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-accent" />
                  Unser Leistungsgebiet
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Wir sind in ganz Hamburg für Sie im Einsatz – von der Innenstadt bis in die Randbezirke.
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Altona", "Eimsbüttel", "Hamburg-Mitte", "Wandsbek",
                    "Bergedorf", "Harburg", "Hamburg-Nord", "Blankenese",
                    "Rahlstedt", "Barmbek", "Schnelsen", "Volksdorf"
                  ].map((district) => (
                    <span
                      key={district}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-muted text-muted-foreground border border-border"
                      data-testid={`tag-district-${district.toLowerCase()}`}
                    >
                      {district}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="w-full lg:w-2/3 bg-card p-8 md:p-10 rounded-xl shadow-sm border border-border">
              <h3 className="font-serif text-2xl font-bold text-primary mb-6">Schreiben Sie uns</h3>
              <p className="text-muted-foreground mb-8">Füllen Sie das Formular aus, und wir melden uns zeitnah bei Ihnen zurück. Für dringende Reparaturen rufen Sie bitte direkt an.</p>
              <ContactForm />
            </div>

          </div>
        </div>
      </main>
      <Footer />
      <MobileCta />
    </div>
  );
}
