import { Link } from "wouter";
import { Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background pt-16 pb-8 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div>
            <div className="flex flex-col mb-6">
              <span className="font-serif text-2xl font-bold tracking-tight text-primary">Andreas Goldberg</span>
              <span className="text-sm font-semibold uppercase tracking-wider text-accent">Dachdeckerei</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Ihr zuverlässiger Partner für Dachdeckerarbeiten aller Art in Hamburg und Umgebung. Handwerksqualität seit über 20 Jahren.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold text-primary mb-6">Kontakt</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-accent mr-3 mt-0.5" />
                <span className="text-muted-foreground">Laubsängerweg 17 f<br />22547 Hamburg</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-accent mr-3" />
                <a href="tel:01734577797" className="text-muted-foreground hover:text-primary transition-colors">0173 4577797</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold text-primary mb-6">Leistungen</h4>
            <ul className="space-y-3">
              <li><Link href="/leistungen#dacheindeckung" className="text-muted-foreground hover:text-accent transition-colors">Dacheindeckung</Link></li>
              <li><Link href="/leistungen#dachsanierung" className="text-muted-foreground hover:text-accent transition-colors">Dachsanierung</Link></li>
              <li><Link href="/leistungen#dachreparatur" className="text-muted-foreground hover:text-accent transition-colors">Dachreparatur</Link></li>
              <li><Link href="/leistungen#dachfenster" className="text-muted-foreground hover:text-accent transition-colors">Dachfenster</Link></li>
              <li><Link href="/leistungen#dachausbau" className="text-muted-foreground hover:text-accent transition-colors">Dachausbau</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold text-primary mb-6">Unternehmen</h4>
            <ul className="space-y-3">
              <li><Link href="/ueber-uns" className="text-muted-foreground hover:text-accent transition-colors">Über uns</Link></li>
              <li><Link href="/referenzen" className="text-muted-foreground hover:text-accent transition-colors">Referenzen</Link></li>
              <li><Link href="/impressum" className="text-muted-foreground hover:text-accent transition-colors">Impressum</Link></li>
              <li><Link href="/datenschutz" className="text-muted-foreground hover:text-accent transition-colors">Datenschutz</Link></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Andreas Goldberg Dachdeckerei. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6 items-center">
            <Link href="/impressum" className="text-sm text-muted-foreground hover:text-primary transition-colors">Impressum</Link>
            <Link href="/datenschutz" className="text-sm text-muted-foreground hover:text-primary transition-colors">Datenschutz</Link>
            <Link href="/admin/login" className="text-xs text-muted-foreground/40 hover:text-muted-foreground transition-colors">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
