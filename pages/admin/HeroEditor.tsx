import { useEffect, useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { adminApi } from "@/lib/admin-api";
import { toast } from "sonner";
import { Save } from "lucide-react";

interface HeroData {
  badge: string;
  headline: string;
  subheadline: string;
  ctaPrimaryText: string;
  ctaSecondaryText: string;
}

const defaults: HeroData = {
  badge: "Meisterbetrieb in Hamburg",
  headline: "Handwerk mit Bestand. Dächer für Generationen.",
  subheadline: "Seit über 20 Jahren stehen wir für ehrliches Dachdeckerhandwerk in Hamburg.",
  ctaPrimaryText: "Kostenlose Beratung",
  ctaSecondaryText: "0173 4577797",
};

export default function HeroEditor() {
  const [form, setForm] = useState<HeroData>(defaults);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminApi.content.hero().then((data) => {
      if (data) setForm(data as unknown as HeroData);
    }).catch(() => {});
  }, []);

  const set = (key: keyof HeroData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      await adminApi.admin.updateHero(form as unknown as Record<string, unknown>);
      toast.success("Hero-Bereich gespeichert");
    } catch {
      toast.error("Fehler beim Speichern");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-2xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Hero-Bereich</h1>
            <p className="text-muted-foreground text-sm mt-1">Der erste Eindruck auf der Startseite.</p>
          </div>
          <Button onClick={handleSave} disabled={saving} className="bg-[hsl(22,65%,52%)] hover:bg-[hsl(22,65%,45%)] text-white" data-testid="button-save-hero">
            <Save className="h-4 w-4 mr-2" />
            {saving ? "Wird gespeichert…" : "Speichern"}
          </Button>
        </div>

        <div className="bg-white rounded-xl border border-border p-6 space-y-5">
          <div className="space-y-1.5">
            <Label htmlFor="badge">Badge-Text (oben)</Label>
            <Input id="badge" value={form.badge} onChange={set("badge")} data-testid="input-badge" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="headline">Hauptüberschrift</Label>
            <Textarea id="headline" value={form.headline} onChange={set("headline")} rows={3} className="resize-none" data-testid="input-headline" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="subheadline">Untertext</Label>
            <Textarea id="subheadline" value={form.subheadline} onChange={set("subheadline")} rows={3} className="resize-none" data-testid="input-subheadline" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="ctaPrimary">Button 1 (primär)</Label>
              <Input id="ctaPrimary" value={form.ctaPrimaryText} onChange={set("ctaPrimaryText")} data-testid="input-cta-primary" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ctaSecondary">Button 2 (Telefon)</Label>
              <Input id="ctaSecondary" value={form.ctaSecondaryText} onChange={set("ctaSecondaryText")} data-testid="input-cta-secondary" />
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
