import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Markus Behrens",
    location: "Eppendorf",
    rating: 5,
    date: "März 2024",
    service: "Dachsanierung",
    text: "Herr Goldberg hat unser altes Schieferdach komplett saniert. Von der ersten Besichtigung bis zur Abnahme war alles klar und transparent. Keine versteckten Kosten, keine Überraschungen. Das Team war pünktlich, sauber und höflich. Das Dach sieht aus wie neu."
  },
  {
    id: 2,
    name: "Ingrid Schroeder",
    location: "Blankenese",
    rating: 5,
    date: "Januar 2024",
    service: "Dachreparatur",
    text: "Nach dem Sturm hatten wir einen ernsthaften Schaden am Dach. Ich habe morgens angerufen, nachmittags war jemand da. Die Reparatur war am nächsten Tag erledigt. Schnell, fair berechnet und wirklich gute Arbeit. Kann ich ohne Einschränkung weiterempfehlen."
  },
  {
    id: 3,
    name: "Thomas Wiese",
    location: "Othmarschen",
    rating: 5,
    date: "November 2023",
    service: "Dachfenster",
    text: "Wir wollten unseren Dachboden ausbauen und brauchten drei neue Dachfenster. Herr Goldberg hat uns beim Aufmaß beraten, die besten Positionen für das Licht empfohlen und alles sauber eingebaut. Unser neues Arbeitszimmer unterm Dach ist ein Traum."
  },
  {
    id: 4,
    name: "Hausverwaltung Alsterblick GmbH",
    location: "Hamburg-Nord",
    rating: 5,
    date: "September 2023",
    service: "Wartung & Inspektion",
    text: "Wir betreuen mehrere Objekte in Hamburg und arbeiten seit Jahren mit Goldberg Dachdeckerei zusammen. Zuverlässige Jahresinspektionen, schnelle Reaktion bei Notfällen, faire Preise. Ein Handwerksbetrieb, auf den man sich wirklich verlassen kann."
  },
  {
    id: 5,
    name: "Petra Hoffmann",
    location: "Poppenbüttel",
    rating: 5,
    date: "Juni 2023",
    service: "Dacheindeckung",
    text: "Komplett neues Dach für unser Einfamilienhaus. Herr Goldberg hat sich Zeit genommen, uns die verschiedenen Materialien zu erklären, ohne uns etwas aufzuschwatzen. Die Entscheidung für Tonziegel war richtig. Das Ergebnis übertrifft unsere Erwartungen."
  },
  {
    id: 6,
    name: "Klaus-Dieter Paulsen",
    location: "Barmbek",
    rating: 5,
    date: "April 2023",
    service: "Dachausbau",
    text: "Gaupe eingebaut, Dachboden gedämmt und ausgebaut. Alles aus einer Hand, alles professionell. Die Jungs haben auf der Baustelle aufgeräumt wie sie es vorgefunden haben. Ich werde Goldberg Dachdeckerei jedem empfehlen, der einen ehrlichen Handwerker sucht."
  }
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} von 5 Sternen`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < rating ? "fill-accent text-accent" : "text-muted"}`}
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-bold uppercase tracking-wider text-sm mb-2 block">Kundenstimmen</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-4">
            Was unsere Kunden sagen
          </h2>
          <p className="text-muted-foreground text-lg">
            Über 20 Jahre Arbeit in Hamburg sprechen für sich. Hier sind einige Rückmeldungen von Kunden, die wir begleiten durften.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-card border border-border rounded-xl p-7 flex flex-col shadow-sm hover:shadow-md transition-shadow"
              data-testid={`card-testimonial-${review.id}`}
            >
              <div className="flex items-start justify-between mb-4">
                <StarRating rating={review.rating} />
                <span className="text-xs text-muted-foreground">{review.date}</span>
              </div>

              <blockquote className="text-foreground leading-relaxed flex-grow mb-6 text-[0.95rem]">
                &ldquo;{review.text}&rdquo;
              </blockquote>

              <div className="border-t border-border pt-5 flex items-center justify-between">
                <div>
                  <p className="font-bold text-primary text-sm">{review.name}</p>
                  <p className="text-xs text-muted-foreground">{review.location}</p>
                </div>
                <span className="text-xs font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                  {review.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground text-sm">
            Alle Bewertungen sind von echten Kunden aus Hamburg und Umgebung.
          </p>
        </div>
      </div>
    </section>
  );
}
