import { Link } from "wouter";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/", label: "Startseite" },
    { href: "/leistungen", label: "Leistungen" },
    { href: "/ueber-uns", label: "Über uns" },
    { href: "/referenzen", label: "Referenzen" },
    { href: "/kontakt", label: "Kontakt" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2" data-testid="link-home-logo">
          <div className="flex flex-col">
            <span className="font-serif text-xl font-bold tracking-tight text-primary">Andreas Goldberg</span>
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">Dachdeckerei</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              data-testid={`link-desktop-${link.href.replace("/", "") || "home"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Contact */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 text-primary font-semibold">
            <Phone className="h-5 w-5 text-accent" />
            <span>0173 4577797</span>
          </div>
          <Link href="/kontakt" data-testid="link-header-cta">
            <Button className="bg-accent hover:bg-accent/90 text-white border-none">
              Angebot anfragen
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          data-testid="button-mobile-menu-toggle"
          aria-label="Menü"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full border-b bg-background shadow-lg px-4 py-6 flex flex-col gap-4">
          <nav className="flex flex-col gap-4">
            {links.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="text-lg font-medium text-foreground py-2 border-b border-border/50"
                onClick={() => setIsOpen(false)}
                data-testid={`link-mobile-${link.href.replace("/", "") || "home"}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
