import { useEffect, useState } from "react";
import { Link } from "wouter";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { adminApi } from "@/lib/admin-api";
import { Type, Wrench, Star, FolderOpen, Info, Phone, ArrowRight } from "lucide-react";

const sections = [
  { href: "/admin/hero", label: "Hero-Bereich", desc: "Überschrift, Untertext und Buttons", icon: Type, color: "bg-blue-50 text-blue-600" },
  { href: "/admin/leistungen", label: "Leistungen", desc: "Alle 5 Leistungen bearbeiten", icon: Wrench, color: "bg-amber-50 text-amber-600" },
  { href: "/admin/kundenstimmen", label: "Kundenstimmen", desc: "Bewertungen hinzufügen & bearbeiten", icon: Star, color: "bg-yellow-50 text-yellow-600" },
  { href: "/admin/referenzen", label: "Referenzen", desc: "Projektgalerie verwalten", icon: FolderOpen, color: "bg-green-50 text-green-600" },
  { href: "/admin/ueber-uns", label: "Über uns", desc: "Betriebstext & Jahreserfahrung", icon: Info, color: "bg-purple-50 text-purple-600" },
  { href: "/admin/kontakt", label: "Kontaktdaten", desc: "Telefon, E-Mail, Adresse, Öffnungszeiten", icon: Phone, color: "bg-rose-50 text-rose-600" },
];

export default function Dashboard() {
  const [counts, setCounts] = useState({ services: 0, testimonials: 0, projects: 0 });

  useEffect(() => {
    Promise.all([
      adminApi.content.services(),
      adminApi.content.testimonials(),
      adminApi.content.projects(),
    ]).then(([s, t, p]) => {
      setCounts({ services: s.length, testimonials: t.length, projects: p.length });
    }).catch(() => {});
  }, []);

  return (
    <AdminLayout>
      <div className="max-w-4xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">Willkommen im Admin-Bereich</h1>
          <p className="text-muted-foreground mt-1">Bearbeiten Sie alle Inhalte Ihrer Website direkt hier.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl border border-border p-5">
            <p className="text-3xl font-bold text-[hsl(215,20%,18%)]">{counts.services}</p>
            <p className="text-sm text-muted-foreground mt-1">Leistungen</p>
          </div>
          <div className="bg-white rounded-xl border border-border p-5">
            <p className="text-3xl font-bold text-[hsl(215,20%,18%)]">{counts.testimonials}</p>
            <p className="text-sm text-muted-foreground mt-1">Kundenstimmen</p>
          </div>
          <div className="bg-white rounded-xl border border-border p-5">
            <p className="text-3xl font-bold text-[hsl(215,20%,18%)]">{counts.projects}</p>
            <p className="text-sm text-muted-foreground mt-1">Referenzprojekte</p>
          </div>
        </div>

        <h2 className="text-base font-semibold text-foreground mb-4">Bereiche bearbeiten</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {sections.map(({ href, label, desc, icon: Icon, color }) => (
            <Link key={href} href={href} data-testid={`card-section-${href.split("/").pop()}`} className="block group">
              <Card className="hover:shadow-md transition-shadow cursor-pointer border-border">
                <CardContent className="p-5 flex items-center gap-4">
                  <div className={`h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground text-sm">{label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors flex-shrink-0" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
