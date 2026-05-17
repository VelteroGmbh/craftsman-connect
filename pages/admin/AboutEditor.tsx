import { useEffect, useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { adminApi } from "@/lib/admin-api";
import { toast } from "sonner";
import { Save } from "lucide-react";

interface AboutData { headline: string; body: string; yearsExperience: number; }

const defaults: AboutData = {
  headline: "Ein Handwerk, das bleibt.",
  body: "Andreas Goldberg führt seinen Betrieb seit über 20 Jahren mit Leidenschaft und Verantwortung.",
  yearsExperience: 20,
};

export default function AboutEditor() {
  const [form, setForm] = useState<AboutData>(defaults);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminApi.content.about().then((data) => { if (data) setForm(data as unknown as AboutData); }).catch(() => {});
  }, []);

  const set = (key: keyof AboutData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: key === "yearsExperience" ? Number(e.target.value) : e.target.value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      await adminApi.admin.updateAbout(form as unknown as Record<string, unknown>);
      toast.success("Über-uns-Bereich gespeichert");
    } catch { toast.error("Fehler beim Speichern"); }
    finally { setSaving(false); }
  };

  return (
    <AdminLayout>
      <div className="max-w-2xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Über uns</h1>
            <p className="text-muted-foreground text-sm mt-1">Der persönliche Abschnitt auf der Startseite.</p>
          </div>
          <Button onClick={handleSave} disabled={saving} className="bg-[hsl(22,65%,52%)] hover:bg-[hsl(22,65%,45%)] text-white" data-testid="button-save-about">
            <Save className="h-4 w-4 mr-2" />
            {saving ? "Wird gespeichert…" : "Speichern"}
          </Button>
        </div>
        <div className="bg-white rounded-xl border border-border p-6 space-y-5">
          <div className="space-y-1.5">
            <Label htmlFor="headline">Überschrift</Label>
            <Input id="headline" value={form.headline} onChange={set("headline")} data-testid="input-about-headline" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="body">Text</Label>
            <Textarea id="body" value={form.body} onChange={set("body")} rows={6} className="resize-none" data-testid="input-about-body" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="years">Jahre Erfahrung</Label>
            <Input id="years" type="number" min={1} max={100} value={form.yearsExperience} onChange={set("yearsExperience")} className="w-24" data-testid="input-about-years" />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
