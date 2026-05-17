import { Phone } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="py-24 bg-[hsl(215,20%,18%)] relative overflow-hidden">
      {/* Abstract Background pattern */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\\'60\\' height=\\'60\\' viewBox=\\'0 0 60 60\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cg fill=\\'none\\' fill-rule=\\'evenodd\\'%3E%3Cg fill=\\'%23ffffff\\' fill-opacity=\\'1\\'%3E%3Cpath d=\\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" }}></div>
      
      <div className="container relative z-10 mx-auto px-4 text-center">
        <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-6">
          Bereit für ein neues Dach?
        </h2>
        <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">
          Lassen Sie uns über Ihr Vorhaben sprechen. Wir beraten Sie ehrlich, kompetent und unverbindlich direkt vor Ort.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <Link href="/kontakt" data-testid="link-cta-section-kontakt">
            <Button size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white text-lg h-14 px-8 border-none">
              Unverbindlich anfragen
            </Button>
          </Link>
          <a href="tel:01734577797" className="group flex items-center text-white text-2xl font-serif font-bold hover:text-accent transition-colors" data-testid="link-cta-section-call">
            <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center mr-4 group-hover:bg-accent/20 transition-colors">
              <Phone className="h-6 w-6" />
            </div>
            0173 4577797
          </a>
        </div>
      </div>
    </section>
  );
}
