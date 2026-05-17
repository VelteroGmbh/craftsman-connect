import renovatedRoof from "../assets/referenz-eppendorf.png";
import completedProject from "../assets/referenz-blankenese.png";

export function ReferencesGrid() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-bold uppercase tracking-wider text-sm mb-2 block">Referenzen</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-4">
            Arbeit, die sich sehen lassen kann
          </h2>
          <p className="text-muted-foreground text-lg">
            Ein kleiner Einblick in unsere abgeschlossenen Projekte in und um Hamburg. Jedes Dach erzählt seine eigene Geschichte.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="group relative overflow-hidden rounded-xl aspect-[4/3] bg-muted">
            <img 
              src={renovatedRoof} 
              alt="Kupferarbeiten Dach" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent opacity-80 transition-opacity duration-300"></div>
            <div className="absolute bottom-0 left-0 p-8 w-full">
              <span className="bg-accent text-white text-xs font-bold px-3 py-1 uppercase tracking-wider mb-3 inline-block">Dachsanierung</span>
              <h3 className="font-serif text-2xl font-bold text-white mb-2">Stadtvilla Eppendorf</h3>
              <p className="text-white/80 line-clamp-2">Komplette energetische Sanierung mit traditioneller Pfannendeckung und aufwändigen Kupferarbeiten an den Gauben.</p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-xl aspect-[4/3] bg-muted">
            <img 
              src={completedProject} 
              alt="Schieferdach" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent opacity-80 transition-opacity duration-300"></div>
            <div className="absolute bottom-0 left-0 p-8 w-full">
              <span className="bg-accent text-white text-xs font-bold px-3 py-1 uppercase tracking-wider mb-3 inline-block">Dacheindeckung</span>
              <h3 className="font-serif text-2xl font-bold text-white mb-2">Rotklinkerhaus Blankenese</h3>
              <p className="text-white/80 line-clamp-2">Neueindeckung mit hochwertigem Naturschiefer. Präzise Handwerkskunst für ein langlebiges Ergebnis.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
