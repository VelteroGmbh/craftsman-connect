import { Phone, Mail } from "lucide-react";
import { Link } from "wouter";

export function MobileCta() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border flex h-16 shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
      <a 
        href="tel:01734577797" 
        className="flex-1 flex items-center justify-center gap-2 font-bold text-primary border-r border-border hover:bg-muted/50 active:bg-muted"
        data-testid="button-mobile-cta-call"
      >
        <Phone className="h-5 w-5" />
        Jetzt anrufen
      </a>
      <Link 
        href="/kontakt" 
        className="flex-1 flex items-center justify-center gap-2 font-bold text-white bg-accent hover:bg-accent/90 active:bg-accent/80"
        data-testid="button-mobile-cta-kontakt"
      >
        <Mail className="h-5 w-5" />
        Angebot anfragen
      </Link>
    </div>
  );
}
