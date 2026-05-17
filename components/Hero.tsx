import { Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImage from "../assets/hero.png";

export function Hero() {
  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Hamburg Dächer" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/70 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-4 flex flex-col items-start max-w-4xl text-left">
        <span className="inline-block py-1 px-3 mb-6 bg-accent text-accent-foreground text-sm font-bold uppercase tracking-widest">
          Meisterbetrieb in Hamburg
        </span>
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Handwerk mit Bestand.<br />Dächer für Generationen.
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl font-medium">
          Seit über 20 Jahren stehen wir für ehrliches Dachdeckerhandwerk in Hamburg. Zuverlässig, norddeutsch, bodenständig.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link href="/kontakt" data-testid="link-hero-cta-kontakt">
            <Button size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white text-lg h-14 px-8 border-none">
              Kostenlose Beratung
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <a href="tel:01734577797" data-testid="link-hero-cta-call">
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border-white/30 text-lg h-14 px-8">
              <Phone className="mr-2 h-5 w-5" />
              0173 4577797
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
